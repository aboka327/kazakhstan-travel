/* Kazakhstan travel map — page logic. Content is in the data*.js files and places-portal.js. */
(function () {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const byId = Object.fromEntries(PLACES.map((p) => [p.id, p]));
  const COLORS = { nature: '#2f9461', history: '#b5651d', city: '#5a5fc7' };
  const enc = encodeURIComponent;
  const ext = 'target="_blank" rel="noopener"';
  const KZ_VIEW = [[40.5, 46.5], [55.5, 87.5]];

  /* Interests: used for the pin icons, the legend and the filter chips. */
  const INTERESTS = [
    { key: 'lakes',     label: 'Lakes & water',       icon: '💧', re: /lake|waterfall|reservoir|springs|beach|delta/ },
    { key: 'mountains', label: 'Mountains & hiking',  icon: '⛰️', re: /mountain|hiking|hike|gorge|altai|tian shan|ski|meadow/ },
    { key: 'desert',    label: 'Canyons & deserts',   icon: '🏜️', re: /canyon|desert|dune|chalk|salt|ustyurt|crater|badlands/ },
    { key: 'wildlife',  label: 'Wildlife & steppe',   icon: '🦩', re: /bird|reserve|steppe|saiga|flamingo|wildlife|national park/ },
    { key: 'ancient',   label: 'Ancient & Silk Road', icon: '🏛️', re: /silk road|ruins|petroglyph|kurgan|saka|golden horde|fortress|ancient|khan/ },
    { key: 'sacred',    label: 'Sacred places',       icon: '🕌', re: /mosque|mausoleum|pilgrim|sacred|church|cathedral|buddhist/ },
    { key: 'soviet',    label: 'Soviet & space',      icon: '🚀', re: /soviet|gulag|space|nuclear|industry/ },
    { key: 'city',      label: 'Cities & museums',    icon: '🏙️', re: /city|museum|old town|architecture|bazaar/ },
    { key: 'resort',    label: 'Resorts & recreation', icon: '🏖️', re: /resort|recreation area|sanatorium/ },
    { key: 'animals',   label: 'Rare animals',        icon: '🦌', re: /animals/ }
  ];
  const ICON_ORDER = {
    nature: ['desert', 'lakes', 'wildlife', 'mountains', 'resort'],
    history: ['soviet', 'sacred', 'ancient', 'city'],
    city: ['city', 'resort']
  };
  PLACES.forEach((p) => {
    const hay = (p.name + ' ' + p.tags).toLowerCase();
    p.interests = INTERESTS.filter((i) => i.re.test(hay)).map((i) => i.key);
    const main = ICON_ORDER[p.type].find((k) => p.interests.includes(k)) || p.interests[0];
    p.icon = (INTERESTS.find((i) => i.key === main) || { icon: p.type === 'nature' ? '🌿' : p.type === 'history' ? '🏺' : '📍' }).icon;
  });

  /* Best months, parsed from each place's "season" text. */
  const MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const MON_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function parseMonths(text) {
    const m = Array(12).fill(false);
    const t = text.toLowerCase().replace(/\(.*?\)/g, '');
    if (/all year/.test(t)) return m.fill(true);
    if (/winter/.test(t)) m[11] = m[0] = m[1] = true;
    t.split(/[,;]/).forEach((seg) => {
      const idx = (seg.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/g) || []).map((x) => MON.indexOf(x));
      if (idx.length >= 2 && /[–-]/.test(seg)) {
        for (let i = idx[0]; ; i = (i + 1) % 12) { m[i] = true; if (i === idx[1]) break; }
      } else idx.forEach((i) => (m[i] = true));
    });
    return m.some(Boolean) ? m : m.fill(true);
  }
  PLACES.forEach((p) => (p.months = parseMonths(p.season)));
  /* "km from the city": where the shipped road data reaches the pin, use the real road distance. */
  if (typeof ROADS !== 'undefined') PLACES.forEach((p) => {
    if (p.basic) return;
    const h = HUBS[p.hub];
    const r = ROADS[[h.lng, h.lat, p.lng, p.lat].map((n) => (+n).toFixed(3)).join(',')];
    if (r && !r.x && r.km >= 10 && r.gap0 < 1 && r.gap1 < 1 && Math.abs(r.km - p.km) / p.km <= 0.35) p.km = Math.round(r.km / 5) * 5;
  });
  const monthStrip = (months) => `<div class="months" title="Best months to visit">${months.map((on, i) =>
    `<i class="${on ? 'on' : ''}">${MON_FULL[i][0]}</i>`).join('')}</div>`;
  function monthsText(months) {
    if (months.every(Boolean)) return 'all year';
    if (!months.some(Boolean)) return '';
    const parts = [];
    let start = months.findIndex((on, i) => on && !months[(i + 11) % 12]);
    if (start < 0) start = 0;
    for (let k = 0; k < 12; k++) {
      const i = (start + k) % 12;
      if (!months[i]) continue;
      let j = i;
      while (months[(j + 1) % 12] && (j + 1) % 12 !== start) { j = (j + 1) % 12; k++; }
      const cap = (x) => MON[x][0].toUpperCase() + MON[x].slice(1);
      parts.push(i === j ? cap(i) : cap(i) + '–' + cap(j));
    }
    return parts.join(', ');
  }
  const monthOptions = (first) => `<option value="">${first}</option>` +
    MON_FULL.map((n, i) => `<option value="${i}">${n}</option>`).join('');

  /* ================= helpers ================= */
  const hubOf = (p) => HUBS[p.hub];
  const cityName = (hubKey) => HUBS[hubKey].name.replace(/\s*\(.*\)/, '');
  const directionsUrl = (p) =>
    `https://www.google.com/maps/dir/?api=1&origin=${hubOf(p).lat},${hubOf(p).lng}&destination=${p.lat},${p.lng}&travelmode=driving`;
  const hotelUrl = (name, city) => `https://www.booking.com/searchresults.html?ss=${enc(name + ' ' + city)}`;
  const cityHotelsUrl = (city) => `https://www.booking.com/searchresults.html?ss=${enc(city + ' Kazakhstan')}`;
  /* Map links search for the place by name around its position, so the app shows its own pin and card for it.
     The "point" links open the bare coordinates, for places the apps do not know. */
  const mapName = (p) => p.name.replace(/\(.*?\)/g, '').replace(/[:—]/g, ' ').replace(/\s+/g, ' ').trim();
  const gmapsUrl = (p) => `https://www.google.com/maps/search/${enc(mapName(p))}/@${p.lat},${p.lng},${p.type === 'nature' ? 11 : 14}z`;
  const twoGisUrl = (p) => `https://2gis.kz/search/${enc(p.ru || mapName(p))}?m=${p.lng},${p.lat}/${p.type === 'nature' ? 11 : 14}`;
  const gmapsPoint = (p) => `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;
  const twoGisPoint = (p) => `https://2gis.kz/geo/${p.lng},${p.lat}?m=${p.lng},${p.lat}/14`;
  const mapsSearchUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
  const googleUrl = (q) => `https://www.google.com/search?q=${enc(q)}`;

  function guidesFor(region) {
    const local = GUIDES.filter((g) => g.regions !== 'all' && g.regions.includes(region));
    const national = GUIDES.filter((g) => g.regions === 'all');
    return region ? local.concat(national) : GUIDES.slice();
  }
  const guideItem = (g) =>
    `<li><a href="${g.url}" ${ext}>${g.name}</a><span class="kind">${g.kind}</span><small>${g.note}</small></li>`;

  function hotelsHtml(hubKey) {
    const city = cityName(hubKey);
    const named = (HOTELS[hubKey] || []).map((h) => `<li><a href="${hotelUrl(h, city)}" ${ext}>${h}</a></li>`).join('');
    return `<ul class="link-list">${named}
      <li><a href="${cityHotelsUrl(city)}" ${ext}>All hotels in ${city} on Booking.com</a>
      <small>Filter by guest reviews mentioning English-speaking staff.</small></li></ul>`;
  }
  function foodHtml(hubKey) {
    const city = cityName(hubKey);
    const list = RESTAURANTS[hubKey] || [];
    return `<ul class="link-list">${list.map((r) =>
      `<li><a href="${mapsSearchUrl(r.name + ' ' + city)}" ${ext}>${r.name}</a><small>${r.note}</small></li>`).join('')}
      <li><a href="${mapsSearchUrl('Kazakh national cuisine restaurant ' + city)}" ${ext}>More national-cuisine restaurants in ${city}</a>
      ${list.length ? '' : '<small>No hand-picked restaurants here yet.</small>'}</li></ul>`;
  }
  function feeText(p) {
    if (p.basic) return 'Not checked — see the portal page';
    if (p.feeNote) return `≈ $${p.fee} — ${p.feeNote}`;
    return p.fee ? `≈ $${p.fee} per person` : 'Free';
  }
  function fmtTime(mins) {
    mins = Math.max(5, Math.round(mins / 5) * 5);
    if (mins < 60) return `${mins} min`;
    const h = Math.floor(mins / 60), m = Math.round((mins % 60) / 10) * 10;
    return m === 60 ? `${h + 1} h` : m ? `${h} h ${m} min` : `${h} h`;
  }
  function haversine(a, b) {
    const R = 6371, rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }

  /* ================= views ================= */
  let map;
  function showView(name) {
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-' + name));
    $$('.tabs > button').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
    $('#menu-btn').classList.toggle('active', ['attractions', 'types', 'parks', 'regions', 'operators', 'stay', 'events'].includes(name));
    $('#menu').classList.remove('open');
    if (name === 'explore' && map) setTimeout(() => map.invalidateSize(), 0);
    window.scrollTo(0, 0);
  }
  $$('[data-view]').forEach((el) =>
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showView(el.dataset.view);
      history.replaceState(null, '', el.dataset.view === 'explore' ? location.pathname : '#' + el.dataset.view);
    })
  );
  function showPane(name) {
    ['list', 'detail', 'route', 'city'].forEach((n) => ($('#' + n + '-pane').hidden = n !== name));
    $('#side').scrollTop = 0;
  }

  /* ================= map ================= */
  map = L.map('map', { zoomControl: false, minZoom: 3 }).fitBounds(KZ_VIEW);
  L.control.zoom({ position: 'topright' }).addTo(map);
  L.control.scale({ imperial: false }).addTo(map);

  const esri = (svc) => `https://server.arcgisonline.com/ArcGIS/rest/services/${svc}/MapServer/tile/{z}/{y}/{x}`;
  const esriAttr = 'Tiles &copy; Esri and its data providers';
  const BASEMAPS = {
    english: { label: 'English map', layers: [L.tileLayer(esri('World_Street_Map'), { maxZoom: 18, attribution: esriAttr })] },
    terrain: { label: 'Terrain', layers: [L.tileLayer(esri('World_Topo_Map'), { maxZoom: 18, attribution: esriAttr })] },
    satellite: { label: 'Satellite', layers: [
      L.tileLayer(esri('World_Imagery'), { maxZoom: 18, attribution: esriAttr }),
      L.tileLayer(esri('Reference/World_Boundaries_and_Places'), { maxZoom: 18 })] },
    local: { label: 'Local names', layers: [L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' })] }
  };
  let currentBase = null;
  function setBase(key) {
    if (currentBase) BASEMAPS[currentBase].layers.forEach((l) => map.removeLayer(l));
    currentBase = key;
    BASEMAPS[key].layers.forEach((l) => l.addTo(map).bringToBack());
    BASEMAPS[key].layers.slice().reverse().forEach((l) => l.bringToBack());
    $$('#basemaps button').forEach((b) => b.classList.toggle('active', b.dataset.base === key));
    try { localStorage.setItem('basemap', key); } catch (e) { /* ignore */ }
  }
  $('#basemaps').innerHTML = Object.entries(BASEMAPS)
    .map(([k, v]) => `<button data-base="${k}">${v.label}</button>`).join('');
  $('#basemaps').addEventListener('click', (e) => { if (e.target.dataset.base) setBase(e.target.dataset.base); });
  let savedBase = null;
  try { savedBase = localStorage.getItem('basemap'); } catch (e) { /* ignore */ }
  setBase(BASEMAPS[savedBase] ? savedBase : 'english');

  const zoomClass = () => $('#map').classList.toggle('zoom-low', map.getZoom() <= 5);
  map.on('zoomend', zoomClass); zoomClass();
  if (window.innerWidth < 1100) $('#legend').classList.add('closed');

  $('#reset-view').addEventListener('click', () => map.fitBounds(KZ_VIEW));

  const markerLayer = L.layerGroup().addTo(map);
  /* Short entries imported from the portal are grouped into numbered circles until you zoom in. */
  const clusterLayer = L.markerClusterGroup({ maxClusterRadius: 48, disableClusteringAtZoom: 11, showCoverageOnHover: false, chunkedLoading: true }).addTo(map);
  const layerOf = (p) => (p.basic ? clusterLayer : markerLayer);
  const cityLayer = L.layerGroup().addTo(map);
  const routeLayer = L.layerGroup().addTo(map);
  const markers = {};
  PLACES.forEach((p) => {
    const icon = L.divIcon({
      className: '', iconSize: p.basic ? [22, 22] : [28, 28], iconAnchor: p.basic ? [11, 11] : [14, 14],
      html: `<div class="pin${p.basic ? ' basic' : ''}${p.stars === 5 ? ' top' : ''}" id="pin-${p.id}" style="border-color:${COLORS[p.type]}">${p.icon}</div>`
    });
    markers[p.id] = L.marker([p.lat, p.lng], { icon, title: p.name })
      .bindTooltip(`<b>${p.name}</b><br>${p.basic ? p.cat + ' · ' : ''}${p.region}`, { direction: 'top', offset: [0, -14] })
      .on('click', () => selectPlace(p.id));
  });
  Object.entries(HUBS).forEach(([key, h]) => {
    L.marker([h.lat, h.lng], {
      zIndexOffset: -200, title: h.name,
      icon: L.divIcon({ className: '', iconSize: [0, 0], html: `<div class="city-label">★ ${cityName(key)}</div>` })
    }).on('click', () => openCity(key)).addTo(cityLayer);
  });
  $('#show-cities').addEventListener('change', (e) => (e.target.checked ? cityLayer.addTo(map) : map.removeLayer(cityLayer)));

  /* ================= search & filters (the bar above the map) ================= */
  const noFilter = () => ({ q: '', types: [], interests: [], regions: [], months: [], stars: 0, easy: false, free: false, full: false, ids: null, idsLabel: '' });
  const state = Object.assign(noFilter(), { selected: null, from: 'list' });
  let listLimit = 60;
  const starStr = (n) => `<span class="st" title="Our rating: ${n} of 5">${'★'.repeat(n)}<s>${'★'.repeat(5 - n)}</s></span>`;
  const STAR_OPTS = [[0, 'Any rating'], [3, '★★★ and up'], [4, '★★★★ and up'], [5, '★★★★★ only']];

  $('#dd-regions').innerHTML = REGIONS.map((r) =>
    `<label><input type="checkbox" value="${r}"> ${r} <small>${PLACES.filter((p) => p.region === r).length}</small></label>`).join('');
  $('#dd-months').innerHTML = MON_FULL.map((n, i) => `<label><input type="checkbox" value="${i}"> ${n}</label>`).join('');
  $('#star-chips').innerHTML = STAR_OPTS.map(([n, t]) => `<button data-stars="${n}" class="${n ? '' : 'active'}">${t}</button>`).join('');

  const interestButtons = () => INTERESTS.map((i) =>
    `<button data-interest="${i.key}" class="${state.interests.includes(i.key) ? 'active' : ''}">${i.icon} ${i.label}</button>`).join('');
  function renderInterestUI() {
    $('#interest-chips').innerHTML = interestButtons();
    $('#legend-items').innerHTML = interestButtons();
  }
  function setInterest(key) {
    state.interests = state.interests.includes(key) ? state.interests.filter((k) => k !== key) : state.interests.concat(key);
    renderInterestUI();
    applyFilters(true);
  }
  ['#interest-chips', '#legend-items'].forEach((sel) =>
    $(sel).addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) setInterest(b.dataset.interest);
    }));
  $('#legend-toggle').addEventListener('click', () => $('#legend').classList.toggle('closed'));

  function matches(p) {
    if (state.ids && !state.ids.includes(p.id)) return false;
    if (state.full && p.basic) return false;
    if (p.stars < state.stars) return false;
    if (state.types.length && !state.types.includes(p.type)) return false;
    if (state.interests.length && !state.interests.some((k) => p.interests.includes(k))) return false;
    if (state.regions.length && !state.regions.includes(p.region)) return false;
    if (state.months.length && !state.months.some((m) => p.months[m])) return false;
    if (state.easy && p.car === '4x4') return false;
    if (state.free && (p.fee || p.basic)) return false;
    if (!state.q) return true;
    const hay = [p.name, p.ru, p.region, p.tags, p.basic ? '' : p.desc, hubOf(p).name, p.type].join(' ').toLowerCase();
    return state.q.toLowerCase().split(/\s+/).filter(Boolean).every((t) => hay.includes(t));
  }
  const anyFilter = () => state.q || state.types.length || state.interests.length || state.regions.length || state.months.length ||
    state.stars || state.easy || state.free || state.full || state.ids;

  /* Labels on the bar buttons show what is switched on. */
  function updateBar() {
    const set = (key, text, on) => {
      const b = $(`.dd[data-dd="${key}"] .dd-btn`);
      b.querySelector('span').textContent = text;
      b.classList.toggle('on', !!on);
    };
    const short = (r) => r.replace(/ Region$/, '');
    const i = state.interests.length === 1 && INTERESTS.find((x) => x.key === state.interests[0]);
    const cap = (t) => t[0].toUpperCase() + t.slice(1);
    const more = [state.easy, state.free, state.full].filter(Boolean).length;
    set('type', state.types.length ? state.types.map(cap).join(', ') : 'Type', state.types.length);
    set('interest', i ? `${i.icon} ${i.label}` : state.interests.length ? `Interests (${state.interests.length})` : 'Interests', state.interests.length);
    set('regions', !state.regions.length ? 'Regions' : state.regions.length === 1 ? short(state.regions[0]) : `Regions (${state.regions.length})`, state.regions.length);
    set('months', !state.months.length ? 'Months' : state.months.length <= 3 ? state.months.map((m) => MON_FULL[m].slice(0, 3)).join(', ') : `Months (${state.months.length})`, state.months.length);
    set('stars', state.stars ? '★'.repeat(state.stars) + (state.stars < 5 ? ' +' : '') : '★ Rating', state.stars);
    set('more', more ? `More (${more})` : 'More', more);
    $('#bar-clear').hidden = !anyFilter();
  }
  /* Copies the state back into the inputs (after "clear" or "show on map"). */
  function syncInputs() {
    $('#search').value = state.q;
    $$('#dd-regions input').forEach((c) => (c.checked = state.regions.includes(c.value)));
    $$('#dd-months input').forEach((c) => (c.checked = state.months.includes(+c.value)));
    $('#f-easy').checked = state.easy; $('#f-free').checked = state.free; $('#f-full').checked = state.full;
    $$('#type-chips button').forEach((x) => x.classList.toggle('active', x.dataset.type === 'all' ? !state.types.length : state.types.includes(x.dataset.type)));
    $$('#star-chips button').forEach((x) => x.classList.toggle('active', +x.dataset.stars === state.stars));
    renderInterestUI();
  }

  function renderList(more) {
    if (!more) listLimit = 60;
    const found = PLACES.filter(matches).sort((a, b) => b.stars - a.stars);
    if (!route) {
      markerLayer.clearLayers();
      clusterLayer.clearLayers();
      found.forEach((p) => { if (!p.basic) markers[p.id].addTo(markerLayer); });
      clusterLayer.addLayers(found.filter((p) => p.basic).map((p) => markers[p.id]));
    }
    const rest = found.length - listLimit;
    $('#count').innerHTML = `${found.length} of ${PLACES.length} places, best first` + (state.ids ? ` · ${state.idsLabel}` : '') +
      (anyFilter() ? ' · <button class="stop-link" id="clear-filters">clear filters</button>' : '');
    $('#results').innerHTML = found.length
      ? found.slice(0, listLimit).map((p) =>
          `<li data-id="${p.id}"><span class="li-icon${p.basic ? ' basic' : ''}" style="border-color:${COLORS[p.type]}">${p.icon}</span><div><b>${p.name}</b>
           <span>${starStr(p.stars)} ${p.basic ? p.cat + ' · ' : ''}${p.region} · ${p.km} km from ${cityName(p.hub)}${p.car === '4x4' ? ' · 4x4' : ''}</span>
           <span class="best">Best: ${monthsText(p.months)}</span></div>${favBtn(p.id)}</li>`).join('') +
        (rest > 0 ? `<li class="more" id="more-results">Show ${Math.min(60, rest)} more · ${rest} not shown</li>` : '')
      : '<li class="empty">Nothing found. Try a shorter word, for example “lake”, “canyon” or “mausoleum”, or clear the filters.</li>';
    updateBar();
    markSelected();
    return found;
  }
  function fitTo(found) {
    if (!found.length) return;
    if (found.length === PLACES.length) return map.fitBounds(KZ_VIEW);
    map.fitBounds(L.latLngBounds(found.map((p) => [p.lat, p.lng])).pad(0.25), { maxZoom: 9 });
  }
  /* Any change in the bar brings the list back, so you never have to press "Back" to search again. */
  function applyFilters(fit) {
    if (!route && $('#list-pane').hidden) {
      state.selected = null;
      showPane('list');
      history.replaceState(null, '', location.pathname);
    }
    const found = renderList();
    if (fit && !route) fitTo(found);
  }
  function clearFilters() {
    Object.assign(state, noFilter());
    syncInputs();
    applyFilters(true);
  }

  $('#search').addEventListener('input', (e) => { state.q = e.target.value.trim(); applyFilters(true); });
  $('#dd-regions').addEventListener('change', () => { state.regions = $$('#dd-regions input:checked').map((c) => c.value); applyFilters(true); });
  $('#dd-months').addEventListener('change', () => { state.months = $$('#dd-months input:checked').map((c) => +c.value); applyFilters(false); });
  $('#f-easy').addEventListener('change', (e) => { state.easy = e.target.checked; applyFilters(false); });
  $('#f-free').addEventListener('change', (e) => { state.free = e.target.checked; applyFilters(false); });
  $('#f-full').addEventListener('change', (e) => { state.full = e.target.checked; applyFilters(false); });
  $('#type-chips').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const t = b.dataset.type;
    state.types = t === 'all' ? [] : state.types.includes(t) ? state.types.filter((x) => x !== t) : state.types.concat(t);
    $$('#type-chips button').forEach((x) => x.classList.toggle('active', x.dataset.type === 'all' ? !state.types.length : state.types.includes(x.dataset.type)));
    applyFilters(false);
  });
  $('#star-chips').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    state.stars = +b.dataset.stars;
    $$('#star-chips button').forEach((x) => x.classList.toggle('active', x === b));
    applyFilters(false);
  });
  $('#bar-clear').addEventListener('click', clearFilters);
  $('#count').addEventListener('click', (e) => { if (e.target.id === 'clear-filters') clearFilters(); });

  /* Drop-down panels of the bar. They are positioned by hand so they also work when the bar scrolls sideways on a phone. */
  function closeDropdowns() { $$('.dd.open').forEach((d) => d.classList.remove('open')); }
  $('#filterbar').addEventListener('click', (e) => {
    const btn = e.target.closest('.dd-btn');
    if (!btn) return;
    const dd = btn.parentNode, wasOpen = dd.classList.contains('open');
    closeDropdowns();
    if (wasOpen) return;
    dd.classList.add('open');
    const panel = dd.querySelector('.dd-panel'), r = btn.getBoundingClientRect();
    panel.style.top = r.bottom + 6 + 'px';
    panel.style.left = Math.max(8, Math.min(r.left, window.innerWidth - panel.offsetWidth - 8)) + 'px';
    panel.style.maxHeight = window.innerHeight - r.bottom - 20 + 'px';
  });
  document.addEventListener('click', (e) => { if (!e.target.closest || !e.target.closest('.dd')) closeDropdowns(); });
  window.addEventListener('resize', closeDropdowns);
  $('#filterbar').addEventListener('scroll', closeDropdowns);

  $('#results').addEventListener('click', (e) => {
    if (e.target.id === 'more-results') { listLimit += 60; renderList(true); return; }
    const li = e.target.closest('li[data-id]');
    if (li) selectPlace(li.dataset.id);
  });
  map.on('zoomend moveend', () => markSelected());
  clusterLayer.on('animationend', () => markSelected());
  function markSelected() {
    $$('.pin.sel').forEach((el) => el.classList.remove('sel'));
    const el = state.selected && document.getElementById('pin-' + state.selected);
    if (el) el.classList.add('sel');
  }

  /* ================= place detail ================= */
  /* Photos come live from Wikipedia and Wikimedia Commons (free licences). */
  const photoCache = {};
  const searchName = (p) => p.q || p.name.replace(/\(.*?\)/g, '').split(/[:—]/).pop().split(' & ')[0].trim();
  const okImage = (t) => /\.(jpe?g)$/i.test(t) && !/map|locator|flag|coat|logo|icon|stamp|scheme|plan/i.test(t);
  let fetchFailed = false;
  async function getJson(url) {
    try { const r = await fetch(url); if (!r.ok) fetchFailed = true; return r.ok ? await r.json() : null; } catch (e) { fetchFailed = true; return null; }
  }
  async function commons(params) {
    const j = await getJson('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=800&' + params);
    const pages = j && j.query && j.query.pages ? Object.values(j.query.pages) : [];
    return pages.sort((x, y) => (x.index || 0) - (y.index || 0))
      .filter((pg) => pg.imageinfo && okImage(pg.title))
      .map((pg) => ({ src: pg.imageinfo[0].thumburl, page: pg.imageinfo[0].descriptionurl, key: pg.title }));
  }
  async function loadPhotos(p) {
    if (photoCache[p.id]) return photoCache[p.id];
    const saved = typeof PHOTOS !== 'undefined' && PHOTOS[p.id];
    if (saved && saved.length) return (photoCache[p.id] = saved);
    fetchFailed = false;
    const out = [];
    const add = (list) => list.forEach((ph) => { if (out.length < 5 && !out.some((o) => o.key === ph.key)) out.push(ph); });
    if (p.wiki) {
      const j = await getJson('https://en.wikipedia.org/api/rest_v1/page/media-list/' + enc(p.wiki));
      add(((j && j.items) || []).filter((it) => it.type === 'image' && it.srcset && okImage(it.title)).map((it) => ({
        src: 'https:' + it.srcset[it.srcset.length - 1].src.replace(/^https:/, ''),
        page: 'https://commons.wikimedia.org/wiki/' + enc(it.title.replace(/ /g, '_')), key: it.title })));
    }
    const search = (q) => commons('generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch=' + enc(q + ' filetype:bitmap'));
    if (out.length < 5) add(await search(searchName(p) + ' Kazakhstan'));
    if (out.length < 5 && p.ru) add(await search(p.ru));
    if (out.length < 3 && !p.approx) add(await commons(`generator=geosearch&ggsnamespace=6&ggslimit=10&ggsradius=${p.type === 'nature' ? 6000 : 1500}&ggscoord=${p.lat}%7C${p.lng}`));
    if (!fetchFailed) photoCache[p.id] = out;
    return out;
  }
  function videoLinks(p) {
    const yt = (q) => 'https://www.youtube.com/results?search_query=' + enc(q);
    const ru = p.ru || searchName(p);
    return `<div class="btn-row videos">
      <a class="btn ghost" href="${yt(searchName(p) + ' Kazakhstan travel')}" ${ext}>▶ English</a>
      <a class="btn ghost" href="${yt(ru + ' путешествие')}" ${ext}>▶ Русский</a>
      <a class="btn ghost" href="${yt(ru + ' саяхат')}" ${ext}>▶ Қазақша</a></div>
      <p class="note">Opens YouTube search results for this place in each language.</p>`;
  }

  function selectPlace(id, opts) {
    const p = byId[id];
    if (!p) return;
    opts = opts || {};
    state.selected = id;
    const inRoute = route && route.steps.some((s) => s.place === p);
    if (route && !inRoute) closeRoute();
    state.from = inRoute ? 'route' : (opts.from || 'list');
    showView('explore');
    if (!layerOf(p).hasLayer(markers[id])) layerOf(p).addLayer(markers[id]);
    markSelected();
    if (!opts.keepView) map.flyTo([p.lat, p.lng], Math.max(map.getZoom(), p.basic ? 12 : 8), { duration: 0.8 });
    history.replaceState(null, '', '#place/' + id);

    const hub = hubOf(p);
    const plans = PLANS.filter((pl) => pl.kind !== 'custom' && pl.plan.some((d) => d.stops.includes(id)));
    const hasFood = (RESTAURANTS[p.hub] || []).length;
    /* While a trip is open the place opens on the right edge, so the trip list stays where it is. */
    const pane = inRoute ? $('#info-pane') : $('#detail-pane');
    (inRoute ? $('#detail-pane') : $('#info-pane')).innerHTML = '';
    pane.innerHTML = `
      <button class="back" id="back">${inRoute ? '✕ Close' : '← Back to all places'}</button>
      <div id="photo-slot"></div>
      <div class="detail-body">
        <span class="badge" style="background:${COLORS[p.type]}">${p.icon} ${p.basic ? p.cat : p.type}</span>
        <span class="region-label">${p.region}</span>
        <h2 style="margin-top:8px">${p.name}</h2>
        <p class="rating">${starStr(p.stars)} ${['', 'Local interest', 'For enthusiasts', 'Good if you are nearby', 'Well worth the trip', 'Do not miss'][p.stars]}${p.basic ? ' <small>(rated automatically from its category)</small>' : ''}</p>
        <p>${p.desc}</p>
        <div class="btn-row">
          <button class="btn ghost" id="fav-toggle" data-fav="${id}">${isFav(id) ? '♥ Saved in My trip — remove' : '♡ Save to My trip'}</button>
          ${p.basic ? `<a class="btn" href="https://kazakhstan.travel/en/attractions/${p.portal}" ${ext}>Full description on Kazakhstan.travel</a>` : ''}
          <a class="btn ghost" href="${gmapsUrl(p)}" ${ext}>📍 Google Maps</a>
          <a class="btn ghost" href="${twoGisUrl(p)}" ${ext}>📍 2GIS</a>
        </div>
        <div class="facts">
          <div><small>Nearest big city</small>${hub.name}</div>
          <div><small>Distance · travel time</small>${p.km} km · ${p.time}</div>
          <div><small>Best season</small>${p.season}</div>
          <div><small>Time needed</small>${p.basic ? 'about ' + p.stay.toLowerCase() : p.stay}</div>
          <div><small>Entrance</small>${feeText(p)}</div>
          <div><small>Vehicle</small>${p.basic ? 'Not checked — ask locally' : p.car === '4x4' ? '4x4 off-road needed' : 'Normal car is fine'}</div>
        </div>
        <div class="season-box"><strong>When to go:</strong> ${p.season}${monthStrip(p.months)}
          ${p.seasonNote ? `<p>${p.seasonNote}</p>` : ''}</div>
        ${p.animals ? `<div class="animal-box"><strong>🦌 Animals you may see.</strong> ${p.animals}</div>` : ''}
        ${p.tips ? `<div class="tip"><strong>Tip.</strong> ${p.tips}</div>` : ''}
        ${p.approx ? '<p class="note">The pin position is approximate — confirm the exact spot with a driver or guide.</p>' : ''}

        <h3>Videos</h3>
        ${videoLinks(p)}

        <h3>How to get there from ${hub.name}</h3>
        <p>${p.how}</p>
        <div class="btn-row">
          <a class="btn" href="${directionsUrl(p)}" ${ext}>Driving directions in Google Maps</a>
          <button class="btn ghost" data-city="${p.hub}">About ${cityName(p.hub)}</button>
        </div>
        <div class="btn-row maplinks"><span>Open this place in:</span>
          <a class="btn ghost" href="${gmapsUrl(p)}" ${ext}>Google Maps</a>
          <a class="btn ghost" href="${twoGisUrl(p)}" ${ext}>2GIS</a></div>
        <p class="note">These search for the place by name. If the app shows the wrong place or nothing, open the exact map point:
          <a href="${gmapsPoint(p)}" ${ext}>Google Maps</a> · <a href="${twoGisPoint(p)}" ${ext}>2GIS</a>.</p>

        <h3>English-speaking guides and tours</h3>
        <ul class="link-list">${guidesFor(p.region).slice(0, 6).map(guideItem).join('')}</ul>
        <p class="note">Many independent local guides only advertise on Instagram:
          <a href="${googleUrl('site:instagram.com ' + p.name + ' Kazakhstan guide tour')}" ${ext}>search Instagram profiles for this place</a>
          or <a href="${googleUrl('English speaking guide ' + p.name + ' Kazakhstan')}" ${ext}>search the web</a>.</p>

        <h3>Hotels in ${hub.name} with English-speaking staff</h3>
        ${hotelsHtml(p.hub)}

        <h3>Where to eat in ${cityName(p.hub)}</h3>
        ${foodHtml(p.hub)}
        ${hasFood ? '' : `<p class="note">${DISHES}</p>`}

        ${plans.length ? `<h3>Trip plans that include this place</h3>
          <ul class="link-list">${plans.map((pl) =>
            `<li><button class="stop-link" data-plan="${pl.id}">${pl.days}-day: ${pl.title}</button></li>`).join('')}</ul>` : ''}
      </div>`;
    if (inRoute) { showInfo(true); pane.scrollTop = 0; } else { showInfo(false); showPane('detail'); }
    $('#back').onclick = closeDetail;
    pane.querySelectorAll('[data-plan]').forEach((b) => (b.onclick = () => openPlan(b.dataset.plan)));
    pane.querySelectorAll('[data-city]').forEach((b) => (b.onclick = () => openCity(b.dataset.city)));

    $('#photo-slot').innerHTML = '<div class="photo loading">Loading photos…</div>';
    loadPhotos(p).then((list) => {
      if (state.selected !== id) return;
      if (!list.length) {
        $('#photo-slot').innerHTML = `<div class="photo none">No free photos found yet —
          <a href="${googleUrl(searchName(p) + ' Kazakhstan')}&tbm=isch" ${ext}>see photos on Google Images</a></div>`;
        return;
      }
      const show = (i) => {
        $('#photo-main').src = list[i].src;
        $('#photo-link').href = list[i].page;
        $$('#photo-thumbs img').forEach((t, k) => t.classList.toggle('active', k === i));
      };
      $('#photo-slot').innerHTML = `<a id="photo-link" ${ext}><img class="photo" id="photo-main" alt="${p.name}"></a>
        ${list.length > 1 ? `<div class="thumbs" id="photo-thumbs">${list.map((ph, i) =>
          `<img src="${ph.src}" data-i="${i}" alt="" loading="lazy">`).join('')}</div>` : ''}
        <div class="photo-credit">${list.length} photo${list.length > 1 ? 's' : ''} from Wikimedia Commons — click the large photo for author and licence</div>`;
      if (list.length > 1) $('#photo-thumbs').onclick = (e) => { if (e.target.dataset.i) show(+e.target.dataset.i); };
      show(0);
    });
  }

  function showInfo(on) {
    const pane = $('#info-pane');
    if (pane.hidden === !on) return;
    pane.hidden = !on;
    if (!on) pane.innerHTML = '';
    $('#view-explore').classList.toggle('info-open', on);
    map.invalidateSize({ animate: false });
  }
  function closeDetail() {
    state.selected = null;
    markSelected();
    if (route && state.from === 'route') { showInfo(false); return; }
    showPane('list');
    history.replaceState(null, '', location.pathname);
  }

  /* ================= city panel ================= */
  function openCity(key) {
    const h = HUBS[key];
    const allNear = PLACES.filter((p) => p.hub === key).sort((a, b) => (a.basic ? 1 : 0) - (b.basic ? 1 : 0) || a.km - b.km);
    const near = allNear.slice(0, 40);
    const plans = PLANS.filter((pl) => pl.kind !== 'custom' && pl.start === key);
    showView('explore');
    state.selected = null; markSelected();
    $('#city-pane').innerHTML = `
      <button class="back" id="city-back">← Back to all places</button>
      <div class="detail-body">
        <span class="badge" style="background:#1d2a30">★ big city</span>
        <h2 style="margin-top:8px">${h.name}</h2>
        <p class="note">Airport code ${h.airport}. Use this city as a base: sleep and eat here, and hire a car or guide for the places around it.</p>
        <h3>Places to visit from here (${allNear.length})</h3>
        <ul class="results">${near.map((p) =>
          `<li data-id="${p.id}"><span class="li-icon" style="border-color:${COLORS[p.type]}">${p.icon}</span><div><b>${p.name}</b>
           <span>${p.km} km · ${p.time}</span></div></li>`).join('')}</ul>
        ${allNear.length > near.length ? `<p class="note">Plus ${allNear.length - near.length} smaller sights — zoom in on the map around ${cityName(key)} to see them.</p>` : ''}
        ${plans.length ? `<h3>Trip plans starting here</h3><ul class="link-list">${plans.map((pl) =>
          `<li><button class="stop-link" data-plan="${pl.id}">${pl.days}-day: ${pl.title}</button></li>`).join('')}</ul>` : ''}
        <h3>Where to eat</h3>${foodHtml(key)}
        <h3>Hotels with English-speaking staff</h3>${hotelsHtml(key)}
      </div>`;
    showPane('city');
    if (route) $('#city-back').textContent = '← Back to the trip route';
    $('#city-back').onclick = () => (route ? backToRoute() : showPane('list'));
    $$('#city-pane li[data-id]').forEach((li) => (li.onclick = () => selectPlace(li.dataset.id, { from: 'list' })));
    $$('#city-pane [data-plan]').forEach((b) => (b.onclick = () => openPlan(b.dataset.plan)));
    const pts = [[h.lat, h.lng], ...near.filter((p) => !p.basic).map((p) => [p.lat, p.lng])];
    map.flyToBounds(L.latLngBounds(pts).pad(0.2), { maxZoom: 10, duration: 0.8 });
  }

  /* ================= trip plans ================= */
  const planState = { days: 0, region: '', kind: '', theme: '', open: null };
  const KINDS = { '': 'All trips', oblast: 'Oblast trip', cluster: 'Cluster trip', country: 'Across the country', theme: 'Themed trip', park: 'National park trip' };
  const planMonths = (pl) => {
    const stops = planStops(pl);
    const all = Array(12).fill(true).map((_, i) => stops.every((s) => byId[s].months[i]));
    return all.some(Boolean) ? all : Array(12).fill(false).map((_, i) => stops.filter((s) => byId[s].months[i]).length >= stops.length * 0.7);
  };
  $('#kind-chips').innerHTML = Object.entries(KINDS).map(([k, v]) =>
    `<button data-k="${k}" class="${k ? '' : 'active'}">${v}${k ? ' (<i data-kn="' + k + '"></i>)' : ''}</button>`).join('');
  $('#kind-chips').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    planState.kind = b.dataset.k;
    $$('#kind-chips button').forEach((x) => x.classList.toggle('active', x === b));
    renderPlans();
  });
  /* Main photo of a stop (or its icon when there is no free photo yet). */
  function stopPic(p, size) {
    const src = typeof PHOTOS !== 'undefined' && PHOTOS[p.id] && PHOTOS[p.id][0] ? PHOTOS[p.id][0].src : '';
    return `<span class="spic ${size || ''}" data-place="${p.id}" title="${p.name}" style="border-color:${COLORS[p.type]}">${src ? `<img src="${src}" data-place="${p.id}" alt="${p.name}" loading="lazy">` : p.icon}</span>`;
  }
  const stopStrip = (ids, max) => `<div class="stop-strip">${ids.slice(0, max || 99).map((id) => stopPic(byId[id])).join('')}${
    max && ids.length > max ? `<span class="spic more">+${ids.length - max}</span>` : ''}</div>`;
  const schedHtml = (d) => (d.sched ? `<ul class="sched">${d.sched.map((x) => `<li>${x}</li>`).join('')}</ul>` : '');
  const planKm = (pl) => pl.plan.reduce((s, d) => s + d.km, 0);
  const planStops = (pl) => [...new Set(pl.plan.flatMap((d) => d.stops))];
  const planFees = (pl) => planStops(pl).reduce((s, id) => s + (byId[id].feeNote ? 0 : byId[id].fee), 0);

  /* A plan belongs to a type of tourism when it was written for it, or when at least half of its stops are of that type. */
  /* Parks a plan belongs to: named in the plan, or at least half of its stops are inside the park. */
  PLANS.forEach((pl) => {
    const stops = planStops(pl);
    pl.parks = PARKS.filter((pk) => pl.park === pk.name ||
      (pl.kind !== 'country' && stops.filter((s) => pk.places.includes(s)).length >= Math.max(1, stops.length * 0.5))).map((pk) => pk.name);
  });
  const isKind = (pl, k) => pl.kind === k || (k === 'park' && pl.parks && pl.parks.length);
  PLANS.forEach((pl) => {
    if (pl.theme) { pl.themes = [pl.theme]; return; }
    const stops = planStops(pl);
    pl.themes = INTERESTS.filter((i) => {
      const n = stops.filter((s) => byId[s].interests.includes(i.key)).length;
      return n >= 2 && n >= stops.length * 0.5;
    }).map((i) => i.key);
  });
  $('#theme-chips').innerHTML = '<button data-t="" class="active">Any type</button>' + INTERESTS.map((i) => {
    const n = PLANS.filter((pl) => pl.themes.includes(i.key)).length;
    return n ? `<button data-t="${i.key}">${i.icon} ${i.label} (${n})</button>` : '';
  }).join('');
  $('#theme-chips').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    planState.theme = b.dataset.t;
    $$('#theme-chips button').forEach((x) => x.classList.toggle('active', x === b));
    renderPlans();
  });
  $$('#kind-chips [data-kn]').forEach((el) => { el.outerHTML = PLANS.filter((pl) => isKind(pl, el.dataset.kn)).length; });
  const resetPlanChips = () => {
    planState.theme = '';
    $$('#theme-chips button').forEach((x) => x.classList.toggle('active', x.dataset.t === ''));
  };

  $('#day-chips').innerHTML = '<button data-d="0" class="active">Any length</button>' +
    [...new Set(PLANS.map((pl) => pl.days))].sort((a, b) => a - b)
      .map((d) => `<button data-d="${d}">${d === 14 ? '2 weeks' : d + ' day' + (d > 1 ? 's' : '')}</button>`).join('');
  $('#plan-region').innerHTML = '<option value="">All of Kazakhstan</option>' +
    REGIONS.filter((r) => PLANS.some((pl) => pl.regions.includes(r)))
      .map((r) => `<option value="${r}">${r} (${PLANS.filter((pl) => pl.regions.includes(r)).length})</option>`).join('');

  function renderPlans() {
    const list = PLANS.filter((pl) => pl.kind !== 'custom' &&
      (!planState.days || pl.days === planState.days) &&
      (!planState.kind || isKind(pl, planState.kind)) &&
      (!planState.theme || pl.themes.includes(planState.theme)) &&
      (!planState.region || pl.regions.includes(planState.region)))
      .sort((a, b) => a.days - b.days);
    $('#plan-list').innerHTML = list.length ? list.map((pl) => {
      const open = planState.open === pl.id;
      const r = buildRoute(pl);
      return `<article class="card" id="plan-${pl.id}">
        <div class="plan-head" data-toggle="${pl.id}">
          <div class="plan-days"><b>${pl.days}</b><small>day${pl.days > 1 ? 's' : ''}</small></div>
          <div>
            <h3>${pl.title}${pl.plan.some((d) => d.sched) ? ' <span class="kind">hour-by-hour</span>' : ''}</h3>
            <div>${pl.summary}</div>
            ${open ? '' : stopStrip(planStops(pl), 7)}
            <div class="plan-meta">Starts in ${HUBS[pl.start].name} · about ${planKm(pl).toLocaleString('en-US')} km and ${fmtTime(r.driveMins)} of driving in total
              ${pl.flights ? ` · ${pl.flights} domestic flights` : ''}${pl.car === '4x4' ? ' · 4x4 needed' : ''}<br>
              ${pl.regions.join(', ')}<br><b>Best months:</b> ${monthsText(planMonths(pl)) || 'check each stop'}
              ${pl.parks.length ? '<br>🌲 ' + pl.parks.join(', ') : ''}
              ${pl.themes.length ? '<br>' + pl.themes.map((k) => { const i = INTERESTS.find((x) => x.key === k); return `<span class="kind" style="margin:0 4px 0 0">${i.icon} ${i.label}</span>`; }).join('') : ''}</div>
          </div>
        </div>
        ${open ? `<div class="plan-body">
          ${pl.plan.map((d, i) => `<div class="day"><div class="day-n">Day ${i + 1}</div><div>
            <strong>${d.t}</strong><p>${d.d}</p>${schedHtml(d)}
            ${d.stops.length ? `<div class="stop-cards">${d.stops.map((s) =>
              `<button class="stop-card" data-place="${s}">${stopPic(byId[s])}<span data-place="${s}">${byId[s].name}</span></button>`).join('')}</div>` : ''}
            <span class="plan-meta">${d.km} km</span>
          </div></div>`).join('')}
          <div class="btn-row">
            <button class="btn" data-route="${pl.id}">Follow this trip on the map</button>
            <button class="btn ghost" data-cost="${pl.id}">Estimate the cost</button>
            <button class="btn ghost" data-print="${pl.id}">🖨 Print / save as PDF</button>
            <button class="btn ghost" data-share="${pl.id}">🔗 Copy link</button>
          </div></div>` : ''}
      </article>`;
    }).join('') : '<p class="empty">No ready-made plan matches yet. Try another length or region.</p>';
  }

  $('#day-chips').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    planState.days = +b.dataset.d;
    $$('#day-chips button').forEach((x) => x.classList.toggle('active', x === b));
    renderPlans();
  });
  $('#plan-region').addEventListener('change', (e) => { planState.region = e.target.value; renderPlans(); });
  $('#plan-list').addEventListener('click', (e) => {
    const t = e.target;
    if (t.dataset.place) return selectPlace(t.dataset.place, { from: 'list' });
    if (t.dataset.route) return showRoute(t.dataset.route);
    if (t.dataset.cost) return costPlan(t.dataset.cost);
    if (t.dataset.print) return printPlan(t.dataset.print);
    if (t.dataset.share) return copyLink(baseUrl() + '#plan/' + t.dataset.share, t);
    const head = t.closest('[data-toggle]');
    if (head) { planState.open = planState.open === head.dataset.toggle ? null : head.dataset.toggle; renderPlans(); }
  });

  function openPlan(id) {
    planState.days = 0; planState.region = ''; planState.kind = ''; planState.open = id;
    resetPlanChips();
    $$('#kind-chips button').forEach((x) => x.classList.toggle('active', x.dataset.k === ''));
    $$('#day-chips button').forEach((x) => x.classList.toggle('active', x.dataset.d === '0'));
    $('#plan-region').value = '';
    renderPlans();
    showView('plans');
    history.replaceState(null, '', '#plans');
    const el = document.getElementById('plan-' + id);
    if (el) el.scrollIntoView({ block: 'start' });
  }

  /* ================= step-by-step route ================= */
  let route = null;
  const MODE = {
    car:    { icon: '🚗', word: 'by car',   color: '#d9960a', dash: null },
    flight: { icon: '✈️', word: 'by plane', color: '#2563eb', dash: '2 10' },
    train:  { icon: '🚆', word: 'by train', color: '#1d2a30', dash: '10 8' },
    walk:   { icon: '🥾', word: '', color: '#2f9461', dash: '3 7' }
  };

  /* Road lines: js/roads.js ships the roads of every ready-made trip; anything else
     (your own trip) is asked from the public routing server once and remembered in this browser. */
  const roadCache = {}, liveRoads = {};
  if (typeof ROADS !== 'undefined') Object.assign(roadCache, ROADS);
  try { Object.assign(liveRoads, JSON.parse(localStorage.getItem('roads3') || '{}')); Object.assign(roadCache, liveRoads); } catch (e) { /* ignore */ }
  const roadKey = (a, b) => [a.lng, a.lat, b.lng, b.lat].map((n) => (+n).toFixed(3)).join(',');
  function roadKm(a, b) {
    const r = roadCache[roadKey(a, b)] || roadCache[roadKey(b, a)];
    return r && !r.x ? r.km + (r.gap0 + r.gap1) * 1.3 : null;
  }

  /* Turns a plan into an ordered list of steps with travel legs between them. */
  function buildRoute(pl) {
    const steps = [];
    let base = pl.start;
    let pos = { hub: base, lat: HUBS[base].lat, lng: HUBS[base].lng, name: cityName(base) };
    let driveMins = 0, driveKm = 0;

    function driveLeg(to) {
      let km;
      const hubSide = pos.hub ? pos : to.hub ? to : null;
      const placeSide = pos.place || to.place;
      const byRoad = haversine(pos, to) > 0.3 ? roadKm(pos, to) : null;
      if (byRoad != null) km = byRoad;
      else if (hubSide && placeSide && !(pos.hub && to.hub) && placeSide.hub === hubSide.hub) km = placeSide.km;
      else km = haversine(pos, to) * 1.3;
      const rough = (pos.place && pos.place.car === '4x4') || (to.place && to.place.car === '4x4');
      const speed = km < 25 ? 30 : rough ? 45 : 70;
      const mins = (km / speed) * 60;
      driveMins += mins; driveKm += km;
      const leg = { mode: 'car', km: Math.round(km / 5) * 5 || Math.round(km), mins, from: pos };
      if (byRoad != null) leg.road = { km: km < 10 ? Math.round(km) || 1 : Math.round(km / 5) * 5, mins };
      return leg;
    }
    const hubPoint = (key) => ({ hub: key, lat: HUBS[key].lat, lng: HUBS[key].lng, name: cityName(key) });
    function goCity(key, day, title, sub) {
      const to = hubPoint(key);
      steps.push({ day, kind: 'city', hub: key, title, sub, lat: to.lat, lng: to.lng, leg: driveLeg(to) });
      pos = to;
    }
    function doMove(m, day) {
      const dep = m.from || base;
      if (m.by === 'car') {
        const to = hubPoint(m.to);
        const leg = driveLeg(to);
        steps.push({ day, kind: 'city', hub: m.to, title: `Drive to ${to.name}`, sub: 'Your next base city', lat: to.lat, lng: to.lng,
          /* with a known road, the time comes from the real distance from where you are */
          leg: Object.assign(leg, { text: leg.road ? '' : m.time, note: leg.road ? '' : m.note }) });
        pos = to;
      } else {
        if (pos.hub !== dep) goCity(dep, day, `Return to ${cityName(dep)}`, `to take the ${m.by === 'flight' ? 'plane' : 'train'}`);
        const to = hubPoint(m.to);
        steps.push({ day, kind: 'transfer', hub: m.to, title: `${cityName(dep)} → ${to.name}`, sub: 'Your next base city', lat: to.lat, lng: to.lng,
          leg: { mode: m.by, text: m.time, note: m.note, from: pos } });
        pos = to;
      }
      base = m.to;
    }

    steps.push({ day: 1, kind: 'start', hub: base, title: `Start in ${pos.name}`, sub: `Airport ${HUBS[base].airport}`, lat: pos.lat, lng: pos.lng });
    pl.plan.forEach((d, i) => {
      const day = i + 1;
      if (d.move && !d.move.end) doMove(d.move, day);
      d.stops.forEach((s) => {
        const p = byId[s];
        if (pos.place === p) return;
        const to = { place: p, lat: p.lat, lng: p.lng, name: p.name };
        steps.push({ day, kind: 'place', place: p, title: p.name, sub: `${p.region} · stay ${p.stay.toLowerCase()}`, lat: p.lat, lng: p.lng,
          leg: p.walk ? { mode: 'walk', text: p.walk, from: pos } : driveLeg(to) });
        pos = to;
      });
      if (d.move && d.move.end) doMove(d.move, day);
      else if (d.back && pos.hub !== base) goCity(base, day, `Return to ${cityName(base)}`, 'for the night');
      else if (i === pl.plan.length - 1 && !pos.hub) goCity(base, day, `Return to ${cityName(base)}`, 'end of the trip');
    });
    return { plan: pl, steps, driveMins, driveKm: Math.round(driveKm / 10) * 10, idx: 0 };
  }

  function legText(leg) {
    const m = MODE[leg.mode];
    if (leg.mode === 'walk') return `${m.icon} ${leg.text}`;
    if (leg.mode === 'car') {
      return `${m.icon} ${leg.text || '≈ ' + fmtTime(leg.road ? leg.road.mins : leg.mins)} ${m.word} · ${leg.road ? leg.road.km + ' km by road' : '~' + leg.km + ' km'} from ${leg.from.name}` +
        (leg.note ? ` (${leg.note})` : '');
    }
    return `${m.icon} about ${leg.text} ${m.word}` + (leg.note ? ` — ${leg.note}` : '');
  }

  function showRoute(id) {
    const pl = PLANS.find((x) => x.id === id);
    route = buildRoute(pl);
    state.selected = null; markSelected();
    showView('explore');
    routeLayer.clearLayers();
    /* Only this trip's places stay on the map. */
    markerLayer.clearLayers();
    clusterLayer.clearLayers();
    closeDropdowns();
    $('#view-explore').classList.add('routing');

    route.steps.forEach((s, i) => {
      if (s.leg) {
        const m = MODE[s.leg.mode];
        s.line = L.polyline([[s.leg.from.lat, s.leg.from.lng], [s.lat, s.lng]],
          { color: m.color, weight: 4, opacity: 0.9, dashArray: m.dash }).addTo(routeLayer);
      }
      if (s.place && !layerOf(s.place).hasLayer(markers[s.place.id])) layerOf(s.place).addLayer(markers[s.place.id]);
      L.marker([s.lat, s.lng], {
        zIndexOffset: 600 + i,
        icon: L.divIcon({ className: '', iconSize: [22, 22], iconAnchor: [11, 38],
          html: `<div class="num-pin" data-step="${i}">${i + 1}</div>` })
      }).on('click', () => goStep(i)).addTo(routeLayer);
    });

    const transfers = route.steps.filter((s) => s.kind === 'transfer');
    let lastDay = 0;
    $('#route-pane').innerHTML = `
      <button class="back" id="route-close">✕ Close this trip</button>
      <div class="detail-body">
        <span class="badge" style="background:var(--sky)">${pl.days}-day trip plan</span>
        <h2 style="margin-top:8px">${pl.title}</h2>
        <p>${pl.summary}</p>
        ${stopStrip(planStops(pl))}
        <p class="note"><span id="route-total">Total driving ≈ <b>${fmtTime(route.driveMins)}</b> (~${route.driveKm.toLocaleString('en-US')} km)</span>${
          transfers.length ? ` · plus ${transfers.map((t) => `${MODE[t.leg.mode].icon} ${t.leg.text}`).join(', ')}` : ''}${
          pl.car === '4x4' ? ' · 4x4 needed' : ''}.<br>Times are estimates without stops. Click a place to zoom the map to it and open its details on the right.</p>
        <div class="step-nav">
          <button class="btn ghost" id="step-prev">← Previous</button>
          <span id="step-pos"></span>
          <button class="btn" id="step-next">Next →</button>
        </div>
        <ol class="steps">${route.steps.map((s, i) => {
          const dayHead = s.day !== lastDay ? `<li class="day-head">Day ${s.day} — ${pl.plan[s.day - 1].t}
            <p>${pl.plan[s.day - 1].d}</p>${schedHtml(pl.plan[s.day - 1])}</li>` : '';
          lastDay = s.day;
          return `${dayHead}<li class="step ${s.kind}" data-step="${i}">
            <span class="step-n">${i + 1}</span>
            ${s.place ? stopPic(s.place, 'sm') : ''}
            <div>
              ${s.leg ? `<div class="leg">${legText(s.leg)}</div>` : ''}
              <b>${s.kind === 'place' ? s.place.icon + ' ' : s.kind === 'transfer' ? '' : '★ '}${s.title}</b>
              <span>${s.sub || ''}</span>
              ${s.place ? `<p class="step-desc">${s.place.desc}${s.place.tips ? ' <i>Tip: ' + s.place.tips + '</i>' : ''}</p>` : ''}
              ${s.kind !== 'place' ? `<button class="stop-link" data-city="${s.hub}">Hotels and restaurants in ${cityName(s.hub)}</button>` : ''}
            </div></li>`;
        }).join('')}</ol>
        <div class="btn-row">
          <button class="btn ghost" id="route-cost">Estimate the cost</button>
          <button class="btn ghost" id="route-plan">Read the day-by-day plan</button>
          <button class="btn ghost" id="route-print">🖨 Print / save as PDF</button>
        </div>
        <p class="note" id="road-note">Loading road routes…</p>
        <p class="note">Solid line = by car along the road, thin dashes = no mapped road (track or estimate), dotted blue = flight, dashed dark = train, dotted green = on foot.
          Roads: © OpenStreetMap contributors, routed with OSRM.</p>
      </div>`;
    showPane('route');
    $('#route-close').onclick = closeRoute;
    $('#step-prev').onclick = () => goStep(route.idx - 1);
    $('#step-next').onclick = () => goStep(route.idx + 1);
    $('#route-cost').onclick = () => costPlan(pl.id);
    $('#route-print').onclick = () => printPlan(pl.id);
    $('#route-plan').onclick = () => (pl.kind === 'custom' ? showView('mytrip') : openPlan(pl.id));
    $('#route-pane .steps').onclick = (e) => {
      const li = e.target.closest('li.step');
      if (li && e.target.dataset.city) markStep(+li.dataset.step);
      if (e.target.dataset.city) return openCity(e.target.dataset.city);
      if (li) goStep(+li.dataset.step);
    };
    setTimeout(() => {
      map.invalidateSize();
      map.fitBounds(L.latLngBounds(route.steps.map((s) => [s.lat, s.lng])).pad(0.2), { maxZoom: 11 });
      markStep(0);
    }, 30);
    loadRoads(route);
  }

  /* ---- real roads: each car leg is routed on OpenStreetMap roads by the public OSRM server ---- */
  function decodePolyline(str) {
    const pts = [];
    let i = 0, lat = 0, lng = 0;
    while (i < str.length) {
      for (const which of [0, 1]) {
        let shift = 0, result = 0, b;
        do { b = str.charCodeAt(i++) - 63; result |= (b & 31) << shift; shift += 5; } while (b >= 32);
        const d = result & 1 ? ~(result >> 1) : result >> 1;
        if (which === 0) lat += d; else lng += d;
      }
      pts.push([lat / 1e5, lng / 1e5]);
    }
    return pts;
  }
  async function roadFor(a, b) {
    const key = roadKey(a, b);
    if (roadCache[key]) return Object.assign({ cached: true }, roadCache[key]);
    const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=simplified&geometries=polyline`);
    if (!r.ok) throw new Error('routing ' + r.status);
    const j = await r.json();
    if (j.code !== 'Ok' || !j.routes.length) throw new Error('no route');
    let rd = { g: j.routes[0].geometry, km: j.routes[0].distance / 1000, gap0: j.waypoints[0].distance / 1000, gap1: j.waypoints[1].distance / 1000 };
    /* The mapped road stops far from the place, or loops absurdly: treat it as "no mapped road". */
    if (rd.gap0 > 12 || rd.gap1 > 12 || rd.km / haversine(a, b) > 15) rd = { x: 1 };
    roadCache[key] = liveRoads[key] = rd;
    try { localStorage.setItem('roads3', JSON.stringify(liveRoads)); } catch (e) { /* storage full: keep in memory only */ }
    return rd;
  }
  async function loadRoads(rt) {
    const legs = rt.steps.filter((s) => s.line && s.leg.mode === 'car' && haversine(s.leg.from, s) > 0.3);
    const note = () => $('#road-note');
    let done = 0, failed = 0, km = 0, mins = 0, tracks = 0;
    for (const s of legs) {
      if (route !== rt) return;
      try {
        const rd = await roadFor(s.leg.from, s);
        if (route !== rt) return;
        if (rd.x) { s.line.setStyle({ weight: 3, dashArray: '2 7' }); tracks++; done++; continue; }
        const pts = decodePolyline(rd.g);
        s.line.setLatLngs(pts);
        /* Where the road ends before the place (a desert track, a trail), join the gap with thin dashes. */
        const dash = { color: MODE.car.color, weight: 3, opacity: 0.9, dashArray: '2 7' };
        if (rd.gap0 > 0.3) L.polyline([[s.leg.from.lat, s.leg.from.lng], pts[0]], dash).addTo(routeLayer);
        if (rd.gap1 > 0.3) L.polyline([pts[pts.length - 1], [s.lat, s.lng]], dash).addTo(routeLayer);
        const total = rd.km + (rd.gap0 + rd.gap1) * 1.3;
        const rough = (s.place && s.place.car === '4x4') || (s.leg.from.place && s.leg.from.place.car === '4x4');
        s.leg.road = { km: total < 10 ? Math.round(total) || 1 : Math.round(total / 5) * 5, mins: (total / (total < 25 ? 30 : rough ? 45 : 70)) * 60 };
        const el = $(`#route-pane li.step[data-step="${rt.steps.indexOf(s)}"] .leg`);
        if (el) el.textContent = legText(s.leg);
        done++;
        if (!rd.cached) await new Promise((res) => setTimeout(res, 300));
      } catch (e) {
        failed++;
        if (failed >= 3 && !done) break;
      }
      if (note()) note().textContent = `Loading road routes… ${done} of ${legs.length}`;
    }
    if (route !== rt || !note()) return;
    rt.steps.forEach((s) => { if (s.leg && s.leg.mode === 'car') { km += s.leg.road ? s.leg.road.km : s.leg.km; mins += s.leg.road ? s.leg.road.mins : s.leg.mins; } });
    if (done) $('#route-total').innerHTML = `Total driving ≈ <b>${fmtTime(mins)}</b> (${(Math.round(km / 10) * 10).toLocaleString('en-US')} km by road)`;
    note().textContent = done === legs.length ? 'Car legs follow the mapped roads.' + (tracks ? ` ${tracks} leg${tracks > 1 ? 's are' : ' is'} on unmapped tracks and shown as a dashed straight line with an estimated time.` : '')
      : done ? `Road routes loaded for ${done} of ${legs.length} car legs; the rest are straight lines.`
      : 'The road-routing service did not answer, so car legs are drawn as straight lines. Reopen the trip to try again.';
  }

  function markStep(i) {
    route.idx = i;
    $$('#route-pane li.step').forEach((li) => li.classList.toggle('active', +li.dataset.step === i));
    $$('.num-pin').forEach((el) => el.classList.toggle('active', +el.dataset.step === i));
    $('#step-pos').textContent = `Step ${i + 1} of ${route.steps.length}`;
    $('#step-prev').disabled = i === 0;
    $('#step-next').disabled = i === route.steps.length - 1;
  }
  function goStep(i) {
    if (!route || i < 0 || i >= route.steps.length) return;
    const s = route.steps[i];
    markStep(i);
    const li = $(`#route-pane li.step[data-step="${i}"]`);
    if (li) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (s.kind === 'place') selectPlace(s.place.id, { keepView: true });
    else { state.selected = null; markSelected(); showInfo(false); }
    /* Zoom right in: close enough to see the place itself, a little wider when the pin is only approximate. */
    map.flyTo([s.lat, s.lng], s.kind === 'place' ? (s.place.approx ? 13 : 15) : 13, { duration: 1.4 });
  }
  /* Back from a place or city page: return to the step you were on, not to the top of the list. */
  function backToRoute() {
    showPane('route');
    const li = $(`#route-pane li.step[data-step="${route.idx}"]`);
    if (li) li.scrollIntoView({ block: 'center' });
  }
  $('#routebar-close').addEventListener('click', () => closeRoute());
  function closeRoute() {
    route = null;
    routeLayer.clearLayers();
    showInfo(false);
    $('#view-explore').classList.remove('routing');
    setTimeout(() => map.invalidateSize(), 0);
    showPane('list');
    renderList();
  }

  /* ================= budget ================= */
  $('#b-plan').innerHTML = '<option value="">Custom trip — enter your own numbers</option>' +
    PLANS.slice().sort((a, b) => a.days - b.days)
      .map((pl) => `<option value="${pl.id}">${pl.days} day${pl.days > 1 ? 's' : ''} — ${pl.title}</option>`).join('');
  $('#b-rate').value = RATES.KZT;

  function fillFromPlan() {
    const pl = PLANS.find((x) => x.id === $('#b-plan').value);
    if (!pl) return;
    $('#b-days').value = pl.days;
    $('#b-km').value = planKm(pl);
    $('#b-flights').value = pl.flights;
    $('#b-fees').value = planFees(pl);
    $('#b-car').value = pl.car;
  }

  function calcBudget() {
    const n = (id, min) => Math.max(min, parseFloat($(id).value) || 0);
    const people = Math.round(n('#b-people', 1)), days = Math.round(n('#b-days', 1));
    const km = n('#b-km', 0), flights = n('#b-flights', 0), fees = n('#b-fees', 0);
    const car = $('#b-car').value, level = $('#b-level').value, mode = $('#b-transport').value;
    const cur = $('#b-cur').value;
    const rate = cur === 'KZT' ? n('#b-rate', 1) : RATES[cur];
    const sym = { USD: '$', EUR: '€', KZT: '₸' }[cur];
    const money = (usd) => {
      let v = usd * rate;
      v = cur === 'KZT' ? Math.round(v / 100) * 100 : Math.round(v);
      return sym + v.toLocaleString('en-US');
    };

    const rooms = Math.ceil(people / 2);
    const vehicles = Math.ceil(people / COSTS.seats);
    const rows = [];
    rows.push(['Accommodation', `${days} night${days > 1 ? 's' : ''} × ${rooms} room${rooms > 1 ? 's' : ''} × $${COSTS.lodging[level]}`,
      days * rooms * COSTS.lodging[level]]);
    rows.push(['Food', `${days} days × ${people} × $${COSTS.food[level]}`, days * people * COSTS.food[level]]);

    if (mode === 'group') {
      rows.push(['Shared group tours', `${days} days × ${people} × $${COSTS.group[car]} (transport, usually with a guide)`,
        days * people * COSTS.group[car]]);
    } else if (mode === 'driver') {
      const perCar = Math.max(km * COSTS.driverKm[car], days * COSTS.driverMin[car]);
      rows.push([`Private ${car === '4x4' ? '4x4' : 'car'} with driver`,
        `${vehicles} vehicle${vehicles > 1 ? 's' : ''} · ${km.toLocaleString('en-US')} km, fuel included`, perCar * vehicles]);
    } else {
      rows.push([`Rental ${car === '4x4' ? '4x4' : 'car'}`, `${vehicles} vehicle${vehicles > 1 ? 's' : ''} × ${days} days × $${COSTS.rentalDay[car]}`,
        vehicles * days * COSTS.rentalDay[car]]);
      rows.push(['Fuel', `${km.toLocaleString('en-US')} km`, vehicles * km * COSTS.fuelKm[car]]);
    }
    if ($('#b-guide').checked) rows.push(['English-speaking guide', `${days} days × $${COSTS.guideDay}`, days * COSTS.guideDay]);
    if (fees) rows.push(['Entrance and park fees', `${people} × $${fees}`, people * fees]);
    if (flights) rows.push(['Domestic flights', `${people} × ${flights} × $${COSTS.flight}`, people * flights * COSTS.flight]);

    const total = rows.reduce((s, r) => s + r[2], 0);
    const speed = car === '4x4' ? 50 : 65;
    $('#b-rate').closest('label').style.visibility = cur === 'KZT' ? 'visible' : 'hidden';
    $('#budget-out').innerHTML = `
      <p class="total-sub">Estimated total for ${people} traveller${people > 1 ? 's' : ''}, ${days} day${days > 1 ? 's' : ''}</p>
      <p class="total">${money(total)}</p>
      <p class="total-sub">${money(total / people)} per person · ${money(total / people / days)} per person per day<br>
        Likely range ${money(total * 0.8)} – ${money(total * 1.25)}</p>
      <table class="breakdown">
        ${rows.map((r) => `<tr><td>${r[0]}<small>${r[1]}</small></td><td>${money(r[2])}</td></tr>`).join('')}
        <tr class="sum"><td>Total</td><td>${money(total)}</td></tr>
      </table>
      <p class="note">Time on the road: about <b>${fmtTime((km / speed) * 60)}</b> of driving in total,
        ≈ ${fmtTime((km / speed) * 60 / days)} per day${flights ? `, plus ${flights} flight${flights > 1 ? 's' : ''} (allow half a day each with airport time)` : ''}.</p>
      <p class="note">Based on typical ${new Date().getFullYear()} prices in US dollars. One room per two travellers, one vehicle per ${COSTS.seats}.
        International flights, visas, insurance and souvenirs are not included.</p>`;
  }

  $('#b-plan').addEventListener('change', () => { fillFromPlan(); calcBudget(); });
  $('#budget-form').addEventListener('input', (e) => { if (e.target.id !== 'b-plan') calcBudget(); });

  function costPlan(id) {
    $('#b-plan').value = id;
    fillFromPlan();
    calcBudget();
    showView('budget');
    history.replaceState(null, '', '#budget');
  }

  /* ================= tour operators ================= */
  const regionOptions = '<option value="">All of Kazakhstan</option>' + REGIONS.map((r) => `<option>${r}</option>`).join('');
  $('#o-region').innerHTML = regionOptions;
  $('#s-region').innerHTML = regionOptions;
  const initials = (name) => name.replace(/\(.*?\)/g, '').replace(/^The /, '').split(/[\s.\-—]+/)
    .filter((w) => /^[A-Za-z0-9]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  const tileColor = (name) => `hsl(${([...name].reduce((s, c) => s + c.charCodeAt(0), 0) * 37) % 360} 42% 40%)`;
  const domainOf = (url) => { try { return new URL(url).hostname; } catch (e) { return ''; } };
  /* Card picture: coloured tile with initials, plus the site icon (operators) or a symbol (hotels, restaurants). */
  const tile = (name, mark, domain) => `<div class="logo" style="background:${tileColor(name)}"><span>${initials(name)}</span>${
    domain ? `<img src="https://www.google.com/s2/favicons?sz=64&domain=${domain}" alt="" loading="lazy" onerror="this.remove()">` : `<i>${mark}</i>`}</div>`;
  const starsHtml = (n) => (n
    ? `<div class="stars" title="${n}-star hotel">${'★'.repeat(n)}<s>${'★'.repeat(5 - n)}</s> <small>${n}-star hotel</small></div>`
    : '<div class="stars"><small>Star class not checked</small></div>');

  function renderOperators() {
    const region = $('#o-region').value;
    const list = guidesFor(region);
    $('#operators-out').innerHTML = `
      <p class="count">${list.length} operators and guides${region ? ' working in ' + region : ''}</p>
      <div class="bcards">${list.map((g) => `<article class="bcard">
        ${tile(g.name, '', domainOf(g.url))}
        <div class="bbody">
          <small class="bcity">📍 ${OPERATOR_BASE[g.name] || 'Kazakhstan'}</small>
          <h3>${g.name}</h3>
          <span class="kind">${g.kind}</span>
          <p>${g.note}</p>
          <p class="plan-meta"><b>Works in:</b> ${g.regions === 'all' ? 'all of Kazakhstan' : g.regions.join(', ')}</p>
          <div class="btn-row"><a class="btn" href="${g.url}" ${ext}>Website</a>
            <a class="btn ghost" href="${googleUrl(g.name + ' Kazakhstan tours reviews')}" ${ext}>★ Traveller reviews</a></div>
        </div></article>`).join('')}</div>
      <p class="note">Many independent local guides only advertise on Instagram:
        <a href="${googleUrl('site:instagram.com English speaking guide ' + (region || 'Kazakhstan') + ' tours')}" ${ext}>search Instagram profiles</a>.
        The official portal also keeps a <a href="https://kazakhstan.travel/en/guides" ${ext}>register of guides</a>.</p>
      <p class="note">Listings are a starting point, not an endorsement. We do not show star ratings for operators because we cannot verify them —
        use the reviews link, and confirm English ability and prices directly.</p>`;
  }
  $('#o-region').addEventListener('change', renderOperators);

  /* ================= hotels and restaurants ================= */
  const stayState = { kind: 'all' };
  function renderStay() {
    const region = $('#s-region').value;
    const hubs = region
      ? [...new Set(PLACES.filter((p) => p.region === region && !p.basic).map((p) => p.hub))]
      : Object.keys(HUBS);
    $('#stay-out').innerHTML = hubs.map((h) => {
      const city = cityName(h);
      const hotels = stayState.kind === 'food' ? [] : (HOTELS[h] || []);
      const food = stayState.kind === 'hotels' ? [] : (RESTAURANTS[h] || []);
      return `<section class="city-block"><h2>${HUBS[h].name}</h2>
        <div class="bcards">
          ${hotels.map((n) => `<article class="bcard">${tile(n, '🏨')}<div class="bbody">
            <small class="bcity">📍 ${city} · Hotel</small><h3>${n}</h3>${starsHtml(HOTEL_STARS[n])}
            <p>International-standard hotel where reception normally speaks English. Confirm when you book.</p>
            <div class="btn-row"><a class="btn" href="${hotelUrl(n, city)}" ${ext}>Prices on Booking.com</a>
              <a class="btn ghost" href="${mapsSearchUrl(n + ' ' + city)}" ${ext}>Photos &amp; guest reviews</a></div></div></article>`).join('')}
          ${food.map((r) => `<article class="bcard">${tile(r.name, '🍽️')}<div class="bbody">
            <small class="bcity">📍 ${city} · Restaurant</small><h3>${r.name}</h3>
            <p>${r.note}</p>
            <div class="btn-row"><a class="btn" href="${mapsSearchUrl(r.name + ' restaurant ' + city)}" ${ext}>Photos, reviews &amp; map</a>
              <a class="btn ghost" href="${googleUrl('site:instagram.com ' + r.name + ' ' + city)}" ${ext}>Instagram</a></div></div></article>`).join('')}
        </div>
        <p class="plan-meta">${hotels.length || food.length ? 'More in' : 'Nothing hand-picked yet in'} ${city}:
          ${stayState.kind === 'food' ? '' : `<a href="${cityHotelsUrl(city)}" ${ext}>all hotels on Booking.com</a>`}
          ${stayState.kind === 'all' ? ' · ' : ''}
          ${stayState.kind === 'hotels' ? '' : `<a href="${mapsSearchUrl('Kazakh national cuisine restaurant ' + city)}" ${ext}>national-cuisine restaurants on Google Maps</a>`}</p>
      </section>`;
    }).join('') + `
      <p class="note">${DISHES}</p>
      <p class="note">Stars show the hotel class advertised by the hotel or its chain. Guest scores, current photos and prices change all the time,
        so they open on Booking.com and Google Maps rather than being copied here.</p>`;
  }
  $('#s-region').addEventListener('change', renderStay);
  $('#s-kind').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    stayState.kind = b.dataset.k;
    $$('#s-kind button').forEach((x) => x.classList.toggle('active', x === b));
    renderStay();
  });

  /* ================= favourites and "My trip" ================= */
  let favs = [];
  try { favs = JSON.parse(localStorage.getItem('favs') || '[]').filter((id) => byId[id]); } catch (e) { /* ignore */ }
  const mtOff = new Set();
  let myTrip = null;
  function isFav(id) { return favs.includes(id); }
  function favBtn(id) {
    return `<button class="fav${isFav(id) ? ' on' : ''}" data-fav="${id}" title="Save to My trip" aria-label="Save to My trip">♥</button>`;
  }
  function toggleFav(id) {
    favs = isFav(id) ? favs.filter((x) => x !== id) : favs.concat(id);
    try { localStorage.setItem('favs', JSON.stringify(favs)); } catch (e) { /* ignore */ }
    updateFavUI();
  }
  function updateFavUI() {
    $('#fav-count').textContent = favs.length;
    $$('[data-fav]').forEach((b) => b.classList.toggle('on', isFav(b.dataset.fav)));
    const t = $('#fav-toggle');
    if (t) t.textContent = isFav(t.dataset.fav) ? '♥ Saved in My trip — remove' : '♡ Save to My trip';
    renderMyTrip();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-fav]');
    if (!b) return;
    e.stopPropagation(); e.preventDefault();
    toggleFav(b.dataset.fav);
  }, true);

  $('#mt-start').innerHTML = '<option value="">Automatic — where most of my places are</option>' +
    Object.keys(HUBS).map((k) => `<option value="${k}">${HUBS[k].name}</option>`).join('');

  function renderMyTrip() {
    $('#mt-n').textContent = favs.length ? favs.length + ' saved' : '';
    $('#mt-list').innerHTML = favs.length
      ? `<ul class="results mt">${favs.map((id) => {
          const p = byId[id];
          return `<li><input type="checkbox" data-mt="${id}" ${mtOff.has(id) ? '' : 'checked'} aria-label="Include ${p.name}">
            <span class="li-icon" style="border-color:${COLORS[p.type]}">${p.icon}</span>
            <div><b><button class="stop-link" data-place="${id}">${p.name}</button></b>
              <span>${p.region} · ${p.km} km from ${cityName(p.hub)} · needs ${p.stay.toLowerCase()}</span></div>
            <button class="fav on" data-fav="${id}" title="Remove from My trip" aria-label="Remove">✕</button></li>`;
        }).join('')}</ul>
        <div class="btn-row"><button class="btn ghost" id="mt-map">Show my places on the map</button></div>`
      : `<p class="empty">Nothing saved yet. Open a place on the map or in the Attractions list and press <b>♥</b>.</p>
         <div class="btn-row"><button class="btn" data-go="explore">Open the map</button>
           <button class="btn ghost" data-go="attractions">Browse attractions</button></div>`;
    $('#mt-build').disabled = !favs.some((id) => !mtOff.has(id));
  }

  /* --- the builder --- */
  const hubPt = (k) => ({ hub: k, lat: HUBS[k].lat, lng: HUBS[k].lng });
  function est(a, b) {
    let km;
    const hubSide = a.hub ? a : b.hub ? b : null, placeSide = a.place || b.place;
    const byRoad = haversine(a, b) > 0.3 ? roadKm(a, b) : null;
    if (byRoad != null) km = byRoad;
    else if (hubSide && placeSide && !(a.hub && b.hub) && placeSide.hub === hubSide.hub) km = placeSide.km;
    else km = haversine(a, b) * 1.3;
    const rough = (a.place && a.place.car === '4x4') || (b.place && b.place.car === '4x4');
    return { km, mins: (km / (km < 25 ? 30 : rough ? 45 : 70)) * 60 };
  }
  /* Visiting time in minutes, read from the "stay" text ("2–3 hours", "Half day", "1–2 days"…). */
  function stayMins(p) {
    const s = p.stay.toLowerCase();
    if (/half/.test(s)) return 240;
    if (/evening|night/.test(s)) return 180;
    const m = s.match(/(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?\s*(min|hour|day)/);
    if (!m) return 120;
    const v = m[2] ? (+m[1] + +m[2]) / 2 : +m[1];
    return m[3] === 'min' ? v : m[3] === 'hour' ? v * 60 : v * 480;
  }
  /* Getting from one base city to the next: fly when it is far, drive otherwise. */
  function hop(a, b) {
    const d = haversine(HUBS[a], HUBS[b]), fly = d > 450;
    const mins = fly ? (d / 700) * 60 + 30 : ((d * 1.25) / 70) * 60;
    return { fly, mins: fly ? mins + 150 : mins, km: fly ? 0 : d * 1.25, drive: fly ? 0 : mins,
      move: { to: b, by: fly ? 'flight' : 'car', time: fmtTime(mins),
        note: fly ? 'check for a direct flight — otherwise connect through Almaty or Astana' : 'estimate' } };
  }
  function packTrip(ids, startKey, pace) {
    const groups = {};
    ids.forEach((id) => { const p = byId[id]; (groups[p.hub] = groups[p.hub] || []).push(p); });
    const start = startKey || Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length)[0];
    const order = [], left = new Set(Object.keys(groups));
    let cur = start;
    while (left.size) {
      let best = null, bd = Infinity;
      left.forEach((h) => { const d = h === cur ? -1 : haversine(HUBS[cur], HUBS[h]); if (d < bd) { bd = d; best = h; } });
      order.push(best); left.delete(best); cur = best;
    }
    const days = [];
    let base = start;
    order.forEach((h) => {
      const home = hubPt(h);
      let day = { hub: h, stops: [], km: 0, drive: 0, mins: 0 };
      if (h !== base) {
        const m = hop(base, h);
        Object.assign(day, { move: m.move, mins: m.mins, km: m.km, drive: m.drive });
        base = h;
      }
      const todo = groups[h].slice(), seq = [];
      let c = home;
      const far = (from, q) => (from.hub ? q.km : haversine(from, q) * 1.3);
      while (todo.length) { todo.sort((a, b) => far(c, a) - far(c, b)); c = todo.shift(); seq.push(c); }
      let pos = home;
      /* End the day: go back to the city, unless that is too far or the next stop is much closer from here. */
      const close = (next) => {
        const r = est(pos, home);
        const stayOut = next && est(pos, next).mins < est(home, next).mins * 0.6;
        if (!pos.hub && !stayOut && day.mins + r.mins <= pace * 1.25) { day.back = true; day.km += r.km; day.drive += r.mins; pos = home; }
        days.push(day);
        day = { hub: h, stops: [], km: 0, drive: 0, mins: 0 };
      };
      seq.forEach((p) => {
        const to = { place: p, lat: p.lat, lng: p.lng };
        const visit = stayMins(p), n = visit >= 720 ? Math.round(visit / 480) : 1, v1 = Math.min(visit, Math.max(120, pace - 120));
        if (day.stops.length && day.mins + est(pos, to).mins + v1 + est(to, home).mins > pace) close(to);
        const go = est(pos, to);
        day.stops.push(p.id); day.km += go.km; day.drive += go.mins; day.mins += go.mins + v1; pos = to;
        for (let k = 1; k < n; k++) { days.push(day); day = { hub: h, stops: [p.id], km: 20, drive: 30, mins: pace, more: p }; }
        if (n > 1) day.mins = pace;
      });
      close();
    });
    return { start, days };
  }

  function buildMyTrip() {
    const ids = favs.filter((id) => !mtOff.has(id));
    if (!ids.length) return;
    const want = Math.min(30, Math.max(1, Math.round(+$('#mt-days').value || 1)));
    const chosen = +$('#mt-pace').value, startKey = $('#mt-start').value;
    let pace = chosen, packed = packTrip(ids, startKey, pace);
    [600, 720].forEach((faster) => {
      if (packed.days.length > want && faster > pace) { pace = faster; packed = packTrip(ids, startKey, pace); }
    });
    const needed = packed.days.length;
    const days = packed.days.slice(0, want);
    const kept = [...new Set(days.flatMap((d) => d.stops))];
    const dropped = ids.filter((id) => !kept.includes(id));
    const last = days[days.length - 1];
    let endCity = last.hub;
    if ($('#mt-loop').checked && last.hub !== packed.start && !last.move) {
      const m = hop(last.hub, packed.start);
      last.move = Object.assign(m.move, { end: true });
      last.back = false; last.km += m.km; last.drive += m.drive;
      endCity = packed.start;
    }
    const plan = days.map((d) => {
      const short = (q) => searchName(q).replace(/\s+/g, ' ');
      const names = d.stops.map((id) => short(byId[id]));
      const mv = d.move ? `${d.move.by === 'flight' ? 'Fly' : 'Drive'} to ${cityName(d.move.to)}` : '';
      const t = d.more ? 'More time at ' + short(d.more) + (mv ? ' – ' + mv.toLowerCase().replace(/^./, (ch) => ch) : '')
        : ((d.move && d.move.end ? [...names, mv] : [mv, ...names]).filter(Boolean).join(' – ') || 'Free day');
      const km = Math.round(d.km / 10) * 10;
      const text = d.more ? `Another day here — ${d.more.name} needs ${d.more.stay.toLowerCase()}.${d.move ? ` Then ${mv.toLowerCase()}.` : ''}`
        : `${d.drive > 5 ? `About ${fmtTime(d.drive)} on the road (~${km} km). ` : ''}${
            d.stops.length ? 'Visits: ' + d.stops.map((id) => `${short(byId[id])} (${byId[id].stay.toLowerCase()})`).join(', ') + '. ' : ''}${
            d.move && d.move.end ? `The day ends in ${cityName(d.move.to)}.` : d.back ? `Sleep in ${cityName(d.hub)}.` : 'Sleep near the last stop.'}`;
      const o = { t, stops: d.stops, km, d: text };
      if (d.back) o.back = true;
      if (d.move) o.move = d.move;
      return o;
    });
    const pl = {
      id: 'custom', kind: 'custom', days: plan.length,
      title: `My trip: ${kept.length} place${kept.length > 1 ? 's' : ''} in ${plan.length} day${plan.length > 1 ? 's' : ''}`,
      start: packed.start, car: kept.some((id) => byId[id].car === '4x4') ? '4x4' : 'any',
      flights: days.filter((d) => d.move && d.move.by === 'flight').length,
      regions: [...new Set(kept.map((id) => byId[id].region))], summary: 'Built from your saved places.', plan
    };
    const i = PLANS.findIndex((x) => x.id === 'custom');
    if (i >= 0) PLANS[i] = pl; else PLANS.push(pl);
    let opt = $('#b-plan option[value="custom"]');
    if (!opt) { opt = document.createElement('option'); opt.value = 'custom'; $('#b-plan').insertBefore(opt, $('#b-plan').children[1]); }
    opt.textContent = '★ ' + pl.title;
    myTrip = { pl, needed, want, pace, chosen, dropped, endCity };
    renderTripOut();
    $('#mt-out').scrollIntoView({ block: 'start', behavior: 'smooth' });
    return pl;
  }
  function renderTripOut() {
    if (!myTrip) { $('#mt-out').innerHTML = ''; return; }
    const { pl, needed, want, pace, chosen, dropped, endCity } = myTrip;
    const r = buildRoute(pl);
    const notes = [];
    if (dropped.length) notes.push(`<div class="tip"><strong>Too much for ${want} day${want > 1 ? 's' : ''}.</strong> Even at a packed pace these places need about ${needed} days.
      Left out: ${placeLinks(dropped)}. Add days or untick some places.</div>`);
    else if (pace > chosen) notes.push(`<div class="tip"><strong>Tight fit.</strong> To fit into ${want} days, the days are fuller than the pace you chose — about ${pace / 60} h of driving and visits a day.</div>`);
    if (myTrip.shared != null) notes.push(`<div class="season-box"><strong>Opened from a shared link.</strong> ${myTrip.shared
      ? myTrip.shared + ' place' + (myTrip.shared > 1 ? 's were' : ' was') + ' added to your saved list.' : 'All of its places were already in your saved list.'}</div>`);
    if (needed < want) notes.push(`<div class="season-box"><strong>Everything fits in ${needed} day${needed > 1 ? 's' : ''}</strong> — you have ${want - needed} to spare. Save more places, or choose a slower pace.</div>`);
    $('#mt-out').innerHTML = `<article class="card" style="margin-top:16px">
      <div class="plan-head" style="cursor:default">
        <div class="plan-days"><b>${pl.days}</b><small>day${pl.days > 1 ? 's' : ''}</small></div>
        <div><h3>${pl.title}</h3>
          <div class="plan-meta">Starts in ${HUBS[pl.start].name}, ends in ${cityName(endCity)} · about ${fmtTime(r.driveMins)} of driving (~${r.driveKm.toLocaleString('en-US')} km)
            ${pl.flights ? ` · ${pl.flights} domestic flight${pl.flights > 1 ? 's' : ''}` : ''}${pl.car === '4x4' ? ' · 4x4 needed' : ''}<br>
            ${pl.regions.join(', ')}<br><b>Best months:</b> ${monthsText(planMonths(pl)) || 'no single month suits every stop — check each one'}</div></div>
      </div>
      ${notes.join('')}
      <div class="plan-body">
        ${pl.plan.map((d, k) => `<div class="day"><div class="day-n">Day ${k + 1}</div><div><strong>${d.t}</strong><p>${d.d}</p>
          ${d.stops.length ? `<div class="stop-cards">${d.stops.map((s) => `<button class="stop-card" data-place="${s}">${stopPic(byId[s])}<span data-place="${s}">${byId[s].name}</span></button>`).join('')}</div>` : ''}</div></div>`).join('')}
        <div class="btn-row">
          <button class="btn" data-route="custom">Follow this trip on the map</button>
          <button class="btn ghost" data-cost="custom">Estimate the cost</button>
          <button class="btn ghost" data-print="custom">🖨 Print / save as PDF</button>
          <button class="btn ghost" data-share-trip="1">🔗 Copy a link to this trip</button>
        </div>
        <p class="note">The link reopens this page with the same places, days and pace — send it to your travel companions or keep it for yourself.
          Driving times use road distances where the site has them and straight-line estimates otherwise, and the order is chosen to keep driving short — check each stop's page before you go.</p>
      </div></article>`;
  }
  $('#view-mytrip').addEventListener('click', (e) => {
    const d = e.target.dataset;
    if (d.place) return selectPlace(d.place, { from: 'list' });
    if (d.go) return showView(d.go);
    if (d.route) return showRoute('custom');
    if (d.cost) return costPlan('custom');
    if (d.print) return printPlan('custom');
    if (d.shareTrip) return copyLink(tripUrl(), e.target);
    if (e.target.id === 'mt-map') return showOnMap({ ids: favs.slice(), idsLabel: 'my saved places' });
    if (e.target.id === 'mt-build') buildMyTrip();
  });
  $('#view-mytrip').addEventListener('change', (e) => {
    const id = e.target.dataset.mt;
    if (!id) return;
    if (e.target.checked) mtOff.delete(id); else mtOff.add(id);
    $('#mt-build').disabled = !favs.some((x) => !mtOff.has(x));
  });

  $('#resources').innerHTML = '<h3>Useful websites</h3><ul class="link-list">' +
    RESOURCES.map((r) => `<li><a href="${r.url}" ${ext}>${r.name}</a><small>${r.note}</small></li>`).join('') + '</ul>';

  /* ================= share links ================= */
  const baseUrl = () => location.href.split('#')[0];
  function copyLink(url, btn) {
    const done = () => { const old = btn.textContent; btn.textContent = '✓ Link copied'; setTimeout(() => (btn.textContent = old), 2000); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, () => window.prompt('Copy this link:', url));
    else window.prompt('Copy this link:', url);
  }
  function tripUrl() {
    const ids = myTrip ? [...new Set(myTrip.pl.plan.flatMap((d) => d.stops))].concat(myTrip.dropped) : favs.filter((id) => !mtOff.has(id));
    return `${baseUrl()}#trip=${ids.join(',')}&d=${myTrip ? myTrip.want : $('#mt-days').value}&p=${$('#mt-pace').value}` +
      `${$('#mt-start').value ? '&s=' + $('#mt-start').value : ''}&l=${$('#mt-loop').checked ? 1 : 0}`;
  }
  function openSharedTrip(str) {
    const q = new URLSearchParams(str);
    const ids = (q.get('trip') || '').split(',').filter((id) => byId[id]);
    showView('mytrip');
    if (!ids.length) return;
    const added = ids.filter((id) => !isFav(id));
    favs = favs.concat(added);
    try { localStorage.setItem('favs', JSON.stringify(favs)); } catch (e) { /* ignore */ }
    mtOff.clear();
    favs.forEach((id) => { if (!ids.includes(id)) mtOff.add(id); });
    const days = Math.round(+q.get('d'));
    if (days >= 1 && days <= 30) $('#mt-days').value = days;
    if (['360', '480', '600'].includes(q.get('p'))) $('#mt-pace').value = q.get('p');
    $('#mt-start').value = HUBS[q.get('s')] ? q.get('s') : '';
    $('#mt-loop').checked = q.get('l') !== '0';
    updateFavUI();
    buildMyTrip();
    myTrip.shared = added.length;
    renderTripOut();
  }

  /* ================= printable plan (the browser's "Save as PDF") ================= */
  function printPlan(id) {
    const pl = PLANS.find((x) => x.id === id);
    if (!pl) return;
    const r = buildRoute(pl);
    const transfers = r.steps.filter((s) => s.kind === 'transfer');
    const stops = planStops(pl);
    const pics = stops.map((sid) => (typeof PHOTOS !== 'undefined' && PHOTOS[sid] && PHOTOS[sid][0] ? { src: PHOTOS[sid][0].src, name: byId[sid].name } : null)).filter(Boolean).slice(0, 5);
    const link = pl.kind === 'custom' ? tripUrl() : baseUrl() + '#plan/' + pl.id;
    let sheet = $('#print-sheet');
    if (!sheet) { sheet = document.createElement('div'); sheet.id = 'print-sheet'; document.body.appendChild(sheet); }
    sheet.innerHTML = `
      <header><small>Uly Dala — Kazakhstan travel map</small>
        <h1>${pl.title}</h1><p>${pl.summary}</p>
        <p class="p-meta"><b>${pl.days} day${pl.days > 1 ? 's' : ''}</b> · starts in ${HUBS[pl.start].name} (airport ${HUBS[pl.start].airport})
          · driving ≈ ${fmtTime(r.driveMins)}, about ${r.driveKm.toLocaleString('en-US')} km${
          transfers.length ? ' · plus ' + transfers.map((t) => `${MODE[t.leg.mode].word.replace('by ', '')} ${t.title}, ${t.leg.text}`).join('; ') : ''}${
          pl.car === '4x4' ? ' · <b>4x4 needed</b>' : ''}<br>
          Regions: ${pl.regions.join(', ')} · Best months: ${monthsText(planMonths(pl)) || 'check each stop'}</p>
        ${pics.length ? `<div class="p-pics">${pics.map((x) => `<figure><img src="${x.src}" alt=""><figcaption>${x.name}</figcaption></figure>`).join('')}</div>` : ''}
      </header>
      ${pl.plan.map((d, i) => {
        const steps = r.steps.filter((x) => x.day === i + 1 && x.kind !== 'start');
        return `<section class="p-day"><h2><span>Day ${i + 1}</span> ${d.t}</h2><p>${d.d}</p>${schedHtml(d)}
          ${steps.length ? `<table>${steps.map((x) => `<tr><td class="p-leg">${x.leg ? legText(x.leg) : ''}</td><td>${
            x.place ? `<b>${x.place.name}</b><br>${x.place.region} · visit: ${x.place.stay.toLowerCase()} · entrance: ${x.place.basic ? 'not checked' : feeText(x.place)}${
                x.place.car === '4x4' ? ' · 4x4 needed' : ''}<br>GPS ${(+x.place.lat).toFixed(4)}, ${(+x.place.lng).toFixed(4)}${x.place.approx ? ' (approximate)' : ''}${
                x.place.tips ? `<br><i>Tip: ${x.place.tips}</i>` : ''}`
              : `<b>${x.title}</b>${x.sub ? ' — ' + x.sub : ''}`}</td></tr>`).join('')}</table>` : ''}</section>`;
      }).join('')}
      <footer>Emergency: 112 (all services) · 103 ambulance · 102 police. Driving times are estimates without stops; check opening hours, road conditions and prices before you go.<br>
        Open this plan on the map: ${link}<br>Roads © OpenStreetMap contributors. Printed ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.</footer>`;
    document.body.classList.add('printing');
    const imgs = Array.from(sheet.querySelectorAll('img'));
    const ready = Promise.all(imgs.map((im) => (im.complete ? 0 : new Promise((res) => { im.onload = im.onerror = res; }))));
    Promise.race([ready, new Promise((res) => setTimeout(res, 3000))]).then(() => window.print());
  }
  window.addEventListener('afterprint', () => document.body.classList.remove('printing'));

  /* ================= events and seasons ================= */
  let evMonth = '';
  EVENTS.forEach((ev) => {
    ev.ids = ev.places.filter((id) => byId[id]).concat(ev.find ? PLACES.filter((p) => p.basic && ev.find.test(p.name)).map((p) => p.id) : []);
    ev.on = Array(12).fill(false).map((_, i) => ev.months.includes(i));
  });
  function renderEvents() {
    const now = new Date().getMonth();
    $('#ev-months').innerHTML = `<button data-m="" class="${evMonth === '' ? 'active' : ''}">Whole year</button>` +
      MON_FULL.map((n, i) => `<button data-m="${i}" class="${evMonth === i ? 'active' : ''}">${n.slice(0, 3)}${i === now ? ' · now' : ''}</button>`).join('');
    const list = EVENTS.filter((ev) => evMonth === '' || ev.on[evMonth]);
    $('#events-out').innerHTML = list.map((ev) => `<article class="card ev">
        <h3><span class="ev-icon">${ev.icon}</span> ${ev.name}${ev.on[now] && !ev.on.every(Boolean) ? ' <span class="kind now">on now</span>' : ''}</h3>
        <p class="ev-when">${ev.when}</p>${ev.on.every(Boolean) ? '' : monthStrip(ev.on)}
        <p>${ev.desc}</p>
        <div class="tip"><strong>Tip.</strong> ${ev.tip}</div>
        ${stopStrip(ev.ids, 8)}
        <p class="plan-meta"><b>Where:</b> ${placeLinks(ev.ids)}</p>
        <div class="btn-row"><button class="btn" data-map-event="${ev.id}">Show these places on the map</button></div>
      </article>`).join('') || '<p class="empty">Nothing special is listed for this month — but the cities and museums are open all year.</p>';
  }
  $('#view-events').addEventListener('click', (e) => {
    const d = e.target.dataset;
    const chip = e.target.closest('#ev-months button');
    if (chip) { evMonth = chip.dataset.m === '' ? '' : +chip.dataset.m; return renderEvents(); }
    if (d.mapEvent) { const ev = EVENTS.find((x) => x.id === d.mapEvent); return showOnMap({ ids: ev.ids, idsLabel: ev.name }); }
    if (d.place) selectPlace(d.place, { from: 'list' });
  });

  /* ================= menu and list pages ================= */
  $('#menu-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const open = $('#menu').classList.toggle('open');
    $('#menu-btn').setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', () => $('#menu').classList.remove('open'));

  function showOnMap(filter) {
    if (route) closeRoute();
    Object.assign(state, noFilter(), filter);
    syncInputs();
    showPane('list');
    showView('explore');
    const found = renderList();
    setTimeout(() => { map.invalidateSize(); fitTo(found); }, 30);
  }
  const thumb = (p) => (typeof PHOTOS !== 'undefined' && PHOTOS[p.id] && PHOTOS[p.id][0] ? PHOTOS[p.id][0].src : '');
  const placeLinks = (ids) => ids.map((id) => `<button class="stop-link" data-place="${id}">${byId[id].name}</button>`).join(', ');

  const cat = { q: '', region: '', interest: '', month: '', stars: 0, full: false, limit: 48 };
  function renderCatalogue() {
    const list = PLACES.filter((p) => p.stars >= cat.stars &&
      (!cat.region || p.region === cat.region) &&
      (!cat.interest || p.interests.includes(cat.interest)) &&
      (cat.month === '' || p.months[+cat.month]) && (!cat.full || !p.basic) &&
      (!cat.q || cat.q.toLowerCase().split(/\s+/).every((t) => [p.name, p.ru, p.region, p.tags, p.basic ? '' : p.desc].join(' ').toLowerCase().includes(t))))
      .sort((x, y) => y.stars - x.stars);
    $('#c-count').textContent = `${list.length} of ${PLACES.length} places, best first`;
    $('#c-more').hidden = list.length <= cat.limit;
    $('#c-more').textContent = `Show more · ${Math.max(0, list.length - cat.limit)} not shown`;
    $('#c-grid').innerHTML = list.slice(0, cat.limit).map((p) => `
      <article class="pcard" data-place="${p.id}">
        <div class="pimg${p.basic ? ' basic' : ''}" style="border-color:${COLORS[p.type]}">${thumb(p) ? `<img src="${thumb(p)}" alt="" loading="lazy">` : `<span>${p.icon}</span>`}${favBtn(p.id)}</div>
        <div class="pbody"><b>${p.icon} ${p.name}</b>${starStr(p.stars)}<span>${p.basic ? p.cat + ' · ' : ''}${p.region} · ${p.km} km from ${cityName(p.hub)}</span>
          <span class="best">Best: ${monthsText(p.months)}</span></div>
      </article>`).join('') || '<p class="empty">Nothing matches these filters.</p>';
  }

  function renderPages() {
    $('#c-region').innerHTML = '<option value="">All regions</option>' + REGIONS.map((r) => `<option>${r}</option>`).join('');
    $('#c-interest').innerHTML = '<option value="">All types of tourism</option>' + INTERESTS.map((i) => `<option value="${i.key}">${i.icon} ${i.label}</option>`).join('');
    $('#c-month').innerHTML = monthOptions('Any month');
    $('#c-stars').innerHTML = STAR_OPTS.map(([n, t]) => `<option value="${n}">${t}</option>`).join('');
    $('#c-stars').addEventListener('change', (e) => { cat.stars = +e.target.value; cat.limit = 48; renderCatalogue(); });
    $('#c-search').addEventListener('input', (e) => { cat.q = e.target.value.trim(); cat.limit = 48; renderCatalogue(); });
    [['#c-region', 'region'], ['#c-interest', 'interest'], ['#c-month', 'month']].forEach(([sel, key]) =>
      $(sel).addEventListener('change', (e) => { cat[key] = e.target.value; cat.limit = 48; renderCatalogue(); }));
    $('#c-full').addEventListener('change', (e) => { cat.full = e.target.checked; cat.limit = 48; renderCatalogue(); });
    $('#c-more').addEventListener('click', () => { cat.limit += 48; renderCatalogue(); });
    renderCatalogue();

    $('#types-out').innerHTML = INTERESTS.map((i) => {
      const list = PLACES.filter((p) => p.interests.includes(i.key));
      return `<article class="card"><h3>${i.icon} ${i.label} <span class="kind">${list.length} places</span></h3>
        <p class="plan-meta">${placeLinks(list.slice(0, 6).map((p) => p.id))}…</p>
        <div class="btn-row"><button class="btn" data-map-interest="${i.key}">Show on map</button>
          <button class="btn ghost" data-list-interest="${i.key}">See the list</button></div></article>`;
    }).join('');

    $('#parks-out').innerHTML = PARKS.map((pk, n) => {
      const months = Array(12).fill(false).map((_, i) => pk.places.some((id) => byId[id].months[i]));
      return `<article class="card"><span class="kind" style="margin:0">${pk.kind}</span>
        <h3 style="margin-top:6px">${pk.name}</h3><p>${pk.note}</p>
        <p class="plan-meta">${pk.region} · best ${monthsText(months)}</p>${monthStrip(months)}
        <p class="plan-meta" style="margin-top:8px"><b>Places inside:</b> ${placeLinks(pk.places)}</p>
        <p class="plan-meta" style="margin-top:8px"><b>Trips:</b> ${PLANS.filter((pl) => pl.kind !== 'custom' && pl.parks.includes(pk.name)).sort((x, y) => x.days - y.days).map((pl) =>
          `<button class="chip-link" data-plan="${pl.id}" title="${pl.title}">${pl.days} day${pl.days > 1 ? 's' : ''}</button>`).join(' ') || 'none yet'}</p>
        <div class="btn-row"><button class="btn" data-map-park="${n}">Show on map</button></div></article>`;
    }).join('');

    $('#regions-out').innerHTML = REGIONS.map((r) => {
      const places = PLACES.filter((p) => p.region === r);
      const trips = PLANS.filter((pl) => pl.kind === 'oblast' && pl.regions.includes(r)).sort((a, b) => a.days - b.days);
      return `<article class="card"><h3>${r} <span class="kind">${places.length} places</span></h3>
        <p class="plan-meta">${placeLinks(places.slice(0, 6).map((p) => p.id))}${places.length > 6 ? '…' : ''}</p>
        <p class="plan-meta" style="margin-top:8px"><b>Oblast trips:</b> ${trips.map((pl) =>
          `<button class="chip-link" data-plan="${pl.id}" title="${pl.title}">${pl.days} day${pl.days > 1 ? 's' : ''}</button>`).join(' ') || 'none yet'}</p>
        <div class="btn-row"><button class="btn" data-map-region="${r}">Places on map</button>
          <button class="btn ghost" data-trips-region="${r}">All trips</button>
          <button class="btn ghost" data-ops-region="${r}">Tour operators</button>
          <button class="btn ghost" data-stay-region="${r}">Hotels &amp; food</button></div></article>`;
    }).join('');

    ['#view-attractions', '#view-types', '#view-parks', '#view-regions'].forEach((sel) =>
      $(sel).addEventListener('click', (e) => {
        const card = e.target.closest('[data-place]');
        const d = e.target.dataset;
        if (d.mapInterest) return showOnMap({ interests: [d.mapInterest] });
        if (d.listInterest) { cat.interest = d.listInterest; $('#c-interest').value = cat.interest; renderCatalogue(); return showView('attractions'); }
        if (d.mapRegion) return showOnMap({ regions: [d.mapRegion] });
        if (d.mapPark) { const pk = PARKS[+d.mapPark]; return showOnMap({ ids: pk.places, idsLabel: pk.name }); }
        if (d.plan) return openPlan(d.plan);
        if (d.tripsRegion) {
          planState.region = d.tripsRegion; planState.kind = ''; planState.days = 0; planState.open = null;
          resetPlanChips();
          $('#plan-region').value = d.tripsRegion;
          $$('#kind-chips button').forEach((x) => x.classList.toggle('active', x.dataset.k === ''));
          $$('#day-chips button').forEach((x) => x.classList.toggle('active', x.dataset.d === '0'));
          renderPlans(); return showView('plans');
        }
        if (d.opsRegion) { $('#o-region').value = d.opsRegion; renderOperators(); return showView('operators'); }
        if (d.stayRegion) { $('#s-region').value = d.stayRegion; renderStay(); return showView('stay'); }
        if (card) selectPlace(card.dataset.place, { from: 'list' });
      }));
  }

  /* ================= start ================= */
  renderInterestUI();
  renderPages();
  renderList();
  renderPlans();
  renderOperators();
  renderStay();
  renderEvents();
  updateFavUI();
  calcBudget();

  const hash = location.hash.slice(1) === 'guides' ? 'operators' : location.hash.slice(1);
  if (hash.startsWith('place/')) selectPlace(hash.slice(6));
  else if (hash.startsWith('trip=')) openSharedTrip(hash);
  else if (hash.startsWith('plan/') && PLANS.some((pl) => pl.id === hash.slice(5))) openPlan(hash.slice(5));
  else if (['events', 'plans', 'budget', 'operators', 'stay', 'mytrip', 'info', 'attractions', 'types', 'parks', 'regions'].includes(hash)) showView(hash);

  window.__app = { selectPlace, showRoute, costPlan, openCity, goStep, buildRoute, loadPhotos, map, toggleFav, buildMyTrip, packTrip, state, clusterLayer, printPlan, tripUrl, openSharedTrip };
})();

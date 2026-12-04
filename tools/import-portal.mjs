/* Builds js/places-portal.js from the public place list of the national tourism
   portal Kazakhstan.travel. Only facts are taken: name, coordinates, category,
   region and season. Descriptions and photos stay on the portal — each imported
   place links to its page there.

       node tools/import-portal.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = ['data.js', 'data-more.js', 'data-3.js', 'data-4.js'].map((f) => fs.readFileSync(path.join(root, 'js', f), 'utf8')).join('\n');
const { PLACES, HUBS } = new Function(src + '\nreturn { PLACES, HUBS };')();

const REGION = {
  'almaty-city': 'Almaty city', 'almaty-reg': 'Almaty Region', zhetysu: 'Zhetisu Region', zhambyl: 'Zhambyl Region',
  turkestan: 'Turkistan Region', shymkent: 'Shymkent city', kyzylorda: 'Kyzylorda Region', mangystau: 'Mangystau Region',
  atyrau: 'Atyrau Region', wko: 'West Kazakhstan Region', aktobe: 'Aktobe Region', kostanay: 'Kostanay Region',
  sko: 'North Kazakhstan Region', akmola: 'Akmola Region', astana: 'Astana city', karaganda: 'Karaganda Region',
  ulytau: 'Ulytau Region', pavlodar: 'Pavlodar Region', abay: 'Abai Region', vko: 'East Kazakhstan Region'
};
const DRY = ['Mangystau Region', 'Atyrau Region', 'Kyzylorda Region', 'Turkistan Region', 'Shymkent city', 'Zhambyl Region'];

/* portal category -> [English label, type, search tags] ; type '?' is decided from the name */
const CAT = {
  'Природный объект': ['Natural site', 'nature', 'nature'],
  'Природный памятник': ['Natural monument', 'nature', 'nature'],
  'Место отдыха': ['Recreation area', 'nature', 'resort recreation area'],
  'Зона отдыха': ['Recreation area', 'nature', 'resort recreation area'],
  'Пляж': ['Beach', 'nature', 'beach resort'],
  'Санаторий': ['Sanatorium', 'nature', 'sanatorium resort springs'],
  'Горнолыжный курорт': ['Ski resort', 'nature', 'ski resort mountain'],
  'Национальный парк': ['National park', 'nature', 'national park'],
  'Природный парк': ['Nature park', 'nature', 'national park'],
  'Заповедник': ['Nature reserve', 'nature', 'reserve wildlife'],
  'Природный заповедник': ['Nature reserve', 'nature', 'reserve wildlife'],
  'Природный заказник': ['Wildlife sanctuary', 'nature', 'reserve wildlife'],
  'Озеро': ['Lake', 'nature', 'lake'],
  'Пещера': ['Cave', 'nature', 'cave'],
  'Скала': ['Rock formation', 'nature', 'rock mountain'],
  'Родник': ['Spring', 'nature', 'springs'],
  'Роща': ['Grove', 'nature', 'forest'],
  'Каньон': ['Canyon', 'nature', 'canyon'],
  'Горы': ['Mountains', 'nature', 'mountain'],
  'Смотровая площадка': ['Viewpoint', 'nature', 'viewpoint'],
  'Дендропарк': ['Arboretum', 'nature', 'forest park'],
  'Ферма': ['Farm', 'nature', 'farm recreation area'],
  'Исторический памятник': ['Historical monument', 'history', 'ancient monument'],
  'Исторический комплекс': ['Historical complex', 'history', 'ancient monument'],
  'Исторический объект': ['Historical site', 'history', 'ancient monument'],
  'Археологический памятник': ['Archaeological site', 'history', 'ancient ruins'],
  'Археологический объект': ['Archaeological site', 'history', 'ancient ruins'],
  'Мавзолей': ['Mausoleum', 'history', 'mausoleum sacred'],
  'Мазар': ['Shrine', 'history', 'mausoleum sacred pilgrim'],
  'Религиозный объект': ['Religious site', 'history', 'sacred'],
  'Религиозное сооружение': ['Religious building', 'history', 'sacred'],
  'Мечеть': ['Mosque', 'history', 'mosque sacred'],
  'Собор': ['Cathedral', 'history', 'cathedral sacred'],
  'Памятник': ['Monument', 'history', 'monument'],
  'Мемориал': ['Memorial', 'history', 'monument memorial'],
  'Этнографический комплекс': ['Ethnographic complex', 'history', 'museum ethno'],
  'Дом-музей': ['House museum', 'city', 'museum'],
  'Музей': ['Museum', 'city', 'museum'],
  'Галерея': ['Gallery', 'city', 'museum art'],
  'Культурный объект': ['Cultural site', 'city', 'city culture'],
  'Культурный центр': ['Cultural centre', 'city', 'city culture'],
  'Театр': ['Theatre', 'city', 'city theatre'],
  'Филармония': ['Concert hall', 'city', 'city theatre'],
  'Цирк': ['Circus', 'city', 'city family'],
  'Дворец': ['Palace', 'city', 'city architecture'],
  'Парк': ['Park', 'city', 'city park'],
  'Площадь': ['Square', 'city', 'city architecture'],
  'Аллея': ['Promenade', 'city', 'city park'],
  'Пешеходная зона': ['Pedestrian street', 'city', 'city'],
  'Мост': ['Bridge', 'city', 'city architecture'],
  'Башня': ['Tower', 'city', 'city architecture'],
  'Триумфальная арка': ['Triumphal arch', 'city', 'city architecture'],
  'Рынок': ['Market', 'city', 'bazaar city'],
  'ТРЦ': ['Shopping centre', 'city', 'city'],
  'Парк развлечений': ['Amusement park', 'city', 'city family'],
  'Аквариум': ['Aquarium', 'city', 'city family'],
  'Зоопарк': ['Zoo', 'city', 'city family'],
  'Спортивный комплекс': ['Sports complex', 'city', 'city'],
  'Спортивный объект': ['Sports venue', 'city', 'city'],
  'Туристический объект': ['Tourist site', '?', ''],
  'Другое': ['Sight', '?', '']
};
const NATURE_RE = /lake|mount|gorge|river|canyon|waterfall|cave|spring|forest|sea\b|peak|valley|island|sand|dune|rock|pass\b|plateau|bay\b|hill|grove|reserve|steppe|tract|cape|glacier|beach|resort/i;
const HISTORY_RE = /mausoleum|mosque|settlement|ancient|necropolis|mound|kurgan|petroglyph|fortress|monument|memorial|church|cathedral|grave|tomb|ruins|stele|shrine|caravan/i;

const LOOKALIKE = { 'А': 'A', 'В': 'B', 'Е': 'E', 'К': 'K', 'М': 'M', 'Н': 'H', 'О': 'O', 'Р': 'P', 'С': 'C', 'Т': 'T', 'Х': 'X', 'а': 'a', 'е': 'e', 'к': 'k', 'о': 'o', 'р': 'p', 'с': 'c', 'х': 'x', 'у': 'y' };
function cleanName(n) {
  n = (n || '').replace(/\s+/g, ' ').replace(/[«»“”]/g, '"').trim();
  const cyr = (n.match(/[а-яё]/gi) || []).length, lat = (n.match(/[a-z]/gi) || []).length;
  if (cyr && cyr <= 3 && lat > cyr * 3) n = n.replace(/[а-яё]/gi, (ch) => LOOKALIKE[ch] || ch);
  return /[а-яё]/i.test(n) || n.length < 3 ? null : n;
}

const RU_MON = ['янв', 'фев', 'мар', 'апр', 'ма[йя]', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const EN_MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function season(text) {
  if (!text) return null;
  const t = text.toLowerCase();
  const found = [];
  RU_MON.forEach((re, i) => { const m = t.match(new RegExp(re)); if (m) found.push([m.index, i]); });
  EN_MON.forEach((n, i) => { const k = t.indexOf(n.toLowerCase()); if (k >= 0) found.push([k, i]); });
  found.sort((a, b) => a[0] - b[0]);
  const idx = [...new Set(found.map((f) => f[1]))];
  if (idx.length >= 2) return EN_MON[idx[0]] + '–' + EN_MON[idx[idx.length - 1]];
  if (idx.length === 1) return EN_MON[idx[0]];
  if (/year|круглогод|круглый год|жыл бойы|всесез|круглосуточ|тәулік/.test(t)) return 'All year';
  if (/лет|жаз|summer/.test(t)) return 'June–August';
  if (/зим|қыс|winter/.test(t)) return 'December–February';
  return null;
}

const rad = Math.PI / 180;
function hav(a, b) {
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(x));
}
const GENERIC = new Set(('lake mountain mountains mausoleum museum national park state natural nature reserve gorge canyon complex historical history ' +
  'city ancient settlement river cave waterfall memorial mosque monument regional kazakhstan local lore named after house village centre center ' +
  'cultural tract rock valley area zone recreation site central hill ruin town first great khan aulie republic kazakh academic drama theatre theater ' +
  'almaty aktau astana shymkent karaganda atyrau aktobe kokshetau kyzylorda taldykorgan semey taraz oskemen ridder irtysh petropavl uralsk turkistan ' +
  'pavlodar kostanay balkhash zhezkazgan akmola zhetysu altai alatau burabay').split(' '));
const tokens = (n) => n.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).map((w) => w.replace(/s$/, '')).filter((w) => w.length >= 4 && !GENERIC.has(w));

const r = await fetch('https://kazakhstan.travel/api/routes/places?locale=en', { headers: { 'User-Agent': 'Mozilla/5.0 (static travel map build script)' } });
if (!r.ok) throw new Error('portal answered ' + r.status);
const raw = await r.json();

/* Region borders from the portal, used to throw out places whose position is outside Kazakhstan. */
const geo = await (await fetch('https://kazakhstan.travel/data/kz-region-geometries.json', { headers: { 'User-Agent': 'Mozilla/5.0 (static travel map build script)' } })).json();
const rings = [];
for (const g of Object.values(geo)) (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach((poly) => rings.push(poly[0]));
const inRing = (x, y, ring) => {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
/* Inside a region, or within about 3 km of a border (shores and islands). */
const insideKz = (lat, lng) => rings.some((r) => inRing(lng, lat, r)) ||
  rings.some((r) => r.some(([x, y]) => Math.abs(y - lat) < 0.03 && Math.abs(x - lng) < 0.04));
PLACES.forEach((p) => { if (!insideKz(p.lat, p.lng)) console.log('own place outside Kazakhstan:', p.id, p.lat, p.lng); });

const coordCount = {};
raw.forEach((p) => { const k = p.lat + ',' + p.lon; coordCount[k] = (coordCount[k] || 0) + 1; });
const decimals = (x) => (String(x).split('.')[1] || '').length;

const kept = [];
const skipped = { name: 0, coords: 0, abroad: 0, region: 0, duplicate: 0, category: 0 };
const mine = PLACES.map((p) => ({ lat: p.lat, lng: p.lng, type: p.type, tok: tokens(p.name) }));
for (const p of raw) {
  const name = cleanName(p.name);
  if (!name) { skipped.name++; continue; }
  const lat = +p.lat, lng = +p.lon;
  const placeholder = coordCount[p.lat + ',' + p.lon] > 1 && decimals(p.lat) <= 2 && decimals(p.lon) <= 2;
  if (!lat || !lng || lat < 40.5 || lat > 55.5 || lng < 46.4 || lng > 87.4 || placeholder) { skipped.coords++; continue; }
  if (!insideKz(lat, lng)) { skipped.abroad++; console.log('outside Kazakhstan, skipped:', name, lat, lng); continue; }
  const region = REGION[p.regionCode];
  if (!region) { skipped.region++; continue; }
  const cat = CAT[(p.category || '').trim()];
  if (!cat) { skipped.category++; continue; }

  const here = { lat, lng };
  let hub = null, best = 1e9;
  for (const [key, h] of Object.entries(HUBS)) { const d = hav(here, h); if (d < best) { best = d; hub = key; } }

  let [label, type, tags] = cat;
  if (type === '?') type = NATURE_RE.test(name) ? 'nature' : HISTORY_RE.test(name) ? 'history' : best < 12 ? 'city' : 'nature';

  const tok = tokens(name);
  const dup = (o) => { const d = hav(here, o); return d < 0.12 || (d < 25 && tok.some((w) => o.tok.includes(w))) || (d < 90 && tok.filter((w) => o.tok.includes(w)).length >= 2); };
  if (mine.some(dup) || kept.some((k) => hav(here, { lat: k.la, lng: k.lo }) < 2 && tokens(k.n).sort().join() === tok.slice().sort().join())) { skipped.duplicate++; continue; }

  const s = season(p.seasonality);
  const o = { i: p.id, n: name, c: label, t: type, la: +lat.toFixed(5), lo: +lng.toFixed(5), rg: region, h: hub, k: Math.max(1, Math.round(best * 1.3)) };
  const ru = p.nameI18n && p.nameI18n.ru ? p.nameI18n.ru.replace(/\s+/g, ' ').trim() : '';
  if (ru) o.r = ru;
  if (tags) o.g = tags;
  if (s) o.s = s;
  else if (type === 'nature') o.s = (DRY.includes(region) ? 'April–June, September–October' : 'May–September') + ' (typical for this region)';
  kept.push(o);
}

kept.sort((a, b) => a.rg.localeCompare(b.rg) || a.n.localeCompare(b.n));
fs.writeFileSync(path.join(root, 'js', 'places-portal.js'),
  '/* Generated by tools/import-portal.mjs from the public place list of Kazakhstan.travel.\n' +
  '   Facts only (name, position, category, region, season). i = id of the page on the portal. */\n' +
  'const PORTAL_PLACES = [\n' + kept.map((o) => JSON.stringify(o)).join(',\n') + '\n];\n');
console.log(`${raw.length} on the portal -> ${kept.length} imported`, skipped);
const byType = {}; kept.forEach((o) => (byType[o.t] = (byType[o.t] || 0) + 1));
console.log(byType);

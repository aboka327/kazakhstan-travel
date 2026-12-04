/* Part 5: places imported from Kazakhstan.travel (see tools/import-portal.mjs),
   10-day and 2-week trips, more routes across the country, and card details
   for tour operators and hotels. */

/* ---------- imported places: short entries that link to the portal page ---------- */
(function () {
  const STAY = {
    'National park': '1 day', 'Nature park': '1 day', 'Nature reserve': '1 day', 'Wildlife sanctuary': 'Half day',
    'Recreation area': 'Half day', 'Beach': 'Half day', 'Sanatorium': 'Half day', 'Ski resort': 'Half day',
    'Natural site': '2–3 hours', 'Natural monument': '1–2 hours', 'Lake': '2–3 hours', 'Canyon': '2–3 hours', 'Mountains': 'Half day',
    'Museum': '1–2 hours', 'Monument': '30 min', 'Memorial': '30 min', 'Square': '30 min', 'Bridge': '30 min', 'Viewpoint': '1 hour'
  };
  const t = (mins) => { const h = Math.floor(mins / 60), m = Math.round((mins % 60) / 10) * 10; return h ? (m ? `${h} h ${m} min` : `${h} h`) : `${Math.max(10, m)} min`; };
  if (typeof PORTAL_PLACES === 'undefined') return;
  PORTAL_PLACES.forEach((o) => {
    const city = HUBS[o.h].name.replace(/\s*\(.*\)/, '');
    const near = o.k <= 12;
    const mins = (o.k / (o.k < 25 ? 30 : 70)) * 60;
    const a = /^[aeiou]/i.test(o.c) ? 'An' : 'A';
    PLACES.push({
      id: 'kt' + o.i, name: o.n, ru: o.r || '', type: o.t, region: o.rg, lat: o.la, lng: o.lo, hub: o.h, km: o.k,
      time: near ? 'in or next to the city' : `≈ ${t(mins)} by car (estimate)`,
      car: 'any', fee: 0, stay: STAY[o.c] || '1 hour', season: o.s || 'All year', tips: '',
      tags: (o.g || '') + ' ' + o.c.toLowerCase(), cat: o.c, basic: true, portal: o.i,
      desc: `${a} ${o.c.toLowerCase()} in ${o.rg}, listed on the national tourism portal Kazakhstan.travel. ` +
        'This is a short entry: open the portal page for the description, opening hours and contacts.',
      how: near ? `In or close to ${city} — take a taxi (Yandex Go) or walk.`
        : `About ${o.k} km from ${city}. The distance and time are estimated from the map position, not measured on the road — open the driving directions for the real route and ask locally about the last kilometres.`
    });
  });
})();

/* ---------- more trips ---------- */
PLANS.push(
  {
    id: 'nature-7', kind: 'country', days: 7, title: 'Canyons, mountain lakes and the Caspian desert', start: 'almaty', car: '4x4', flights: 1,
    regions: ['Almaty city', 'Almaty Region', 'Mangystau Region'],
    summary: 'The two most photogenic corners of the country in one week: the Tian Shan around Almaty and the chalk deserts of Mangystau. Ends in Aktau.',
    plan: [
      { t: 'Almaty', stops: ['medeu', 'koktobe'], km: 45, back: true, d: 'Gondola from Medeu to Shymbulak in the morning, Kok-Tobe hill at sunset.' },
      { t: 'Almaty – Charyn – Saty', stops: ['charyn', 'blackcanyon', 'saty'], km: 300, d: 'Walk the Valley of Castles in Charyn, stop at the Black Canyon viewpoint, sleep in a Saty guesthouse.' },
      { t: 'Kaindy – Kolsai – Almaty', stops: ['kaindy', 'kolsai'], km: 330, back: true, d: 'Sunken forest of Lake Kaindy by 4x4, then the first Kolsai lake. Long drive back to Almaty.' },
      { t: 'Fly to Aktau', stops: ['aktaucity'], km: 15, back: true, move: { to: 'aktau', by: 'flight', time: '3 h', note: 'direct flights most days' },
        d: 'Morning flight across the country. Afternoon on the Caspian seafront; meet your Mangystau driver and buy water and food for the desert.' },
      { t: 'Torysh – Sherkala – Airakty', stops: ['torysh', 'sherkala', 'airakty'], km: 250, d: 'Valley of stone balls, the yurt-shaped Sherkala mountain and the Airakty "castles". Camp or guesthouse in Shetpe.' },
      { t: 'Kyzylkup – Bozzhyra', stops: ['kyzylkup', 'bozzhyra'], km: 260, d: 'Striped "Tiramisu" hills, then the Bozzhyra fangs for sunset. Camp on the rim.' },
      { t: 'Bozzhyra – Karagiye – Aktau', stops: ['karagiye'], km: 330, back: true, d: 'Sunrise at Bozzhyra, drive back past the Karagiye depression (132 m below sea level). Evening in Aktau.' }
    ]
  },
  {
    id: 'grand-10', kind: 'country', days: 10, title: 'Grand tour: mountains, Silk Road, desert and capital', start: 'almaty', car: '4x4', flights: 3,
    regions: ['Almaty city', 'Almaty Region', 'Shymkent city', 'Turkistan Region', 'Mangystau Region', 'Astana city'],
    summary: 'Four very different sides of Kazakhstan joined by three domestic flights. Fast-paced; ends in Astana.',
    plan: [
      { t: 'Almaty', stops: ['panfilov', 'republicsq', 'koktobe'], km: 30, back: true, d: 'Panfilov Park and the wooden cathedral, Green Bazaar, the Central State Museum and Kok-Tobe.' },
      { t: 'Almaty – Charyn – Saty', stops: ['charyn', 'saty'], km: 290, d: 'Charyn Canyon walk, overnight in Saty village.' },
      { t: 'Kaindy – Kolsai – Almaty', stops: ['kaindy', 'kolsai'], km: 330, back: true, d: 'Lake Kaindy and Kolsai, return to Almaty.' },
      { t: 'Fly to Shymkent – Otrar – Turkistan', stops: ['otrar', 'yasawi', 'karavansaray'], km: 230, move: { to: 'shymkent', by: 'flight', time: '1 h 30 min' },
        d: 'Morning flight. Drive to the ruins of Otrar and the Arystan Bab mausoleum, then the Yasawi Mausoleum. Evening at the Karavan-Saray; sleep in Turkistan.' },
      { t: 'Sauran – Shymkent – fly to Aktau', stops: ['sauran', 'shymqala'], km: 260,
        move: { to: 'aktau', by: 'flight', time: '2 h 30 min', end: true, note: 'not every day — otherwise connect through Almaty or Astana' },
        d: 'Mud-brick walls of Sauran at sunrise, drive back to Shymkent, walk the citadel, then an evening flight to the Caspian.' },
      { t: 'Torysh – Sherkala – Airakty', stops: ['torysh', 'sherkala', 'airakty'], km: 250, d: 'First desert day with a 4x4 and driver. Camp or guesthouse in Shetpe.' },
      { t: 'Kyzylkup – Bozzhyra', stops: ['kyzylkup', 'bozzhyra'], km: 260, d: 'Tiramisu hills and sunset over Bozzhyra. Camp on the rim.' },
      { t: 'Bozzhyra – Karagiye – Aktau', stops: ['karagiye', 'aktaucity'], km: 330, back: true, d: 'Return to Aktau, seafront walk and a proper shower.' },
      { t: 'Fly to Astana', stops: ['baiterek', 'natmuseum'], km: 30, back: true, move: { to: 'astana', by: 'flight', time: '2 h 45 min' },
        d: 'Flight to the capital. Baiterek tower, Nurzhol boulevard and the National Museum.' },
      { t: 'Astana', stops: ['alzhir', 'expo', 'grandmosque'], km: 110, back: true, d: 'ALZHIR memorial museum in the morning, the EXPO sphere and the Grand Mosque in the afternoon. Fly home from Astana.' }
    ]
  },
  {
    id: 'grand-14', kind: 'country', days: 14, title: 'Two weeks: south, west, north and east', start: 'almaty', car: '4x4', flights: 4,
    regions: ['Almaty city', 'Almaty Region', 'Shymkent city', 'Turkistan Region', 'Mangystau Region', 'Astana city', 'Akmola Region', 'East Kazakhstan Region'],
    summary: 'The fullest picture of the country you can get in two weeks: Tian Shan, Silk Road, Mangystau, Astana, Burabay and the edge of the Altai.',
    plan: [
      { t: 'Almaty', stops: ['panfilov', 'republicsq', 'koktobe'], km: 30, back: true, d: 'Old centre, museum and Kok-Tobe.' },
      { t: 'Mountains above Almaty', stops: ['medeu', 'bao'], km: 90, back: true, d: 'Shymbulak gondola, then Big Almaty Lake if the road is open (check the day before).' },
      { t: 'Almaty – Charyn – Saty', stops: ['charyn', 'saty'], km: 290, d: 'Charyn Canyon, overnight in Saty.' },
      { t: 'Kaindy – Kolsai – Almaty', stops: ['kaindy', 'kolsai'], km: 330, back: true, d: 'The two lakes, then back to Almaty.' },
      { t: 'Fly to Shymkent – Otrar – Turkistan', stops: ['otrar', 'yasawi', 'karavansaray'], km: 230, move: { to: 'shymkent', by: 'flight', time: '1 h 30 min' },
        d: 'Otrar, Arystan Bab and the Yasawi Mausoleum. Sleep in Turkistan.' },
      { t: 'Sauran – Shymkent – fly to Aktau', stops: ['sauran', 'shymqala'], km: 260,
        move: { to: 'aktau', by: 'flight', time: '2 h 30 min', end: true, note: 'not every day — otherwise connect through Almaty or Astana' },
        d: 'Sauran fortress, Shymkent citadel, evening flight west.' },
      { t: 'Torysh – Sherkala – Airakty', stops: ['torysh', 'sherkala', 'airakty'], km: 250, d: 'Stone balls, Sherkala and the Valley of Castles.' },
      { t: 'Kyzylkup – Bozzhyra', stops: ['kyzylkup', 'bozzhyra'], km: 260, d: 'Tiramisu hills and Bozzhyra at sunset. Camp.' },
      { t: 'Bozzhyra – Karagiye – Aktau', stops: ['karagiye', 'aktaucity'], km: 330, back: true, d: 'Back to the sea.' },
      { t: 'Fly to Astana', stops: ['baiterek', 'natmuseum'], km: 30, back: true, move: { to: 'astana', by: 'flight', time: '2 h 45 min' }, d: 'Left Bank architecture and the National Museum.' },
      { t: 'Astana – Burabay', stops: ['shchuchye', 'burabay', 'zhumbaktas'], km: 260, d: 'Motorway north to the pine forest and granite lakes of Burabay. Boat to the Zhumbaktas rock. Sleep by the lake.' },
      { t: 'Burabay – Astana – fly to Oskemen', stops: ['bolektau', 'abylaiclearing'], km: 260,
        move: { to: 'oskemen', by: 'flight', time: '1 h 30 min', end: true, from: 'astana' },
        d: 'Morning climb to the Bolektau viewpoint, Abylai Khan\'s clearing, drive back to Astana for the evening flight east.' },
      { t: 'Ak-Baur and the Sibiny lakes', stops: ['akbaur', 'sibiny'], km: 200, back: true, d: 'Bronze-age rock paintings at Ak-Baur, then five granite lakes for a swim and a short hike.' },
      { t: 'Oskemen', stops: ['oskemencity'], km: 15, back: true, d: 'Ethno-village on the left bank and the Irtysh embankment. Fly out via Almaty or Astana.' }
    ]
  },
  {
    id: 'silk-10', kind: 'country', days: 10, title: 'Silk Road by train: Almaty to the Aral Sea', start: 'almaty', car: '4x4', flights: 0,
    regions: ['Almaty city', 'Zhambyl Region', 'Shymkent city', 'Turkistan Region', 'Kyzylorda Region'],
    summary: 'West along the old caravan line by rail, with a local driver in each city. A 4x4 is only needed for the Aral Sea days.',
    plan: [
      { t: 'Almaty, night train to Taraz', stops: ['panfilov', 'republicsq', 'arasan'], km: 20,
        move: { to: 'taraz', by: 'train', time: '8–9 h overnight', end: true, note: 'book a 2- or 4-berth compartment at bilet.railways.kz' },
        d: 'A day in Almaty, an hour in the Arasan baths, then the evening train west.' },
      { t: 'Taraz', stops: ['tarazold', 'aishabibi', 'akyrtas'], km: 110, back: true, d: 'Karakhan mausoleum and Tekturmas in the city, the terracotta Aisha Bibi mausoleum, and the unfinished stone palace of Akyrtas.' },
      { t: 'Train to Shymkent', stops: ['shymqala', 'sairam'], km: 35, back: true, move: { to: 'shymkent', by: 'train', time: '3 h' }, d: 'Morning train. Shymkent citadel, then the minarets and mausoleums of old Sayram.' },
      { t: 'Aksu-Zhabagly', stops: ['zhabagly', 'aksuzhabagly'], km: 200, back: true, d: 'Day trip to the oldest nature reserve in Central Asia: tulip meadows in April–May, Aksu canyon viewpoint all summer.' },
      { t: 'Shymkent – Otrar – Turkistan', stops: ['otrar', 'yasawi', 'karavansaray'], km: 190, move: { to: 'turkistan', by: 'car', time: '5 min', end: true, note: 'to your hotel' },
        d: 'By car through Otrar and Arystan Bab to Turkistan. The Yasawi Mausoleum in the afternoon light, evening at the Karavan-Saray.' },
      { t: 'Sauran and Ukasha-Ata', stops: ['sauran', 'ukasha'], km: 200, back: true, d: 'The best-preserved mud-brick city walls in the country, then the pilgrim well of Ukasha-Ata in the Karatau foothills.' },
      { t: 'Train to Kyzylorda', stops: ['kyzylordacity'], km: 10, back: true, move: { to: 'kyzylorda', by: 'train', time: '4 h' }, d: 'Along the Syr Darya to the former capital. Riverside walk and the regional museum.' },
      { t: 'Korkyt Ata – Lake Kambash – Aralsk', stops: ['korkyt', 'kambash'], km: 450, d: 'Long road day: the Korkyt Ata memorial that sings in the wind, a swim in Lake Kambash, night in Aralsk.' },
      { t: 'Aral Sea', stops: ['aral', 'zhankent'], km: 200, d: 'By 4x4 to the retreating shore and the stranded fishing boats; on the way back the ruins of Zhankent. Second night in Aralsk.' },
      { t: 'Aralsk – Kyzylorda', stops: [], km: 450, back: true, d: 'Drive back to Kyzylorda for a flight, or take the night train straight from Aralsk towards Almaty or Aktobe.' }
    ]
  },
  {
    id: 'north-10', kind: 'country', days: 10, title: 'Northern forests, lakes and steppe', start: 'astana', car: 'any', flights: 0,
    regions: ['Astana city', 'Akmola Region', 'North Kazakhstan Region', 'Pavlodar Region'],
    summary: 'A summer loop through the green north: Astana, flamingo lakes, Burabay, Kokshetau, Petropavl and the granite lakes of Bayanaul.',
    plan: [
      { t: 'Astana', stops: ['baiterek', 'natmuseum', 'pyramid'], km: 30, back: true, d: 'Baiterek, the National Museum and the Palace of Peace.' },
      { t: 'ALZHIR and Korgalzhyn', stops: ['alzhir', 'korgalzhyn'], km: 280, back: true, d: 'Memorial museum at Akmol, then the Korgalzhyn lakes for flamingos (May–September).' },
      { t: 'Astana – Burabay', stops: ['shchuchye', 'bolektau', 'zhumbaktas'], km: 260, d: 'Lake Shchuchye, the Bolektau viewpoint and a boat to the Zhumbaktas rock. Sleep in Burabay.' },
      { t: 'Burabay – Kokshetau', stops: ['burabay', 'abylaiclearing'], km: 110, move: { to: 'kokshetau', by: 'car', time: '1 h 15 min', end: true },
        d: 'Forest walk around Lake Borovoe and Abylai Khan\'s clearing, then a short drive to Kokshetau.' },
      { t: 'Zerenda and Imantau', stops: ['zerenda', 'imantau'], km: 250, back: true, d: 'Two of the "Kazakh Switzerland" lakes: pine shores at Zerenda, an island and hills at Imantau.' },
      { t: 'Syrymbet – Petropavl', stops: ['syrymbet'], km: 260, move: { to: 'petropavl', by: 'car', time: '2 h 30 min', end: true },
        d: 'The restored estate where the explorer Shokan Ualikhanov grew up, then north to Petropavl.' },
      { t: 'Petropavl, night train to Astana', stops: ['petropavl'], km: 10, move: { to: 'astana', by: 'train', time: '8–9 h overnight', end: true, note: 'or 6 h by car' },
        d: 'Merchant-era streets and the residence of Abylai Khan. Evening train back to the capital.' },
      { t: 'Astana – Ereymentau – Ekibastuz – Bayanaul', stops: ['buiratau', 'bogatyr', 'jasybay'], km: 480,
        d: 'East across the steppe: Buiratau National Park near Ereymentau, the giant Bogatyr coal pit, and on to Lake Jasybay for the night.' },
      { t: 'Bayanaul', stops: ['konyraulie', 'kempirtas', 'bayanaul'], km: 60, d: 'Konyr-Aulie cave, the Baba Yaga rock and a swim. Second night at the lake.' },
      { t: 'Bayanaul – Pavlodar', stops: ['pavlodar'], km: 230, move: { to: 'pavlodar', by: 'car', time: '3 h', end: true }, d: 'Drive to Pavlodar, walk the Irtysh embankment, and fly or take the train out.' }
    ]
  },
  {
    id: 'west-10', kind: 'country', days: 10, title: 'The far west: Caspian, chalk deserts and the Ural river', start: 'aktau', car: '4x4', flights: 1,
    regions: ['Mangystau Region', 'Atyrau Region', 'West Kazakhstan Region'],
    summary: 'Five days of Mangystau desert, then north along the Caspian to Atyrau and old Uralsk, where Europe meets Asia.',
    plan: [
      { t: 'Aktau', stops: ['aktaucity', 'karagiye'], km: 110, back: true, d: 'Seafront walk and a short drive to the Karagiye depression.' },
      { t: 'Tupkaragan peninsula', stops: ['saura', 'bluebay', 'fortshevchenko'], km: 300, back: true, d: 'Saura canyon and its turtle lake, a swim in Blue Bay, the Shevchenko museum in the fort town.' },
      { t: 'Shakpak-Ata – Torysh – Sherkala – Airakty', stops: ['shakpakata', 'torysh', 'sherkala', 'airakty'], km: 280, d: 'Cave mosque above the sea, stone balls, Sherkala and Airakty. Camp or guesthouse in Shetpe.' },
      { t: 'Kyzylkup – Bozzhyra', stops: ['kyzylkup', 'bozzhyra'], km: 260, d: 'Tiramisu hills and Bozzhyra. Camp on the rim.' },
      { t: 'Beket-Ata – Aktau', stops: ['beketata'], km: 430, back: true, d: 'Pilgrim road to the underground mosque of Beket-Ata, then the long drive back to Aktau.' },
      { t: 'Fly to Atyrau', stops: ['atyraucity', 'saraishyk'], km: 110, back: true, move: { to: 'atyrau', by: 'flight', time: '1 h', note: 'or the overnight train' },
        d: 'Walk the bridge from Asia to Europe, then drive to the Golden Horde city of Saraishyk on the Ural.' },
      { t: 'Ural delta', stops: ['akzhaiyk'], km: 90, back: true, d: 'Boat trip in the Akzhaiyk reserve where the Ural meets the Caspian: pelicans, herons and, with luck, flamingos.' },
      { t: 'Atyrau – Lake Inder – Oral', stops: ['inder'], km: 520, move: { to: 'oral', by: 'car', time: '7 h', end: true, note: 'with the Inder detour' },
        d: 'North along the Ural river with a detour to the pink-white salt of Lake Inder. Evening arrival in Oral (Uralsk).' },
      { t: 'Old Uralsk', stops: ['oral'], km: 10, back: true, d: 'Merchant mansions, the Pugachev museum and the oldest cathedral in the country.' },
      { t: 'Lake Shalkar', stops: ['shalkarwko'], km: 150, back: true, d: 'Salt-water steppe lake with sandy beaches — a quiet last day before flying out of Oral.' }
    ]
  },
  {
    id: 'almaty-10', kind: 'oblast', days: 10, title: 'Ten days around Almaty and Zhetisu', start: 'almaty', car: '4x4', flights: 0,
    regions: ['Almaty city', 'Almaty Region', 'Zhetisu Region'],
    summary: 'Everything worth seeing within a day or two of Almaty, without a single flight: city, glaciers, petroglyphs, canyons, lakes and the Singing Dune.',
    plan: [
      { t: 'Almaty', stops: ['panfilov', 'republicsq', 'koktobe'], km: 30, back: true, d: 'Old centre, Green Bazaar, museum and Kok-Tobe.' },
      { t: 'Medeu and the Tuyuksu glacier', stops: ['medeu', 'tuyuksu'], km: 60, back: true, d: 'Gondola to Shymbulak and a walk up the valley towards the glacier.' },
      { t: 'Alma-Arasan and Big Almaty Lake', stops: ['almaarasan', 'bao'], km: 70, back: true, d: 'Forest gorge with warm springs, then the turquoise lake (check that the road is open).' },
      { t: 'Issyk and Turgen', stops: ['issyk', 'turgen'], km: 200, back: true, d: 'Lake Issyk and the Golden Man burial mounds, then the Turgen waterfalls.' },
      { t: 'Tamgaly petroglyphs', stops: ['tamgaly'], km: 340, back: true, d: 'UNESCO-listed Bronze Age rock art in the steppe north-west of the city.' },
      { t: 'Almaty – Charyn – Saty', stops: ['charyn', 'blackcanyon', 'saty'], km: 300, d: 'Charyn Canyon, the Black Canyon, overnight in Saty.' },
      { t: 'Kaindy and Kolsai', stops: ['kaindy', 'kolsai'], km: 80, d: 'A full day for the two lakes; hike to the second Kolsai lake if you have the legs. Second night in Saty.' },
      { t: 'Saty – Ash Grove – Zharkent', stops: ['ashgrove', 'zharkent'], km: 330, d: 'The relict ash forest on the Charyn river, then east to the wooden Zharkent mosque built without nails.' },
      { t: 'Zharkent – Altyn-Emel', stops: ['singingdune'], km: 200, d: 'Into Altyn-Emel National Park. Climb the Singing Dune before sunset; sleep in Basshi village.' },
      { t: 'Aktau mountains – Almaty', stops: ['aktaumts'], km: 420, back: true, d: 'Morning among the red-and-white clay mountains, then the drive back to Almaty.' }
    ]
  },
  {
    id: 'eko-10', kind: 'oblast', days: 10, title: 'East Kazakhstan and Abai in ten days', start: 'oskemen', car: '4x4', flights: 0,
    regions: ['East Kazakhstan Region', 'Abai Region'],
    summary: 'The whole east at a comfortable pace: Oskemen, the Altai foothills, Katon-Karagay, Markakol, the clay canyons and Semey. Border permit required.',
    plan: [
      { t: 'Oskemen and Ak-Baur', stops: ['oskemencity', 'akbaur'], km: 90, back: true, d: 'Ethno-village and the Irtysh, then the Ak-Baur rock paintings.' },
      { t: 'Sibiny lakes', stops: ['sibiny'], km: 180, back: true, d: 'Swim and hike between five granite lakes.' },
      { t: 'Ridder and the West Altai', stops: ['ridder'], km: 250, back: true, d: 'Taiga, cedar forest and mountain views around the mining town of Ridder.' },
      { t: 'Oskemen – Bukhtarma – Katon-Karagay', stops: ['bukhtarma', 'katonvillage'], km: 350, d: 'Ferry or bridge across the Bukhtarma reservoir, then up the valley to Katon-Karagay village.' },
      { t: 'Berel and Rakhmanov Springs', stops: ['berel', 'katon'], km: 200, d: 'Scythian royal mounds at Berel, then the hot springs under Belukha.' },
      { t: 'Lake Yazevoe', stops: ['yazevoe'], km: 150, d: 'The classic Belukha viewpoint. Return to Katon-Karagay village.' },
      { t: 'Austrian Road to Markakol', stops: ['austrianroad', 'markakol'], km: 180, d: 'The mountain road built by prisoners of war, over the passes to Lake Markakol. Sleep in Urunkhaika.' },
      { t: 'Lake Markakol', stops: ['markakol'], km: 20, d: 'A rest day: boat, fishing, walks in the larch forest.' },
      { t: 'Kiin-Kerish – Oskemen', stops: ['kiinkerish'], km: 520, back: true, d: 'The flaming clay canyons above Lake Zaysan, then the long road back to Oskemen.' },
      { t: 'Oskemen – Semey', stops: ['semey'], km: 220, move: { to: 'semey', by: 'car', time: '3 h' }, d: 'Drive to Semey for the Abai and Dostoevsky museums. Fly out from Semey.' }
    ]
  },
  {
    id: 'east-14', kind: 'country', days: 14, title: 'Overland from Almaty to the Altai', start: 'almaty', car: '4x4', flights: 0,
    regions: ['Almaty Region', 'Zhetisu Region', 'Abai Region', 'East Kazakhstan Region'],
    summary: 'A two-week road trip up the whole eastern edge of the country: dunes, the Zhongar-Alatau, Lake Alakol, Semey and the Altai. Border permit required for the last days.',
    plan: [
      { t: 'Almaty – Altyn-Emel', stops: ['singingdune'], km: 270, d: 'Drive to Basshi village and climb the Singing Dune in the evening.' },
      { t: 'Aktau mountains – Taldykorgan', stops: ['aktaumts'], km: 330, move: { to: 'taldykorgan', by: 'car', time: '3 h', end: true }, d: 'Clay mountains in the morning, then north to Taldykorgan.' },
      { t: 'Zhongar-Alatau', stops: ['burkhan'], km: 220, back: true, d: 'By 4x4 into the national park to the Burkhan-Bulak waterfall, the highest in Central Asia.' },
      { t: 'Taldykorgan – Kapal-Arasan – Alakol', stops: ['kapalarasan', 'alakol'], km: 480, d: 'Old spa of Kapal-Arasan on the way, then the long steppe road to Lake Alakol.' },
      { t: 'Lake Alakol', stops: ['alakol'], km: 20, d: 'A day off at the salt lake: black pebble beaches and warm water in July–August.' },
      { t: 'Alakol – Semey', stops: [], km: 600, move: { to: 'semey', by: 'car', time: '9 h', note: 'through Ayagoz; start early' }, d: 'The longest drive of the trip, across the empty steppe of the Abai region.' },
      { t: 'Semey', stops: ['semey'], km: 15, back: true, d: 'Abai museum, Dostoevsky\'s house and the Irtysh. A slow day after the road.' },
      { t: 'Semey – Oskemen', stops: ['akbaur', 'oskemencity'], km: 290, back: true, move: { to: 'oskemen', by: 'car', time: '3 h' }, d: 'Drive to Oskemen, Ak-Baur rock paintings in the afternoon.' },
      { t: 'Oskemen – Bukhtarma – Katon-Karagay', stops: ['bukhtarma', 'katonvillage'], km: 350, d: 'Across the Bukhtarma reservoir and up to Katon-Karagay village.' },
      { t: 'Berel and Rakhmanov Springs', stops: ['berel', 'katon'], km: 200, d: 'Royal burial mounds and hot springs.' },
      { t: 'Lake Yazevoe', stops: ['yazevoe'], km: 150, d: 'Belukha viewpoint; back to the village.' },
      { t: 'Austrian Road to Markakol', stops: ['austrianroad', 'markakol'], km: 180, d: 'Over the passes to Lake Markakol.' },
      { t: 'Markakol – Kiin-Kerish', stops: ['kiinkerish'], km: 250, d: 'Down to the Zaysan basin and the clay canyons at sunset. Sleep in Kurshim.' },
      { t: 'Return to Oskemen', stops: [], km: 300, back: true, d: 'Back to Oskemen for the flight home via Almaty or Astana.' }
    ]
  },
  {
    id: 'steppe-14', kind: 'country', days: 14, title: 'Astana to Almaty overland through the steppe', start: 'astana', car: 'any', flights: 0,
    regions: ['Astana city', 'Akmola Region', 'Karaganda Region', 'Almaty city', 'Almaty Region'],
    summary: 'From the new capital to the old one by road and rail: Burabay, Gulag history, Karkaraly, Lake Balkhash and the Tian Shan. No flights, no 4x4.',
    plan: [
      { t: 'Astana', stops: ['baiterek', 'natmuseum', 'pyramid'], km: 30, back: true, d: 'Left Bank architecture and the National Museum.' },
      { t: 'ALZHIR and Korgalzhyn', stops: ['alzhir', 'korgalzhyn'], km: 280, back: true, d: 'Memorial museum, then flamingo lakes.' },
      { t: 'Astana – Burabay', stops: ['shchuchye', 'burabay', 'zhumbaktas'], km: 260, d: 'Pine forest, granite rocks and lakes. Sleep in Burabay.' },
      { t: 'Burabay – Astana', stops: ['bolektau'], km: 260, back: true, d: 'Morning viewpoint walk, then back to the capital.' },
      { t: 'Astana – Karaganda', stops: ['karlag', 'karagandacity'], km: 290, back: true, move: { to: 'karaganda', by: 'car', time: '2 h 30 min', note: 'or 3 h by train' },
        d: 'Motorway south. The KarLag museum in Dolinka, then the Soviet-era centre of Karaganda.' },
      { t: 'Spassk – Karkaraly', stops: ['spassk', 'karkaraly'], km: 260, d: 'Memorial to prisoners of war at Spassk, then east to the granite hills and pines of Karkaraly.' },
      { t: 'Karkaraly', stops: ['shaitankol'], km: 20, d: 'Hike to Shaitankol, the "Devil\'s lake", and the Basseyn lake. Second night in Karkaraly.' },
      { t: 'Karkaraly – Karaganda', stops: [], km: 220, back: true, d: 'Easy drive back; evening in Karaganda.' },
      { t: 'Karaganda – Balkhash', stops: ['balkhash'], km: 380, back: true, move: { to: 'balkhash', by: 'car', time: '5 h', note: 'or by train' }, d: 'South through the steppe to the half-fresh, half-salt Lake Balkhash.' },
      { t: 'Bektau-Ata', stops: ['bektauata'], km: 140, back: true, d: 'A granite massif rising out of the flat steppe — short hikes, caves and wide views.' },
      { t: 'Lake Balkhash, night train to Almaty', stops: ['balkhash'], km: 10, move: { to: 'almaty', by: 'train', time: '10–12 h overnight', end: true, note: 'check the timetable; some trains leave from Saryshagan' },
        d: 'Beach morning, then the night train south.' },
      { t: 'Almaty', stops: ['panfilov', 'republicsq', 'koktobe'], km: 30, back: true, d: 'Old centre, museum and Kok-Tobe.' },
      { t: 'Mountains above Almaty', stops: ['medeu', 'bao'], km: 90, back: true, d: 'Shymbulak gondola and Big Almaty Lake.' },
      { t: 'Charyn Canyon', stops: ['charyn'], km: 400, back: true, d: 'A last long day trip to the canyon. Fly home from Almaty.' }
    ]
  }
);

/* ---------- tour operators: where they are based ---------- */
const OPERATOR_BASE = {
  'Welcome.kz': 'Almaty', 'Advantour': 'Tashkent · Almaty office', 'Indy Guide': 'Online marketplace', 'ToursByLocals — Kazakhstan': 'Online marketplace',
  'Eurasia.Travel': 'Central Asia', 'Central Asia Guide': 'Central Asia', 'OrexCA': 'Tashkent', 'Guide with Malika': 'Almaty', 'Zabugorshiki': 'Almaty',
  'Walking Almaty': 'Almaty', 'Kan Tengri Expeditions': 'Almaty', 'Visit East — guide directory': 'Oskemen',
  'Against the Compass Expeditions': 'International', 'Koryo Tours': 'International'
};

/* ---------- hotels: star class as advertised by the hotel or its chain ---------- */
const HOTEL_STARS = {
  'The Ritz-Carlton Almaty': 5, 'InterContinental Almaty': 5, 'Rixos Almaty': 5, 'Novotel Almaty City Center': 4, 'Holiday Inn Almaty': 4, 'Hotel Kazakhstan': 4,
  'The St. Regis Astana': 5, 'The Ritz-Carlton Astana': 5, 'Hilton Astana': 5, 'Sheraton Astana': 5, 'Hilton Garden Inn Astana': 4, 'Wyndham Garden Astana': 4,
  'Rixos Khadisha Shymkent': 5, 'Ramada by Wyndham Shymkent': 4, 'Rixos Turkistan': 5, 'Hampton by Hilton Turkistan': 3,
  'Rixos Water World Aktau': 5, 'Renaissance Aktau Hotel': 5, 'Holiday Inn Aktau': 4, 'Renaissance Atyrau Hotel': 5, 'ibis Aktobe': 3, 'Rixos Borovoe (Burabay)': 5
};

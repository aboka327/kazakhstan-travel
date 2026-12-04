/* ============================================================
   Fourth content file: checked coordinates, seasonal notes,
   national parks, and oblast trips of several lengths.
   ============================================================ */

/* ---------- Pin positions checked against the national tourism portal (kazakhstan.travel) ---------- */
(function () {
  const FIX = {
    airakty: [44.2422, 52.0889], aksucanyon: [42.3006, 70.2158], aktolagai: [47.4942, 55.1168], akyrtas: [42.9536, 71.8028],
    akzhaiyk: [46.9703, 51.6531], ashgrove: [43.6784, 79.4043], austrianroad: [49.1632, 86.0369], berel: [49.3460, 86.3635],
    besshatyr: [43.9225, 78.2105], blackcanyon: [43.2474, 78.8968], bluebay: [44.1713, 50.8513], bokeyorda: [48.7678, 47.4265],
    bokty: [43.4225, 53.7997], botai: [53.2250, 67.5298], grandmosque: [51.0731, 71.4059], inder: [48.4639, 51.9244],
    jasybay: [50.8069, 75.4419], jochi: [48.1555, 67.8173], kargaly: [50.6268, 57.7837], kempirtas: [50.8607, 75.5642],
    kent: [49.2018, 75.9403], kokkol: [49.7192, 86.6625], konyrabai: [49.1055, 78.5347], kozykorpesh: [47.2941, 79.7035],
    kyzylkup: [43.4683, 53.8115], sandyktau: [52.5658, 68.9303], saura: [44.2283, 50.8069], shaitankol: [49.3967, 75.3936],
    shekelmes: [48.0767, 84.0925], shopanata: [43.5483, 53.3876], sibiny: [49.4345, 82.6365], sultanepe: [44.4707, 51.0102],
    tamshaly: [44.5866, 50.5865], terekty: [48.0681, 68.5466], torysh: [44.3726, 51.9784], tuzbair: [44.0512, 53.1743],
    tuzkol: [43.0259, 79.9817], ukasha: [43.6116, 68.2659], yazevoe: [49.5617, 86.3112], zhasylkol: [45.2596, 80.6269],
    zhygylgan: [44.6139, 50.8330], tamgaly: [43.7766, 75.5855], alzhir: [51.0781, 70.9714]
  };
  PLACES.forEach((p) => {
    if (!FIX[p.id]) return;
    p.lat = FIX[p.id][0]; p.lng = FIX[p.id][1];
    delete p.approx;
  });
})();

/* ---------- Seasonal notes: what changes through the year ---------- */
(function () {
  const NOTES = {
    maraldy: 'The lake is pink only in hot, dry weather — usually July to mid-August. In cool or rainy weeks it looks grey.',
    korgalzhyn: 'Flamingos are present from late April to September; the biggest flocks are in May and August.',
    akzhaiyk: 'Lotus fields bloom from mid-July to mid-August.',
    aksuzhabagly: 'Wild Greig\'s and Kaufmann\'s tulips bloom from mid-April to mid-May.',
    zhabagly: 'Tulip season is mid-April to mid-May; guesthouses fill up then.',
    tamgaly: 'The steppe is green with poppies and tulips in late April and May; by July it is brown and very hot.',
    medeu: 'The ice rink works roughly November–March; the gondola runs all year.',
    bao: 'Brightest turquoise in July–September; frozen and snow-covered from November to April.',
    kaindy: 'Water is clearest in June and September; the lake is frozen from November to April.',
    kolsai: 'The trail to the second lake is free of snow from June to early October.',
    charyn: 'In July and August the canyon floor reaches 40 °C at midday — walk early or late.',
    yazevoe: 'The track usually opens in late June; snow can return in September.',
    kokkol: 'Reachable only in July and August.',
    katon: 'Antler baths are offered only in June–July, when maral antlers are cut.',
    katonvillage: 'Antler baths only in June–July; honey is harvested in August.',
    tuzbair: 'After spring or autumn rain the salt flat becomes a mirror; in summer it is a dry white crust.',
    bozzhyra: 'Tracks are impassable after rain, and summer daytime heat passes 40 °C.',
    alakol: 'The swimming season is short: July to mid-August.',
    burabay: 'Autumn colours peak in late September; the lakes are frozen from November to April.',
    ridder: 'Powder skiing December–March; hiking June–September.',
    kiinkerish: 'The clay turns to glue after rain — go only in dry weather.',
    naurzum: 'Schrenck\'s tulips bloom in late April and early May; bird migration peaks in May and September.',
    irgiz: 'Saiga calving is in May; the autumn migration passes in September–October.',
    baikonur: 'Visits are tied to rocket launches — check the launch calendar before choosing dates.',
    tuzkol: 'The Khan Tengri reflection needs a windless dawn.',
    kokzhailau: 'Crocuses in April; apple blossom in the lower forest in early May.',
    burkhan: 'The waterfall is fullest in June, during snowmelt.',
    bukhtarma: 'The water is warm enough for swimming from July to mid-August.',
    markakol: 'The road over the passes is open only from late June to September.',
    austrianroad: 'Passable only in dry weather, July to September.',
    kapshagay: 'Beach season runs from June to August.',
    turgen: 'Shepherds\' yurts stand on the Assy Plateau from June to August.',
    merke: 'The high plateau is free of snow from June to September.',
    sairamugam: 'Tulips in April–May; high lakes reachable from late June.',
    kenderli: 'The sea is warm from June to September.',
    bluebay: 'Swimming from June to September.',
    yasawi: 'July and August pass 40 °C; spring and autumn are far more comfortable.',
    kazygurt: 'Red poppies cover the slopes in late April and May.',
    baiterek: 'Winter drops to −30 °C with strong wind; the city is at its best from May to September.',
    zhumbaktas: 'Boats run from June to September; in winter you can walk to the rock across the ice.',
    kambash: 'Swimming in June–August.',
    shalkarwko: 'Swimming in June–August.',
    jasybay: 'Swimming from mid-June to mid-August.'
  };
  PLACES.forEach((p) => { if (NOTES[p.id]) p.seasonNote = NOTES[p.id]; });
})();

/* ---------- National parks and nature reserves ---------- */
const PARKS = [
  { name: 'Ile-Alatau National Park', kind: 'National park', region: 'Almaty city', places: ['bao', 'medeu', 'tuyuksu', 'kokzhailau', 'butakovka', 'almaarasan', 'turgen', 'issyk'],
    note: 'The Tian Shan wall directly above Almaty: glaciers, spruce forest and alpine lakes within an hour of the city.' },
  { name: 'Charyn National Park', kind: 'National park', region: 'Almaty Region', places: ['charyn', 'blackcanyon', 'ashgrove'],
    note: 'Red canyons of the Charyn River and a relict ash forest.' },
  { name: 'Kolsai Lakes National Park', kind: 'National park', region: 'Almaty Region', places: ['kolsai', 'kaindy', 'saty'],
    note: 'Mountain lakes in spruce forest, including the sunken forest of Kaindy.' },
  { name: 'Altyn-Emel National Park', kind: 'National park', region: 'Zhetisu Region', places: ['singingdune', 'aktaumts', 'besshatyr'],
    note: 'Desert park with a singing dune, coloured clay mountains, Saka royal kurgans and wild kulan.' },
  { name: 'Zhongar-Alatau National Park', kind: 'National park', region: 'Zhetisu Region', places: ['burkhan', 'zhasylkol'],
    note: 'Remote mountains that shelter the wild ancestor of the apple and the tallest waterfall in the country.' },
  { name: 'Aksu-Zhabagly Nature Reserve', kind: 'Nature reserve', region: 'Turkistan Region', places: ['aksuzhabagly', 'aksucanyon', 'zhabagly'],
    note: 'The oldest reserve in Central Asia, known for wild tulips, a 500 m-deep canyon and birds of prey.' },
  { name: 'Sairam-Ugam National Park', kind: 'National park', region: 'Turkistan Region', places: ['sairamugam'],
    note: 'Western Tian Shan gorges and juniper forest close to Shymkent.' },
  { name: 'Burabay National Park', kind: 'National park', region: 'Akmola Region', places: ['burabay', 'zhumbaktas', 'bolektau', 'abylaiclearing', 'shchuchye'],
    note: 'Pine forest, blue lakes and sculpted granite in the middle of the steppe.' },
  { name: 'Kokshetau National Park', kind: 'National park', region: 'Akmola Region', places: ['zerenda', 'imantau'],
    note: 'Quiet forest lakes west of Kokshetau.' },
  { name: 'Buiratau National Park', kind: 'National park', region: 'Akmola Region', places: ['buiratau'],
    note: 'The Ereymentau hills: where steppe meets forest, with argali and maral deer.' },
  { name: 'Korgalzhyn Nature Reserve', kind: 'Nature reserve', region: 'Akmola Region', places: ['korgalzhyn'],
    note: 'Steppe lakes with the world\'s northernmost flamingo colony. UNESCO World Heritage.' },
  { name: 'Naurzum Nature Reserve', kind: 'Nature reserve', region: 'Kostanay Region', places: ['naurzum'],
    note: 'Feather-grass steppe, pine islands and bird lakes. UNESCO World Heritage.' },
  { name: 'Karkaraly National Park', kind: 'National park', region: 'Karaganda Region', places: ['karkaraly', 'shaitankol', 'kent'],
    note: 'Granite mountains, pine forest and legend-wrapped summit lakes.' },
  { name: 'Bayanaul National Park', kind: 'National park', region: 'Pavlodar Region', places: ['bayanaul', 'jasybay', 'konyraulie', 'kempirtas'],
    note: 'The first national park in Kazakhstan: warm lakes among rock figures.' },
  { name: 'Katon-Karagay National Park', kind: 'National park', region: 'East Kazakhstan Region', places: ['katon', 'katonvillage', 'berel', 'yazevoe', 'kokkol'],
    note: 'The largest park in the country, under Mount Belukha in the high Altai. Border permit needed.' },
  { name: 'Markakol Nature Reserve', kind: 'Nature reserve', region: 'East Kazakhstan Region', places: ['markakol', 'austrianroad'],
    note: 'A cold, clean Altai lake ringed by larch forest. Border permit needed.' },
  { name: 'West Altai Nature Reserve', kind: 'Nature reserve', region: 'East Kazakhstan Region', places: ['ridder'],
    note: 'Siberian-style taiga around Ridder.' },
  { name: 'Ulytau National Park', kind: 'National park', region: 'Ulytau Region', places: ['ulytau', 'terekty'],
    note: 'Sacred low mountains at the geographic centre of Kazakhstan.' },
  { name: 'Irgiz-Turgai Nature Reserve', kind: 'Nature reserve', region: 'Aktobe Region', places: ['irgiz'],
    note: 'Steppe lakes and the calving grounds of the saiga antelope.' },
  { name: 'Akzhaiyk Nature Reserve', kind: 'Nature reserve', region: 'Atyrau Region', places: ['akzhaiyk'],
    note: 'The Ural River delta on the Caspian: flamingos, pelicans and lotus fields.' }
];

/* ---------- More oblast trips, so each oblast has several lengths ---------- */
PLANS.push(
  /* East Kazakhstan: 2, 3 (existing), 5 (existing), 7 */
  { id: 'eko-2', days: 2, title: 'East Kazakhstan weekend: Oskemen and the Sibiny Lakes', start: 'oskemen', car: 'any', flights: 0,
    regions: ['East Kazakhstan Region'], summary: 'The shortest taste of the region, all on asphalt.',
    plan: [
      { t: 'Oskemen and Ak-Baur', stops: ['oskemencity', 'akbaur'], km: 90, back: true, d: 'Morning in the Left-Bank ethno-village and regional museum; afternoon at the Neolithic grotto of Ak-Baur, 40 km south.' },
      { t: 'Sibiny Lakes', stops: ['sibiny'], km: 170, back: true, d: 'A day of swimming and granite-ridge walks at the five lakes; visit the ruins of Ablaikit monastery on the way back.' }
    ] },
  { id: 'eko-7', days: 7, title: 'All of East Kazakhstan: Altai, Markakol and the clay canyons', start: 'oskemen', car: '4x4', flights: 0,
    regions: ['East Kazakhstan Region'], summary: 'The complete loop: Katon-Karagay, Belukha views, the Austrian Road, Lake Markakol and Kiin-Kerish. Border permit and an expedition 4x4 required.',
    plan: [
      { t: 'Oskemen, Ak-Baur and Sibiny', stops: ['oskemencity', 'akbaur', 'sibiny'], km: 190, back: true, d: 'Permits and supplies, the ethno-village, then Ak-Baur grotto and a swim at Sibiny.',
        sched: ['09:00 ethno-village; 11:30 drive to Ak-Baur (1 h).', '14:00 Sibiny Lakes: swim and ridge walk.', '19:00 back in Oskemen.'] },
      { t: 'Oskemen – Bukhtarma – Katon-Karagay', stops: ['bukhtarma', 'katonvillage'], km: 360, d: 'The long road east with a beach stop.',
        sched: ['07:00 depart; 09:30 Bukhtarma swim stop; 13:00 lunch in Ulken Naryn.', '15:00 border checkpoint; 16:30 Katon-Karagay village, homestay and banya.'] },
      { t: 'Berel – Lake Yazevoe', stops: ['berel', 'yazevoe'], km: 130, d: 'Scythian kurgans, then the forest track to the lake under Belukha.',
        sched: ['08:00 depart; 10:00 Berel museum and mounds.', '12:30 track to Yazevoe (2.5 h); lakeshore walk; night in ranger cabins.'] },
      { t: 'Kokkol Waterfall – Rakhmanov Springs', stops: ['kokkol', 'katon'], km: 60, d: 'Belukha at dawn, a hike to the falls, then hot pools.',
        sched: ['06:00 sunrise on Belukha.', '07:30 hike or ride to Kokkol (4 h); lunch at the falls.', '15:00 drive to Rakhmanov Springs; evening in the radon pools.'] },
      { t: 'Austrian Road to Markakol', stops: ['katonvillage', 'austrianroad', 'markakol'], km: 250, d: 'A full day on the 1915 mountain track across Burkhat and Alatai passes.',
        sched: ['06:30 leave the springs; 09:30 fuel and food in Katon-Karagay.', '10:30 start the Austrian Road; picnic at a river crossing.', '18:30 Urunkhaika village on Lake Markakol.'] },
      { t: 'Markakol – Shekelmes – Kiin-Kerish', stops: ['markakol', 'shekelmes', 'kiinkerish'], km: 260, d: 'From larch forest down to the Zaysan desert.',
        sched: ['Morning boat trip on Markakol.', '11:00 descend over Marble Pass; 15:00 Shekelmes Cape.', '18:00 Kiin-Kerish at sunset; camp.'] },
      { t: 'Kiin-Kerish – Oskemen', stops: [], km: 400, back: true, d: 'Sunrise walk in the canyons, then Kurchum, the Bukhtarma ferry and Oskemen by evening.' }
    ] },

  /* Almaty Region and city */
  { id: 'almatycity-2', days: 2, title: 'Almaty city in two days', start: 'almaty', car: 'any', flights: 0,
    regions: ['Almaty city'], summary: 'Old centre, Soviet modernism, museums and the mountains at the end of the street.',
    plan: [
      { t: 'The centre on foot', stops: ['panfilov', 'arasan', 'republicsq', 'koktobe'], km: 15, back: true, d: 'Zenkov Cathedral and the Green Bazaar, a session in the Arasan Baths, the Central State Museum and Republic Square, then the cable car to Kok-Tobe for sunset.' },
      { t: 'Medeu, Shymbulak and the kurgans', stops: ['medeu', 'boroldai'], km: 70, back: true, d: 'Morning gondola to 3,200 m; late afternoon among the Saka burial mounds of Boroldai with the whole mountain wall in view.' }
    ] },
  { id: 'almatyobl-7', days: 7, title: 'All of Almaty Region in a week', start: 'almaty', car: '4x4', flights: 0,
    regions: ['Almaty Region', 'Almaty city'], summary: 'City, petroglyphs, gorges, canyon and lakes, with only two nights away from Almaty.',
    plan: [
      { t: 'Almaty city', stops: ['panfilov', 'republicsq', 'koktobe'], km: 15, back: true, d: 'Cathedral, bazaar, museum and Kok-Tobe.' },
      { t: 'Medeu and Big Almaty Lake', stops: ['medeu', 'bao'], km: 90, back: true, d: 'Gondola to Talgar Pass in the morning, the turquoise lake in the afternoon.' },
      { t: 'Tamgaly petroglyphs and Tamgaly-Tas', stops: ['tamgaly', 'tamgalytas', 'kapshagay'], km: 430, back: true, d: 'Bronze Age rock art in the steppe, then Buddhist carvings on the Ili River and a swim at Kapshagay on the way home.' },
      { t: 'Issyk and Turgen', stops: ['issyk', 'turgen'], km: 200, back: true, d: 'Golden Man museum and Lake Issyk, then the waterfalls of Turgen gorge and trout for lunch.' },
      { t: 'Bartogay – Charyn – Saty', stops: ['bartogay', 'charyn', 'blackcanyon', 'saty'], km: 310, d: 'Turquoise reservoir, the Valley of Castles walk and the Black Canyon. Night in Saty.' },
      { t: 'Kolsai and Kaindy', stops: ['kolsai', 'kaindy', 'saty'], km: 60, d: 'Kaindy by UAZ at dawn, then Kolsai: boat, or the 3-hour trail to the second lake.' },
      { t: 'Saty – Ash Grove – Almaty', stops: ['ashgrove'], km: 360, back: true, d: 'Return down the Charyn valley with a walk in the relict ash forest.' }
    ] },

  /* Mangystau: 2, 3, 5, 7 */
  { id: 'mangystau-5', days: 5, title: 'Mangystau in five days', start: 'aktau', car: '4x4', flights: 0,
    regions: ['Mangystau Region'], summary: 'Cave mosques, stone balls, salt flat, tiramisu hills and Bozzhyra without rushing.',
    plan: [
      { t: 'Aktau – Sultan-Epe – Shakpak-Ata – Torysh – Sherkala', stops: ['sultanepe', 'shakpakata', 'torysh', 'sherkala'], km: 260, d: 'Underground mosques in the morning, the Valley of Balls and Sherkala in evening light. Camp near Shetpe.' },
      { t: 'Airakty – Tuzbair', stops: ['airakty', 'tuzbair'], km: 150, d: 'Walk among the Airakty "castles", then on to the salt flat. Camp under the chalk cliffs.' },
      { t: 'Kyzylkup – Bokty – Bozzhyra', stops: ['kyzylkup', 'bokty', 'bozzhyra'], km: 200, d: 'The striped hills, the mountain from the banknote, and sunset from the Bozzhyra panorama. Camp on the plateau.' },
      { t: 'Bozzhyra – Beket-Ata – Shopan-Ata', stops: ['bozzhyra', 'beketata', 'shopanata'], km: 170, d: 'Sunrise and a walk on the valley floor, then the pilgrim mosques. Night in the pilgrims\' house or camp.' },
      { t: 'Zhanaozen – Karagiye – Aktau', stops: ['karagiye', 'aktaucity'], km: 300, back: true, d: 'Asphalt back to the coast, the Karagiye viewpoint, and an evening swim and walk on the Aktau seafront.' }
    ] },

  /* Turkistan Region: 1, 2, 3, 4, 5 */
  { id: 'shymkent-1', days: 1, title: 'Shymkent in a day', start: 'shymkent', car: 'any', flights: 0,
    regions: ['Shymkent city'], summary: 'Citadel, bazaars and the oldest town in the south.',
    plan: [
      { t: 'Shym Qala, bazaar and Sayram', stops: ['shymqala', 'sairam'], km: 40, back: true, d: 'Morning at the citadel and old quarter, plov lunch at the bazaar, afternoon among the mausoleums and minaret of Sayram, evening on the Arbat.' }
    ] },
  { id: 'turkistan-5', days: 5, title: 'Turkistan Region in five days', start: 'shymkent', car: 'any', flights: 0,
    regions: ['Turkistan Region', 'Shymkent city'], summary: 'Mountains first, then the pilgrim road north to Turkistan.',
    plan: [
      { t: 'Shymkent and Sayram', stops: ['shymqala', 'sairam'], km: 40, back: true, d: 'City day: citadel, bazaar, Sayram old town.' },
      { t: 'Kazygurt and Sairam-Ugam', stops: ['kazygurt', 'sairamugam'], km: 220, back: true, d: 'The Noah\'s Ark mountain in the morning, a gorge walk in the national park after lunch.' },
      { t: 'Zhabagly and Aksu Canyon', stops: ['zhabagly', 'aksucanyon'], km: 150, d: 'To the reserve village, then by jeep with a ranger to the canyon rim. Guesthouse night.' },
      { t: 'Akmeshit cave – Domalak-Ana – Turkistan', stops: ['akmeshit', 'domalakana', 'karavansaray'], km: 330, d: 'Across the Karatau foothills by the pilgrim sites; evening at the Karavan-Saray.',
        move: { to: 'turkistan', by: 'car', time: '1 h 30 min', end: true } },
      { t: 'Yasawi Mausoleum – Sauran – Otrar – Shymkent', stops: ['yasawi', 'sauran', 'otrar'], km: 330, d: 'The mausoleum at opening time, the walls of Sauran, then Otrar and Arystan Bab on the back road to Shymkent.',
        move: { to: 'shymkent', by: 'car', time: '2 h', end: true } }
    ] },

  /* Akmola: 2, 3, 5 */
  { id: 'akmola-5', days: 5, title: 'Akmola Region in five days', start: 'astana', car: 'any', flights: 0,
    regions: ['Akmola Region', 'Astana city'], summary: 'The capital, three protected areas and the lake country, ending in Kokshetau.',
    plan: [
      { t: 'Astana', stops: ['baiterek', 'natmuseum'], km: 25, back: true, d: 'Left Bank architecture and the National Museum.' },
      { t: 'Buiratau National Park', stops: ['buiratau'], km: 310, back: true, d: 'Day trip to the Ereymentau hills: eco-trail and argali viewing route.' },
      { t: 'ALZHIR and Korgalzhyn', stops: ['alzhir', 'korgalzhyn'], km: 280, back: true, d: 'Memorial museum, then flamingo lakes with a reserve guide.' },
      { t: 'Astana – Burabay', stops: ['shchuchye', 'bolektau', 'zhumbaktas'], km: 265, d: 'Lake Shchuchye, the Bolektau viewpoint and a rowing boat around the Sphinx rock. Night in Burabay.' },
      { t: 'Abylai Khan\'s Clearing – Zerenda – Kokshetau', stops: ['abylaiclearing', 'zerenda', 'kokshetaucity'], km: 190, d: 'Morning walk under Kokshe peak, afternoon at quiet Lake Zerenda, evening in Kokshetau (train back to Astana 3.5 h).',
        move: { to: 'kokshetau', by: 'car', time: '45 min', end: true } }
    ] },

  /* Karaganda: 2, 3, 5 */
  { id: 'karaganda-5', days: 5, title: 'Karaganda Region in five days: camps, granite and Balkhash', start: 'karaganda', car: '4x4', flights: 0,
    regions: ['Karaganda Region'], summary: 'From Gulag history through Karkaraly\'s forests to the half-salt lake in the desert.',
    plan: [
      { t: 'Karaganda, Dolinka and Spassk', stops: ['karagandacity', 'karlag', 'spassk'], km: 170, back: true, d: 'City centre, KarLag Museum and the Spassk memorial.' },
      { t: 'Karkaraly and Shaitankol', stops: ['karkaraly', 'shaitankol'], km: 225, d: 'Drive east, see the old town, hike to the Devil\'s Lake. Night in Karkaraly.' },
      { t: 'Kent Mountains – Karaganda', stops: ['kent'], km: 330, back: true, d: 'By 4x4 to the Kyzyl-Kent monastery ruins in the forest, then back to the city.' },
      { t: 'Karaganda – Balkhash', stops: ['balkhash'], km: 380, d: 'South across the steppe to the lake; evening swim and fish dinner.',
        move: { to: 'balkhash', by: 'car', time: '4 h 30 min' } },
      { t: 'Bektau-Ata', stops: ['bektauata'], km: 140, back: true, d: 'Morning among the pink granite domes and the sacred cave; afternoon on the Balkhash beach. Onward trains run to Almaty and Astana.' }
    ] },

  /* Zhetisu: 2, 3, 3, 7 */
  { id: 'zhetisu-7', days: 7, title: 'All of Zhetisu: Altyn-Emel to Lake Alakol', start: 'almaty', car: '4x4', flights: 0,
    regions: ['Zhetisu Region'], summary: 'Desert park, wooden mosque, wild-apple mountains and a beach on a salt lake.',
    plan: [
      { t: 'Almaty – Besshatyr – Singing Dune', stops: ['besshatyr', 'singingdune'], km: 400, d: 'Permits in Basshi, Saka kurgans and the dune at sunset.' },
      { t: 'Aktau Mountains – Zharkent', stops: ['aktaumts', 'zharkent'], km: 260, d: 'Coloured mountains in the morning, the wooden mosque in the afternoon.' },
      { t: 'Zharkent – Taldykorgan', stops: ['taldykorgancity'], km: 330, d: 'Transfer day north through the Altyn-Emel pass; evening in the regional capital.',
        move: { to: 'taldykorgan', by: 'car', time: '5 h' } },
      { t: 'Burkhan-Bulak Waterfall', stops: ['burkhan'], km: 220, back: true, d: 'Off-road up the Kora gorge with a local driver to the tallest waterfall in Kazakhstan.' },
      { t: 'Kapal-Arasan – Lake Alakol', stops: ['kapalarasan', 'alakol'], km: 420, d: 'Mineral baths in the morning, then the long road to the lake.' },
      { t: 'Lake Alakol', stops: ['alakol'], km: 20, d: 'A rest day: black-pebble beach, salt water and fresh fish.' },
      { t: 'Alakol – Taldykorgan', stops: [], km: 470, back: true, d: 'Return drive (or the night train from Koktuma/Dostyk toward Almaty).' }
    ] },

  /* Smaller oblasts: a short and a longer option each */
  { id: 'zhambyl-1', days: 1, title: 'Taraz in a day', start: 'taraz', car: 'any', flights: 0,
    regions: ['Zhambyl Region'], summary: 'The ancient city and its two famous mausoleums.',
    plan: [{ t: 'Ancient Taraz and Aisha Bibi', stops: ['tarazold', 'aishabibi'], km: 45, back: true, d: 'Archaeological park, Karakhan mausoleum, museum of balbals and Tekturmas; late afternoon at Aisha Bibi and Babaji Khatun.' }] },
  { id: 'zhambyl-3', days: 3, title: 'Zhambyl Region in three days', start: 'taraz', car: '4x4', flights: 0,
    regions: ['Zhambyl Region'], summary: 'Taraz, Akyrtas, the Merke highlands and a bird lake.',
    plan: [
      { t: 'Taraz and Aisha Bibi', stops: ['tarazold', 'aishabibi'], km: 45, back: true, d: 'The city and the Karakhanid mausoleums.' },
      { t: 'Akyrtas and Merke', stops: ['akyrtas', 'merke'], km: 340, back: true, d: 'The red stone palace, then by 4x4 to the Turkic stone statues above Merke gorge.' },
      { t: 'Lake Bilikol', stops: ['bilikol'], km: 140, back: true, d: 'A quiet day under the Karatau ridge: birdwatching, fishing, picnic.' }
    ] },
  { id: 'kyzylorda-2', days: 2, title: 'Kyzylorda and the Syr Darya ruins', start: 'kyzylorda', car: 'any', flights: 0,
    regions: ['Kyzylorda Region'], summary: 'A short stop on the railway between Almaty and the west.',
    plan: [
      { t: 'Kyzylorda', stops: ['kyzylordacity'], km: 15, back: true, d: 'Regional museum, the old station, the bazaar and the Syr Darya embankment.' },
      { t: 'Syganak', stops: ['syganak'], km: 360, back: true, d: 'Day trip to the ruins of the White Horde capital in Zhanakorgan district.' }
    ] },
  { id: 'kyzylorda-5', days: 5, title: 'Kyzylorda Region in five days: to the Aral Sea and back', start: 'kyzylorda', car: '4x4', flights: 0,
    regions: ['Kyzylorda Region'], summary: 'Follows the Syr Darya to its end.',
    plan: [
      { t: 'Kyzylorda', stops: ['kyzylordacity'], km: 15, back: true, d: 'City day and supplies.' },
      { t: 'Korkyt Ata – Lake Kambash', stops: ['korkyt', 'kambash'], km: 380, d: 'The singing monument, then a swim and a night at the lake.' },
      { t: 'Aralsk and the North Aral', stops: ['aral'], km: 200, d: 'Museum and dry harbour, then by jeep to the returning sea and the fishing villages.' },
      { t: 'Zhankent', stops: ['zhankent'], km: 180, d: 'Back up the delta to the Oghuz capital near Kazaly. Night in Kazaly.' },
      { t: 'Kazaly – Kyzylorda', stops: [], km: 330, back: true, d: 'Return by road, or by train from Kazaly station.' }
    ] },
  { id: 'atyrau-4', days: 4, title: 'Atyrau Region in four days', start: 'atyrau', car: '4x4', flights: 0,
    regions: ['Atyrau Region'], summary: 'Adds a desert expedition to the chalk cliffs of Akkergeshen.',
    plan: [
      { t: 'Atyrau and the Ural delta', stops: ['atyraucity', 'akzhaiyk'], km: 90, back: true, d: 'Europe–Asia bridge and a boat trip in the Akzhaiyk reserve.' },
      { t: 'Saraishyk and Lake Inder', stops: ['saraishyk', 'inder'], km: 370, back: true, d: 'Golden Horde museum and the salt lake.' },
      { t: 'Atyrau – Akkergeshen', stops: ['akkergeshen'], km: 300, d: 'East past the oil town of Kulsary and into the desert. Camp below the chalk cliffs.' },
      { t: 'Akkergeshen – Atyrau', stops: [], km: 300, back: true, d: 'Sunrise walk in the canyons, fossil hunting, and the drive back.' }
    ] },
  { id: 'wko-4', days: 4, title: 'West Kazakhstan in four days: to the Khan\'s headquarters', start: 'oral', car: 'any', flights: 0,
    regions: ['West Kazakhstan Region'], summary: 'Uralsk, Lake Shalkar and the long road to Bokey Orda.',
    plan: [
      { t: 'Old Uralsk', stops: ['oral'], km: 15, back: true, d: 'Merchant streets, Pugachev museum and the river.' },
      { t: 'Lake Shalkar', stops: ['shalkarwko'], km: 150, back: true, d: 'Salt lake, healing mud and chalk hills.' },
      { t: 'Oral – Bokey Orda', stops: ['bokeyorda'], km: 520, d: 'A full day across the steppe to Khan Orda village. Simple guesthouse.' },
      { t: 'Bokey Orda – Oral', stops: [], km: 520, back: true, d: 'Morning in the museum complex and pine wood, then the return drive.' }
    ] },
  { id: 'aktobe-1', days: 1, title: 'Aktobe in a day', start: 'aktobe', car: 'any', flights: 0,
    regions: ['Aktobe Region'], summary: 'City sights and an afternoon at the reservoir.',
    plan: [{ t: 'Aktobe and Kargaly', stops: ['aktobecity', 'kargaly'], km: 150, back: true, d: 'Mosque, cathedral, museum and planetarium, then swimming at the Kargaly reservoir.' }] },
  { id: 'aktobe-5', days: 5, title: 'Aktobe Region in five days: Mugalzhar and the chalk plateau', start: 'aktobe', car: '4x4', flights: 0,
    regions: ['Aktobe Region'], summary: 'The southern Urals and an expedition to Aktolagai.',
    plan: [
      { t: 'Aktobe', stops: ['aktobecity'], km: 15, back: true, d: 'City day and expedition supplies.' },
      { t: 'Mugalzhar Hills', stops: ['mugalzhar'], km: 460, back: true, d: 'Long day south to the last ridges of the Urals; walk up Big Boktybai.' },
      { t: 'Aktobe – Aktolagai', stops: ['aktolagai'], km: 430, d: 'South-west into the desert; camp beneath the white cliffs.' },
      { t: 'Aktolagai – Aktobe', stops: [], km: 430, back: true, d: 'Sunrise on the chalk, fossil shark teeth underfoot, then the return.' },
      { t: 'Kargaly Reservoir', stops: ['kargaly'], km: 130, back: true, d: 'A rest day on the water before leaving.' }
    ] },
  { id: 'kostanay-3', days: 3, title: 'Kostanay Region in three days', start: 'kostanay', car: 'any', flights: 0,
    regions: ['Kostanay Region'], summary: 'Adds the iron-ore pit and the pine lakes.',
    plan: [
      { t: 'Kostanay, Rudny and Lisakovsk', stops: ['kostanaycity', 'rudny', 'lisakovsk'], km: 240, back: true, d: 'Old centre, the 500 m-deep Sokolov pit viewpoint and the Bronze Age museum.' },
      { t: 'Naurzum Reserve', stops: ['naurzum'], km: 400, back: true, d: 'Ranger route through steppe, pine islands and lakes.' },
      { t: 'Borovskoe pine lakes', stops: ['borovskoe'], km: 180, back: true, d: 'Forest walks and swimming.' }
    ] },
  { id: 'nko-3', days: 3, title: 'North Kazakhstan in three days', start: 'petropavl', car: 'any', flights: 0,
    regions: ['North Kazakhstan Region'], summary: 'Petropavl, the Ishim reservoir and the Aiyrtau lakes and museums.',
    plan: [
      { t: 'Petropavl', stops: ['petropavl'], km: 15, back: true, d: 'Abylai Khan residence and the merchant street.' },
      { t: 'Sergeev Reservoir – Imantau', stops: ['sergeevka', 'imantau'], km: 300, d: 'Fishing water on the Ishim, then south to the forest lakes. Night at Imantau or Shalkar.' },
      { t: 'Syrymbet – Botai – Kokshetau', stops: ['syrymbet', 'botai'], km: 260, d: 'Aiganym\'s estate and the first horse-herders\' settlement, ending in Kokshetau.',
        move: { to: 'kokshetau', by: 'car', time: '2 h', end: true } }
    ] },
  { id: 'ulytau-3', days: 3, title: 'Ulytau Region in three days', start: 'zhezkazgan', car: 'any', flights: 0,
    regions: ['Ulytau Region'], summary: 'A slower version with a day for each cluster.',
    plan: [
      { t: 'Zhezkazgan and Jochi Khan', stops: ['zhezkazgancity', 'jochi'], km: 110, back: true, d: 'Copper museum in the morning; Jochi Khan, Alasha Khan and Dombauyl mausoleums in the afternoon.' },
      { t: 'Terekty Aulie', stops: ['terekty'], km: 180, back: true, d: 'Horse petroglyphs on granite domes, best in low light.' },
      { t: 'Ulytau Mountains', stops: ['ulytau'], km: 260, back: true, d: 'Village museum, Timur\'s stone at Altynshoky and a walk to Aulie-tau.' }
    ] },
  { id: 'abai-4', days: 4, title: 'Abai Region in four days', start: 'semey', car: 'any', flights: 0,
    regions: ['Abai Region'], summary: 'Semey, the nuclear test site and the steppe homeland of Abai.',
    plan: [
      { t: 'Semey', stops: ['semey'], km: 15, back: true, d: 'Dostoevsky house, Abai museum, the island memorial.' },
      { t: 'Kurchatov and the Polygon', stops: ['polygon'], km: 300, back: true, d: 'Pre-booked permit tour: museum of the test site and, with dosimeters, the first ground zero.' },
      { t: 'Konyr-Aulie cave – Zhidebay', stops: ['konyrabai', 'zhidebay'], km: 220, d: 'Boat across the underground lake, then Abai\'s house-museum and mausoleum. Night in Karaul.' },
      { t: 'Karaul – Semey', stops: [], km: 200, back: true, d: 'Return across the Shyngystau steppe.' }
    ] },
  { id: 'pavlodar-1', days: 1, title: 'Pavlodar in a day', start: 'pavlodar', car: 'any', flights: 0,
    regions: ['Pavlodar Region'], summary: 'River city and a float in the salt lake.',
    plan: [{ t: 'Pavlodar and Maraldy', stops: ['pavlodar', 'gusiny', 'maraldy'], km: 140, back: true, d: 'Mosque, wooden cathedral and the Goose Flight fossil park on the Irtysh; afternoon at Maraldy (pink in July–August).' }] }
);

/* ---------- Which plans count as "oblast trips" ---------- */
(function () {
  const OBLAST = ['charyn-1', 'kolsai-2', 'saty-3', 'almaty-5', 'almaty-1', 'almatymtn-3',
    'eko-3', 'altai-5', 'mangystau-3', 'mangystau-7', 'bozzhyra-2',
    'turkistan-1', 'turkistan-2', 'tienshan-3', 'south-4',
    'astana-1', 'astana-3', 'astana-2', 'burabay-2', 'akmola-3',
    'karkaraly-2', 'karaganda-3', 'altynemel-2', 'zhetisu-3', 'bayanaul-2', 'pavlodar-3'];
  PLANS.forEach((pl) => { if (!pl.kind || OBLAST.includes(pl.id)) pl.kind = 'oblast'; });
})();

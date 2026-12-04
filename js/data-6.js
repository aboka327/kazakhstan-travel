/* Part 6: star ratings for every place, places where you can see rare animals,
   and ready-made trips for each type of tourism. */

/* ---------- ratings: 5 = do not miss, 4 = well worth the trip, 3 = good if you are nearby ---------- */
(function () {
  const FIVE = ('charyn kolsai kaindy bao singingdune aktaumts yasawi bozzhyra burabay katon baiterek tamgaly medeu markakol kiinkerish ' +
    'aksuzhabagly sherkala tuzbair bayanaul baikonur korgalzhyn karkaraly airakty').split(' ');
  const FOUR = ('panfilov koktobe issyk turgen tamgalytas burkhan alakol aishabibi otrar sauran beketata torysh shakpakata aral aktolagai naurzum ' +
    'natmuseum alzhir karlag ulytau sibiny ridder kokzhailau blackcanyon zharkent sairamugam zhygylgan kyzylkup akkergeshen berel yazevoe ' +
    'austrianroad republicsq tuyuksu saty besshatyr karavansaray bokty bluebay zhumbaktas bolektau expo grandmosque jasybay shaitankol ' +
    'bektauata akbaur polygon imantau zhasylkol saraishyk bokeyorda semey tarazold kokkol shopanata').split(' ');
  /* Short entries from the portal are rated automatically from their category — never above 4. */
  const BY_CAT = {
    'National park': 4, 'Nature park': 4, 'Nature reserve': 3, 'Wildlife sanctuary': 3, 'Canyon': 3, 'Lake': 3, 'Cave': 3, 'Mountains': 3,
    'Natural site': 3, 'Natural monument': 3, 'Viewpoint': 3, 'Ski resort': 3, 'Archaeological site': 3, 'Historical complex': 3,
    'Ethnographic complex': 3, 'Sanatorium': 1, 'Monument': 1, 'Memorial': 1, 'Square': 1, 'Shopping centre': 1, 'Sports complex': 1,
    'Sports venue': 1, 'Bridge': 1, 'Promenade': 1, 'Pedestrian street': 1, 'Triumphal arch': 1
  };
  PLACES.forEach((p) => {
    if (!p.basic) { p.stars = FIVE.includes(p.id) ? 5 : FOUR.includes(p.id) ? 4 : 3; return; }
    let s = BY_CAT[p.cat] || 2;
    if (/unesco|petroglyph|waterfall|canyon|glacier|national (nature )?park/i.test(p.name)) s++;
    p.stars = Math.min(4, s);
  });
})();

/* ---------- animals ---------- */
(function () {
  const ANIMALS = {
    singingdune: 'Altyn-Emel is the best place in the country for goitered gazelle (jeyran) and kulan, the Asian wild ass — herds graze beside the park roads in the morning and evening. Argali sheep and a few Przewalski\'s horses live deeper in the park.',
    aktaumts: 'On the drive in: kulan and goitered gazelle (jeyran) on the plain, sometimes argali on the slopes.',
    besshatyr: 'Kulan and goitered gazelle (jeyran) are often seen on the steppe road to the mounds.',
    korgalzhyn: 'The northernmost colony of greater flamingos in the world (May–September), plus Dalmatian pelicans, demoiselle cranes and steppe marmots. Saiga antelope cross the reserve but are shy.',
    naurzum: 'Imperial and white-tailed eagles nest in the pine islands; cranes and geese stop in spring and autumn; saiga antelope pass through the steppe.',
    irgiz: 'The Betpak-Dala saiga population — the largest herds of saiga antelope on Earth gather here in May for calving. Go only with the reserve rangers.',
    aksuzhabagly: 'Siberian ibex, argali, Tian Shan brown bear and long-tailed marmot. The snow leopard lives here but is almost never seen; lammergeiers and golden eagles are easier.',
    zhabagly: 'Guides in the village organise horse trips to look for ibex, bears and birds of prey in the reserve.',
    sairamugam: 'Siberian ibex, brown bear, porcupine and, in the high valleys, argali.',
    akzhaiyk: 'Flamingos, Dalmatian pelicans, herons and spoonbills in the delta; with luck, Caspian seals at the sea edge. Sturgeon are bred nearby.',
    bozzhyra: 'Ustyurt mouflon (urial) walk the chalk ledges at dawn; goitered gazelle (jeyran) and steppe eagles on the plateau.',
    tuzbair: 'Goitered gazelle (jeyran) and Ustyurt mouflon on the cliffs above the salt flat.',
    karagiye: 'Goitered gazelle (jeyran), corsac fox and vultures in and around the depression.',
    katon: 'Maral deer (also kept on velvet-antler farms you can visit), brown bear, sable and capercaillie. The snow leopard lives on the high ridges.',
    markakol: 'Brown bear, maral deer, black stork and the endemic lenok fish (uskuch) of the lake.',
    alakol: 'The rare relict gull nests on the lake islands, with pelicans, flamingos on passage and great black-headed gulls.',
    karkaraly: 'Argali sheep on the granite ridges, plus roe deer, maral and black storks.',
    kent: 'One of the densest argali populations in central Kazakhstan.',
    bayanaul: 'Argali and roe deer in the hills; black kites over the lakes.',
    buiratau: 'Argali, reintroduced maral deer and steppe marmots — an easy wildlife drive from Astana.',
    burabay: 'Elk, roe deer, red squirrels and, in the fenced nursery, bison and maral.',
    tuyuksu: 'Siberian ibex on the moraines and marmots whistling in the meadows; lammergeiers overhead.',
    bao: 'Marmots, ibex on the upper slopes, and the rare ibisbill on the stony river flats.',
    kolsai: 'Ibex, roe deer and, deep in the forest, Tian Shan brown bear and lynx.',
    burkhan: 'Tian Shan brown bear, Siberian ibex and maral in the Zhongar-Alatau National Park.',
    zhasylkol: 'Bear, ibex and maral; the park was created to protect wild Sievers apple forest and its wildlife.',
    balkhash: 'Pelicans, cormorants and, in the reed deltas, wild boar. Tiger reintroduction is planned in the Ili delta.',
    ulytau: 'Argali, saiga on the surrounding plains and steppe eagles.',
    aral: 'Pelicans and flamingos have returned to the Small Aral; kulan and saiga live in the Barsakelmes reserve to the south.',
    kiinkerish: 'Goitered gazelle (jeyran) and corsac fox on the plain around the canyons.',
  };
  PLACES.forEach((p) => {
    if (ANIMALS[p.id]) { p.animals = ANIMALS[p.id]; p.tags += ' animals'; }
    else if (p.basic && /^(Zoo|Wildlife sanctuary|Nature reserve)$/.test(p.cat)) p.tags += ' animals';
  });
})();

/* ---------- trips by type of tourism ---------- */
(function () {
  const T = (o) => {
    const ids = [...new Set(o.plan.flatMap((d) => d.stops))];
    o.regions = [...new Set(ids.map((id) => PLACES.find((p) => p.id === id).region))];
    o.kind = 'theme'; o.days = o.plan.length; o.flights = o.flights || 0; o.car = o.car || 'any';
    PLANS.push(o);
  };
  T({ id: 'th-lakes-3', theme: 'lakes', title: 'Mountain lakes of the Tian Shan', start: 'almaty', car: '4x4',
    summary: 'Four turquoise lakes in three days: Big Almaty Lake, Issyk, Kaindy and Kolsai.',
    plan: [
      { t: 'Alma-Arasan and Big Almaty Lake', stops: ['almaarasan', 'bao'], km: 70, back: true, d: 'Forest gorge in the morning, the lake at midday when the colour is strongest. Check that the road is open.' },
      { t: 'Lake Issyk – Saty', stops: ['issyk', 'saty'], km: 320, d: 'Lake Issyk and the Golden Man museum, then the long drive east to Saty village.' },
      { t: 'Kaindy – Kolsai – Almaty', stops: ['kaindy', 'kolsai'], km: 330, back: true, d: 'The sunken forest by 4x4, a walk along the first Kolsai lake, and back to Almaty.' }
    ] });
  T({ id: 'th-lakes-5', theme: 'lakes', title: 'Forest lakes of the north', start: 'astana',
    summary: 'Five summer days among pine forest and granite: Shchuchye, Burabay, Zerenda and Imantau.',
    plan: [
      { t: 'Astana – Lake Shchuchye – Burabay', stops: ['shchuchye', 'burabay'], km: 260, d: 'Motorway north. Swim at Shchuchye, evening walk around Lake Borovoe.' },
      { t: 'Burabay – Zerenda – Kokshetau', stops: ['zhumbaktas', 'zerenda'], km: 160, move: { to: 'kokshetau', by: 'car', time: '50 min', end: true },
        d: 'Boat to the Zhumbaktas rock, then Lake Zerenda with its pine shore. Sleep in Kokshetau or at the lake.' },
      { t: 'Imantau and Shalkar', stops: ['imantau'], km: 200, back: true, d: 'Two lakes side by side: one fresh with an island, one slightly salty and warm.' },
      { t: 'Sandyktau hills', stops: ['sandyktau'], km: 220, back: true, d: 'Rolling birch-and-pine hills south of Kokshetau, with small lakes and viewpoints.' },
      { t: 'Kokshetau – Astana', stops: ['kokshetaucity'], km: 300, move: { to: 'astana', by: 'car', time: '3 h 30 min', end: true }, d: 'Morning in Kokshetau, then back to the capital.' }
    ] });
  T({ id: 'th-hike-5', theme: 'mountains', title: 'Five day-hikes above Almaty', start: 'almaty',
    summary: 'A hiking week with a hot shower every night: every walk starts within an hour of the city.',
    plan: [
      { t: 'Kok-Zhailau plateau', stops: ['kokzhailau'], km: 30, back: true, d: 'Warm-up day: 4–5 hours through spruce forest to a wide alpine meadow.' },
      { t: 'Butakovka waterfall and Medeu', stops: ['butakovka', 'medeu'], km: 45, back: true, d: 'Short forest hike to the waterfall, then the 842 "health stairs" above Medeu.' },
      { t: 'Tuyuksu glacier', stops: ['tuyuksu'], km: 50, back: true, d: 'From Shymbulak up the valley to Mynzhylky and the glacier tongue at 3,400 m.' },
      { t: 'Alma-Arasan and Big Almaty Lake', stops: ['almaarasan', 'bao'], km: 70, back: true, d: 'An easier day: gorge walk and the lake viewpoint.' },
      { t: 'Turgen gorge and Assy plateau', stops: ['turgen'], km: 180, back: true, d: 'Waterfalls, trout farm and, with a high car, the summer pastures of Assy.' }
    ] });
  T({ id: 'th-desert-3', theme: 'desert', title: 'Canyons, dunes and painted mountains', start: 'almaty',
    summary: 'The dry side of the Almaty region: Charyn, the Singing Dune and the clay mountains of Altyn-Emel.',
    plan: [
      { t: 'Charyn canyons', stops: ['charyn', 'blackcanyon'], km: 280, d: 'Valley of Castles on foot, then the Black Canyon viewpoint. Sleep in an eco-camp at Charyn or in Shonzhy.' },
      { t: 'Charyn – Altyn-Emel', stops: ['singingdune'], km: 250, d: 'North across the Ili to Basshi village. Climb the Singing Dune in the evening.' },
      { t: 'Aktau mountains – Almaty', stops: ['aktaumts'], km: 420, back: true, d: 'Red, white and yellow clay mountains in the morning light, then back to Almaty.' }
    ] });
  T({ id: 'th-animals-6', theme: 'animals', title: 'Wildlife of the steppe: kulan, jeyran and flamingos', start: 'almaty', flights: 1,
    summary: 'Wild asses and goitered gazelles in Altyn-Emel, then flamingos, marmots and argali around Astana. Best in May–June and September.',
    plan: [
      { t: 'Almaty – Altyn-Emel', stops: ['singingdune'], km: 270, d: 'Arrive by late afternoon: kulan and jeyran come out to graze beside the road to the dune.' },
      { t: 'Altyn-Emel: plains and mounds', stops: ['aktaumts', 'besshatyr'], km: 200, d: 'Start at sunrise with a park ranger. Herds on the plain, argali on the slopes; second night in Basshi.' },
      { t: 'Return to Almaty, fly to Astana', stops: [], km: 260, move: { to: 'astana', by: 'flight', time: '1 h 45 min', end: true }, d: 'Morning drive back and an evening flight north.' },
      { t: 'Korgalzhyn flamingos', stops: ['korgalzhyn'], km: 280, back: true, d: 'Visitor centre, then the lakes with a ranger: flamingos, pelicans and cranes. Bring binoculars.' },
      { t: 'Buiratau National Park', stops: ['buiratau'], km: 320, back: true, d: 'Argali, maral deer and marmot colonies in the hills near Ereymentau.' },
      { t: 'Burabay', stops: ['burabay'], km: 500, back: true, d: 'Forest walk for elk and squirrels and a visit to the nursery with bison and maral.' }
    ] });
  T({ id: 'th-animals-3', theme: 'animals', title: 'Mouflon and gazelles of the Ustyurt', start: 'aktau', car: '4x4',
    summary: 'A short Mangystau safari: jeyran in the Karagiye depression, mouflon on the cliffs of Tuzbair and Bozzhyra.',
    plan: [
      { t: 'Aktau – Karagiye – Tuzbair', stops: ['karagiye', 'tuzbair'], km: 290, d: 'Look for gazelles in the depression, then camp above the Tuzbair salt flat.' },
      { t: 'Tuzbair – Bozzhyra', stops: ['bozzhyra'], km: 180, d: 'Mouflon are easiest to see at sunrise on the ledges. Afternoon drive to Bozzhyra; camp on the rim.' },
      { t: 'Bozzhyra – Aktau', stops: [], km: 300, back: true, d: 'Dawn watch for mouflon below the fangs, then return to Aktau.' }
    ] });
  T({ id: 'th-ancient-3', theme: 'ancient', title: 'Rock art and Saka gold', start: 'almaty',
    summary: 'Bronze Age petroglyphs, royal burial mounds and the Golden Man — three day trips from Almaty.',
    plan: [
      { t: 'Boroldai mounds and Tamgaly', stops: ['boroldai', 'tamgaly'], km: 350, back: true, d: 'Saka kurgans on the edge of the city, then the UNESCO petroglyph canyon of Tamgaly.' },
      { t: 'Issyk and the Golden Man', stops: ['issyk'], km: 140, back: true, d: 'The museum at the burial mounds where the Golden Man was found, and Lake Issyk above it.' },
      { t: 'Tamgaly-Tas on the Ili', stops: ['tamgalytas'], km: 240, back: true, d: 'Buddhist rock carvings above the Ili river and a film-set fortress on the bank.' }
    ] });
  T({ id: 'th-sacred-3', theme: 'sacred', title: 'Underground mosques of Mangystau', start: 'aktau', car: '4x4',
    summary: 'Four rock-cut mosques and their necropolises, ending with the pilgrimage to Beket-Ata.',
    plan: [
      { t: 'Shakpak-Ata and Sultan-Epe', stops: ['shakpakata', 'sultanepe'], km: 300, back: true, d: 'Two cave mosques above the Caspian on the Tupkaragan peninsula.' },
      { t: 'Shopan-Ata – Beket-Ata', stops: ['shopanata', 'beketata'], km: 290, d: 'The pilgrim road east. Custom is to visit Shopan-Ata first. Sleep in the free pilgrim house at Beket-Ata.' },
      { t: 'Return to Aktau', stops: ['karagiye'], km: 300, back: true, d: 'Back across the plateau with a stop at the Karagiye depression.' }
    ] });
  T({ id: 'th-sacred-s3', theme: 'sacred', title: 'Pilgrim road of the south', start: 'taraz',
    summary: 'From the mausoleums of Taraz to Turkistan, visiting the shrines in the traditional order.',
    plan: [
      { t: 'Taraz', stops: ['tarazold', 'aishabibi'], km: 40, back: true, d: 'Karakhan and Tekturmas in the city, then the Aisha Bibi and Babaji Khatun mausoleums.' },
      { t: 'Taraz – Domalak-Ana – Shymkent', stops: ['domalakana', 'sairam'], km: 300, back: true, move: { to: 'shymkent', by: 'car', time: '2 h 30 min' },
        d: 'Drive to Shymkent, then north to the white mausoleum of Domalak-Ana; evening among the shrines of Sayram.' },
      { t: 'Arystan Bab – Turkistan – Ukasha-Ata', stops: ['otrar', 'yasawi', 'ukasha'], km: 330, back: true, d: 'Pilgrims visit the teacher Arystan Bab before his pupil Yasawi. Finish at the well of Ukasha-Ata.' }
    ] });
  T({ id: 'th-soviet-5', theme: 'soviet', title: 'Gulag, coal and the atomic steppe', start: 'astana', flights: 1,
    summary: 'The Soviet 20th century in five days: women\'s camp, KarLag, prisoner-of-war cemetery and the nuclear test site.',
    plan: [
      { t: 'ALZHIR', stops: ['alzhir'], km: 80, back: true, d: 'Memorial museum of the camp for wives of "traitors to the motherland".' },
      { t: 'Astana – Karaganda', stops: ['karlag', 'karagandacity'], km: 290, back: true, move: { to: 'karaganda', by: 'car', time: '2 h 30 min' },
        d: 'The KarLag administration building in Dolinka, then Stalin-era avenues and the miners\' monument in Karaganda.' },
      { t: 'Spassk – Astana', stops: ['spassk'], km: 300, move: { to: 'astana', by: 'car', time: '2 h 30 min', end: true }, d: 'Memorials of many nations at the Spassk camp cemetery, then back to Astana.' },
      { t: 'Fly to Semey', stops: ['semey'], km: 15, back: true, move: { to: 'semey', by: 'flight', time: '1 h 20 min' }, d: 'The "Stronger than Death" monument, the anatomical museum and the old town.' },
      { t: 'Kurchatov and the test site', stops: ['polygon'], km: 300, back: true, d: 'Only on an organised tour with a dosimeter: the closed town of Kurchatov, its museum and the Opytnoe Pole ground zero.' }
    ] });
  T({ id: 'th-city-5', theme: 'city', title: 'Two capitals: Almaty and Astana', start: 'almaty', flights: 1,
    summary: 'City break without long drives: leafy, Soviet-modernist Almaty and futuristic Astana.',
    plan: [
      { t: 'Old Almaty', stops: ['panfilov', 'republicsq', 'arasan'], km: 20, back: true, d: 'Park, cathedral, Green Bazaar, the Central State Museum and an evening in the Arasan baths.' },
      { t: 'Almaty from above', stops: ['medeu', 'koktobe'], km: 45, back: true, d: 'Gondola to Shymbulak, cable car to Kok-Tobe for sunset.' },
      { t: 'Fly to Astana', stops: ['baiterek', 'pyramid'], km: 30, back: true, move: { to: 'astana', by: 'flight', time: '1 h 45 min' }, d: 'Baiterek, Nurzhol boulevard and the Palace of Peace.' },
      { t: 'Museums and mosques', stops: ['natmuseum', 'expo', 'grandmosque'], km: 40, back: true, d: 'National Museum, the EXPO sphere and one of the largest mosques in the world.' },
      { t: 'ALZHIR and departure', stops: ['alzhir'], km: 80, back: true, d: 'A sobering half-day at the memorial museum before the flight home.' }
    ] });
  T({ id: 'th-resort-3', theme: 'resort', title: 'Caspian beach break', start: 'aktau', car: '4x4',
    summary: 'Sea, sand and no schedule: the Aktau seafront, Blue Bay and the Kenderli resort. June–September.',
    plan: [
      { t: 'Aktau', stops: ['aktaucity'], km: 10, back: true, d: 'City beaches, the rock path along the shore and fish restaurants.' },
      { t: 'Blue Bay', stops: ['bluebay'], km: 170, back: true, d: 'Clear turquoise water under white cliffs. No facilities: bring shade, water and food.' },
      { t: 'Kenderli', stops: ['kenderli'], km: 220, d: 'South to the long sandy spit of Kenderli. Stay a night or two at the resort.' }
    ] });
})();

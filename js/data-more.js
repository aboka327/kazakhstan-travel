/* ============================================================
   Second content file: lesser-known places for every oblast,
   restaurants, and one trip plan per oblast.
   Same format as data.js. "approx: true" = map position is approximate.
   ============================================================ */

PLACES.push(
  /* ===== Almaty city & Almaty Region ===== */
  { id: 'kokzhailau', name: 'Kok-Zhailau Plateau', type: 'nature', region: 'Almaty city',
    lat: 43.1300, lng: 76.9800, hub: 'almaty', km: 15, time: '30 min + 2.5 h hike', car: 'any', fee: 2, stay: '1 day',
    desc: 'A wide alpine meadow between two gorges at 2,200 m, reached only on foot. The favourite weekend hike of Almaty residents, with views of Big Almaty Peak.',
    how: 'Taxi to the Ecopost on the Medeu road (Prosveshchenets trailhead), then a marked 5 km trail uphill.',
    season: 'May–October', tips: 'Start early; the trail is steep in the first hour.', tags: 'hiking mountains meadow almaty tian shan' },
  { id: 'butakovka', name: 'Butakovka Waterfall', type: 'nature', region: 'Almaty city', approx: true,
    lat: 43.1800, lng: 77.1000, hub: 'almaty', km: 18, time: '35 min + 1 h walk', car: 'any', fee: 2, stay: 'Half day',
    desc: 'A 15 m waterfall in a birch and spruce gorge right at the edge of the city — an easy forest walk for families.',
    how: 'Bus 29 or taxi to the end of Butakovka gorge road, then about 3 km on a forest track.',
    season: 'April–October', tips: 'Quiet on weekdays.', tags: 'waterfall forest hiking gorge almaty' },
  { id: 'ushkonyr', name: 'Ushkonyr Plateau', type: 'nature', region: 'Almaty Region', approx: true,
    lat: 43.1300, lng: 76.5000, hub: 'almaty', km: 60, time: '1.5 h', car: '4x4', fee: 0, stay: 'Half day',
    desc: 'A grassy plateau above the Zhetisu plain used by paragliders and shepherds. Huge views, summer yurts, and tandem paragliding flights for beginners.',
    how: 'Drive west to Shamalgan village, then a steep dirt road up to the plateau.',
    season: 'May–September', tips: 'Paragliding clubs in Almaty arrange flights and transport.', tags: 'plateau mountains paragliding yurt viewpoint' },
  { id: 'kapshagay', name: 'Kapshagay Reservoir (Konaev)', type: 'nature', region: 'Almaty Region',
    lat: 43.8700, lng: 77.0700, hub: 'almaty', km: 75, time: '1 h', car: 'any', fee: 3, stay: '1 day',
    desc: 'The "Almaty sea": sandy beaches, beach clubs and water sports on a large reservoir on the Ili River.',
    how: 'Motorway north to Konaev city; buses and shared taxis from Sayakhat bus station.',
    season: 'June–August', tips: 'Paid beaches are cleaner and have shade.', tags: 'lake reservoir beach swimming' },
  { id: 'bartogay', name: 'Bartogay Reservoir', type: 'nature', region: 'Almaty Region',
    lat: 43.3700, lng: 78.5000, hub: 'almaty', km: 180, time: '2.5 h', car: 'any', fee: 0, stay: '2 hours',
    desc: 'A bright turquoise reservoir on the Shelek River framed by bare red and yellow mountains. Almost no visitors; good for a picnic and photos on the way to Charyn.',
    how: 'Turn south from the Kokpek road before Charyn; asphalt reaches the dam.',
    season: 'April–October', tips: 'Combine with Charyn or the Black Canyon.', tags: 'lake reservoir desert viewpoint' },
  { id: 'blackcanyon', name: 'Black Canyon & Moon Canyon', type: 'nature', region: 'Almaty Region', approx: true,
    lat: 43.2600, lng: 78.9700, hub: 'almaty', km: 220, time: '3.5 h', car: 'any', fee: 0, stay: '1–2 hours',
    desc: 'Two quiet neighbours of Charyn: a dark, narrow gorge with the river roaring 300 m below, and the pale "lunar" clay hills of Moon Canyon.',
    how: 'On the road from Charyn toward Kegen and Saty; both viewpoints are a short walk from the roadside.',
    season: 'April–October', tips: 'Easy stops between Charyn and Kolsai.', tags: 'canyon gorge desert viewpoint' },

  /* ===== Zhetisu Region ===== */
  { id: 'zharkent', name: 'Zharkent Mosque', type: 'history', region: 'Zhetisu Region',
    lat: 44.1650, lng: 80.0050, hub: 'almaty', km: 340, time: '4.5 h', car: 'any', fee: 2, stay: '1 hour',
    desc: 'A 19th-century wooden mosque built without nails by a Chinese architect: a pagoda-style minaret, Central Asian gate and painted interior. A unique blend of cultures near the Khorgos border.',
    how: 'Drive or bus east from Almaty on the Khorgos motorway to Zharkent town.',
    season: 'All year', tips: 'Combine with Altyn-Emel, which is on the way.', tags: 'mosque wooden architecture museum silk road' },
  { id: 'zhasylkol', name: 'Lake Zhasylkol (Zhongar-Alatau)', type: 'nature', region: 'Zhetisu Region', approx: true,
    lat: 45.4200, lng: 80.7500, hub: 'taldykorgan', km: 300, time: '6 h', car: '4x4', fee: 3, stay: '2 days',
    desc: 'An emerald mountain lake at 1,630 m in the Zhongar-Alatau National Park near the old Cossack village of Lepsinsk, known for honey and wild apple forests.',
    how: 'Road from Taldykorgan via Sarkand to Lepsinsk, then a rough mountain track. Border zone permit needed.',
    season: 'June–September', tips: 'Buy Lepsinsk honey in the village.', tags: 'lake mountains national park forest honey border permit' },

  /* ===== Zhambyl Region ===== */
  { id: 'tarazold', name: 'Ancient Taraz: Karakhan & Tekturmas', type: 'history', region: 'Zhambyl Region',
    lat: 42.8950, lng: 71.3800, hub: 'taraz', km: 2, time: '10 min', car: 'any', fee: 2, stay: 'Half day',
    desc: 'One of the oldest cities in Kazakhstan, over 2,000 years old. See the Karakhan and Dauitbek mausoleums, the open-air "Ancient Taraz" archaeological park, and Tekturmas mausoleum on a hill above the Talas River.',
    how: 'All sites are in or near the city centre; walk or take a short taxi ride.',
    season: 'March–November', tips: 'The regional museum has a good collection of Turkic stone statues (balbals).', tags: 'city old town mausoleum silk road ancient museum' },
  { id: 'merke', name: 'Merke Gorge & Turkic Sanctuary', type: 'history', region: 'Zhambyl Region', approx: true,
    lat: 42.7500, lng: 73.2000, hub: 'taraz', km: 170, time: '2.5 h', car: '4x4', fee: 0, stay: '1 day',
    desc: 'High meadows of the Kyrgyz Alatau with dozens of 6th–8th century Turkic stone statues still standing where they were placed, plus mineral springs in the gorge below.',
    how: 'Drive east to Merke town on the Almaty highway, then up the gorge. The sanctuary on the plateau needs a 4x4 or horses.',
    season: 'June–September', tips: 'Go with a local guide — the statues are scattered.', tags: 'ancient turkic statues mountains gorge sacred springs' },

  /* ===== Turkistan Region & Shymkent ===== */
  { id: 'shymqala', name: 'Shymkent Citadel & Old Town', type: 'city', region: 'Shymkent city',
    lat: 42.3170, lng: 69.6000, hub: 'shymkent', km: 2, time: '10 min', car: 'any', fee: 1, stay: '2 hours',
    desc: 'The restored hilltop citadel "Shym Qala" where the city began 2,200 years ago, with views over the old quarter. Below are the pedestrian Arbat, Independence Park and the big bazaars.',
    how: 'In the city centre; walk or taxi.',
    season: 'All year', tips: 'Shymkent is known for the best shashlik and plov in the country.', tags: 'city old town fortress museum bazaar' },
  { id: 'sairamugam', name: 'Sairam-Ugam National Park', type: 'nature', region: 'Turkistan Region',
    lat: 42.2000, lng: 70.3000, hub: 'shymkent', km: 70, time: '1.5 h', car: 'any', fee: 3, stay: '1–2 days',
    desc: 'Western Tian Shan gorges close to Shymkent: the Sairam-Su valley with its glacial lakes, juniper forest and wild tulips. Good hiking with few visitors.',
    how: 'Drive southeast from Shymkent via Lenger to Kaskasu or the Sairam-Su gorge.',
    season: 'May–September', tips: 'Kaskasu village has guesthouses and horse rental.', tags: 'mountains hiking national park lake gorge tian shan' },
  { id: 'akmeshit', name: 'Akmeshit Cave', type: 'nature', region: 'Turkistan Region', approx: true,
    lat: 43.0500, lng: 69.7500, hub: 'shymkent', km: 90, time: '1.5 h', car: 'any', fee: 0, stay: '1 hour',
    desc: 'A huge collapsed cave open to the sky — big enough for a small forest of mulberry trees to grow inside. A sacred place for locals, with its own cool microclimate.',
    how: 'Drive north from Shymkent toward Baidibek district; a staircase leads down into the cave.',
    season: 'April–October', tips: 'Bring a light jacket; it is cool inside even in summer.', tags: 'cave sacred pilgrimage karatau' },
  { id: 'kazygurt', name: 'Kazygurt Mountain', type: 'history', region: 'Turkistan Region',
    lat: 41.7800, lng: 69.4000, hub: 'shymkent', km: 60, time: '1 h 15 min', car: 'any', fee: 0, stay: '2 hours',
    desc: 'The mountain where, in Kazakh legend, Noah\'s Ark came to rest. A stone ship monument, the "Adam and Eve" rocks pilgrims squeeze between, and wide views to Uzbekistan.',
    how: 'Drive south from Shymkent on the Tashkent road to Kazygurt village.',
    season: 'March–November', tips: 'A natural stop if you continue to Tashkent.', tags: 'mountain sacred pilgrimage legend viewpoint' },

  /* ===== Kyzylorda Region ===== */
  { id: 'korkyt', name: 'Korkyt Ata Memorial', type: 'history', region: 'Kyzylorda Region', approx: true,
    lat: 45.5600, lng: 63.9500, hub: 'kyzylorda', km: 190, time: '2.5 h', car: 'any', fee: 1, stay: '1 hour',
    desc: 'A monument of four giant concrete pipes shaped like the kobyz, the instrument of the legendary 9th-century bard Korkyt Ata. When the steppe wind blows, the monument sings.',
    how: 'Beside the Kyzylorda–Aralsk highway near Zhosaly. A natural stop on the way to Baikonur or Aralsk.',
    season: 'March–November', tips: 'There is a small museum and amphitheatre.', tags: 'monument sacred music steppe legend' },
  { id: 'syganak', name: 'Syganak Ruins', type: 'history', region: 'Kyzylorda Region', approx: true,
    lat: 44.1700, lng: 66.9500, hub: 'kyzylorda', km: 180, time: '2.5 h', car: 'any', fee: 0, stay: '1 hour',
    desc: 'The mounds and wall fragments of Syganak, capital of the White Horde and later of the Kazakh Khanate, on the old Silk Road along the Syr Darya.',
    how: 'Southeast from Kyzylorda on the Shymkent highway, near Sunakata village in Zhanakorgan district.',
    season: 'March–May, September–November', tips: 'Little signage; read about the site beforehand.', tags: 'ruins silk road ancient khanate steppe' },
  { id: 'kambash', name: 'Lake Kambash', type: 'nature', region: 'Kyzylorda Region', approx: true,
    lat: 46.1300, lng: 61.8500, hub: 'kyzylorda', km: 380, time: '5 h', car: 'any', fee: 0, stay: '1 day',
    desc: 'A clear, slightly salty lake with sandy beaches in the desert near the Aral Sea — where locals actually swim. Simple holiday camps and fresh fish.',
    how: 'Just off the Kyzylorda–Aralsk highway, about 80 km before Aralsk.',
    season: 'June–August', tips: 'Combine with Aralsk.', tags: 'lake beach swimming desert fishing' },

  /* ===== Mangystau Region ===== */
  { id: 'aktaucity', name: 'Aktau Seafront', type: 'city', region: 'Mangystau Region',
    lat: 43.6400, lng: 51.1500, hub: 'aktau', km: 2, time: '10 min', car: 'any', fee: 0, stay: 'Half day',
    desc: 'A Soviet-planned city on the Caspian cliffs, with no street names — only numbered districts. Walk the Rocky Path along the shore, see the lighthouse on top of an apartment block, and swim from city beaches.',
    how: 'Walk from any central hotel.',
    season: 'May–September', tips: 'Sunset over the Caspian is the daily event.', tags: 'city beach sea caspian soviet architecture' },
  { id: 'fortshevchenko', name: 'Fort Shevchenko', type: 'history', region: 'Mangystau Region',
    lat: 44.5100, lng: 50.2600, hub: 'aktau', km: 130, time: '2 h', car: 'any', fee: 2, stay: '2 hours',
    desc: 'The oldest town in Mangystau, a Russian fort of 1846 where the Ukrainian poet Taras Shevchenko spent seven years in exile. A museum in the commandant\'s garden and old shell-limestone houses.',
    how: 'Good road north from Aktau along the coast.',
    season: 'April–October', tips: 'Continue to the Zhygylgan cliffs nearby.', tags: 'museum fort old town caspian literature' },
  { id: 'zhygylgan', name: 'Zhygylgan — the Fallen Earth', type: 'nature', region: 'Mangystau Region', approx: true,
    lat: 44.5500, lng: 50.8500, hub: 'aktau', km: 150, time: '2.5 h', car: '4x4', fee: 0, stay: '2 hours',
    desc: 'A 10 km-wide bowl where a piece of the plateau collapsed toward the sea, leaving a chaos of giant tilted blocks. Fossil footprints of prehistoric animals are preserved on the slabs.',
    how: 'North coast of the Tupkaragan peninsula, by dirt tracks from the Fort Shevchenko road.',
    season: 'April–May, September–October', tips: 'Go with a driver who knows the track down.', tags: 'canyon desert cliffs caspian geology fossils' },
  { id: 'airakty', name: 'Airakty — Valley of Castles', type: 'nature', region: 'Mangystau Region', approx: true,
    lat: 44.2000, lng: 52.1500, hub: 'aktau', km: 175, time: '3 h', car: '4x4', fee: 0, stay: '2 hours',
    desc: 'A group of table mountains eroded into towers, colonnades and spires that look like ruined castles. Wild mouflon are often seen on the slopes.',
    how: 'Near Shetpe, a few kilometres off the road past Sherkala.',
    season: 'April–May, September–October', tips: 'Best in the last two hours before sunset.', tags: 'desert mountains rock canyon wildlife' },

  /* ===== Atyrau Region ===== */
  { id: 'atyraucity', name: 'Atyrau: Europe–Asia Bridge', type: 'city', region: 'Atyrau Region',
    lat: 47.1050, lng: 51.9200, hub: 'atyrau', km: 2, time: '10 min', car: 'any', fee: 0, stay: '2 hours',
    desc: 'The oil capital, split by the Ural River into a European and an Asian half. Walk the pedestrian bridge between continents, see the Imangali Mosque and the old Zhilgorodok quarter.',
    how: 'In the city centre.',
    season: 'April–October', tips: 'Try local sturgeon and fish dishes.', tags: 'city river ural europe asia mosque' },
  { id: 'inder', name: 'Lake Inder', type: 'nature', region: 'Atyrau Region',
    lat: 48.4700, lng: 52.0000, hub: 'atyrau', km: 180, time: '2.5 h', car: 'any', fee: 0, stay: '2 hours',
    desc: 'A 110 km² salt lake whose surface is a white crust you can walk on, fed by salty springs, beside low gypsum hills full of caves and sinkholes.',
    how: 'Drive north from Atyrau along the Ural to Inderbor town, then 10 km east.',
    season: 'May–September', tips: 'The salt is sharp — wear closed shoes.', tags: 'salt lake desert geology' },
  { id: 'akzhaiyk', name: 'Akzhaiyk Reserve — Ural Delta', type: 'nature', region: 'Atyrau Region', approx: true,
    lat: 46.9500, lng: 51.7500, hub: 'atyrau', km: 40, time: '1 h + boat', car: 'any', fee: 5, stay: '1 day',
    desc: 'The reed-covered delta where the Ural River meets the Caspian: flamingos, pelicans, lotus fields in bloom in July–August, and Caspian seals offshore. Visited by boat.',
    how: 'Arrange a boat trip through the reserve office in Atyrau.',
    season: 'May–September (lotus July–August)', tips: 'Permits and boats must be booked ahead.', tags: 'reserve birdwatching flamingo wildlife delta caspian river' },
  { id: 'akkergeshen', name: 'Akkergeshen Chalk Plateau', type: 'nature', region: 'Atyrau Region', approx: true,
    lat: 47.3111, lng: 54.3889, hub: 'atyrau', km: 300, time: '5 h', car: '4x4', fee: 0, stay: '1 day',
    desc: 'Snow-white chalk cliffs and canyons carved from the bed of an ancient sea, with fossil shells and shark teeth underfoot. Atyrau\'s answer to Mangystau, and almost empty.',
    how: 'East from Atyrau via Kulsary, then desert tracks. Only with a local 4x4 driver.',
    season: 'April–May, September–October', tips: 'No services of any kind.', tags: 'chalk plateau desert canyon fossils' },

  /* ===== West Kazakhstan Region ===== */
  { id: 'shalkarwko', name: 'Lake Shalkar (West Kazakhstan)', type: 'nature', region: 'West Kazakhstan Region',
    lat: 50.5700, lng: 51.7300, hub: 'oral', km: 75, time: '1 h', car: 'any', fee: 0, stay: '1 day',
    desc: 'A big round salt lake in the steppe, called a remnant of the ancient Khvalyn Sea. Warm shallow water, healing mud and two chalk hills on the shore.',
    how: 'Drive south from Oral on the Atyrau road, turning east at the sign.',
    season: 'June–August', tips: 'Holiday camps line the north shore.', tags: 'lake salt beach swimming steppe' },

  /* ===== Aktobe Region ===== */
  { id: 'aktobecity', name: 'Aktobe: Nur Gasyr Mosque', type: 'city', region: 'Aktobe Region',
    lat: 50.2900, lng: 57.1700, hub: 'aktobe', km: 2, time: '10 min', car: 'any', fee: 0, stay: '2 hours',
    desc: 'A relaxed western city: the large Nur Gasyr Mosque, the Orthodox cathedral facing it, a pedestrian boulevard and a good regional museum with meteorite fragments.',
    how: 'In the city centre.',
    season: 'May–September', tips: 'The planetarium is one of the few in Kazakhstan.', tags: 'city mosque museum' },
  { id: 'kargaly', name: 'Kargaly Reservoir', type: 'nature', region: 'Aktobe Region', approx: true,
    lat: 50.6000, lng: 57.5000, hub: 'aktobe', km: 60, time: '1 h', car: 'any', fee: 0, stay: '1 day',
    desc: 'The "Aktobe sea" among low green hills: beaches, fishing and holiday camps where the whole city goes in July.',
    how: 'Drive northeast from Aktobe toward Kargalinskoe.',
    season: 'June–August', tips: 'Weekdays are much calmer.', tags: 'lake reservoir beach swimming fishing' },
  { id: 'irgiz', name: 'Irgiz-Turgai Reserve', type: 'nature', region: 'Aktobe Region', approx: true,
    lat: 48.6000, lng: 61.3000, hub: 'aktobe', km: 450, time: '7 h', car: '4x4', fee: 5, stay: '2 days',
    desc: 'Steppe lakes and semi-desert that shelter the Betpak-Dala saiga antelope herd — one of the last great mammal migrations in Eurasia — and thousands of migrating waterbirds.',
    how: 'Drive to Irgiz on the Aktobe–Aralsk highway; the reserve office there arranges rangers.',
    season: 'May, September', tips: 'Saiga are shy: bring binoculars and patience.', tags: 'reserve wildlife saiga steppe birdwatching lakes' },

  /* ===== Kostanay Region ===== */
  { id: 'kostanaycity', name: 'Kostanay Old Centre', type: 'city', region: 'Kostanay Region',
    lat: 53.2140, lng: 63.6300, hub: 'kostanay', km: 2, time: '10 min', car: 'any', fee: 1, stay: '2 hours',
    desc: 'A green northern city with a pedestrian street of red-brick merchant houses from the 1900s, a riverside park on the Tobol and a regional museum covering the Virgin Lands campaign.',
    how: 'In the city centre.',
    season: 'May–September', tips: 'Kostanay is famous for its bread and dairy.', tags: 'city architecture museum river soviet' },
  { id: 'borovskoe', name: 'Borovskoe Pine Forest & Lakes', type: 'nature', region: 'Kostanay Region', approx: true,
    lat: 53.8000, lng: 64.2000, hub: 'kostanay', km: 90, time: '1.5 h', car: 'any', fee: 0, stay: '1 day',
    desc: 'The Arakaragai relict pine forest with small clear lakes — the local summer escape, with sanatoriums, forest walks and mushrooms in autumn.',
    how: 'Drive northeast from Kostanay to Borovskoy village.',
    season: 'June–September', tips: 'Sosnovy Bor resort area has the best-kept beaches.', tags: 'forest lake swimming resort' },
  { id: 'lisakovsk', name: 'Lisakovsk Museum of Upper Tobol', type: 'history', region: 'Kostanay Region',
    lat: 52.5500, lng: 62.5000, hub: 'kostanay', km: 110, time: '1.5 h', car: 'any', fee: 1, stay: '2 hours',
    desc: 'A small but excellent museum of Bronze Age Andronovo culture, built on decades of local excavations: reconstructed burials, bronze jewellery and costumes of the first steppe horsemen.',
    how: 'Drive or bus southwest from Kostanay to Lisakovsk.',
    season: 'All year', tips: 'Ask about visits to the excavation sites.', tags: 'museum ancient bronze age steppe' },

  /* ===== North Kazakhstan Region ===== */
  { id: 'botai', name: 'Botai Settlement', type: 'history', region: 'North Kazakhstan Region', approx: true,
    lat: 53.3000, lng: 67.6500, hub: 'kokshetau', km: 150, time: '2.5 h', car: 'any', fee: 1, stay: '2 hours',
    desc: 'The place where humans first domesticated the horse, about 5,500 years ago. An open-air museum with reconstructed Botai dwellings stands near the excavation on the Imanburlyk River.',
    how: 'West of Kokshetau via Saumalkol, in Aiyrtau district. Often combined with Imantau and Shalkar lakes.',
    season: 'May–September', tips: 'Check opening days with the Aiyrtau district museum.', tags: 'ancient horse museum steppe archaeology' },
  { id: 'sergeevka', name: 'Sergeev Reservoir', type: 'nature', region: 'North Kazakhstan Region', approx: true,
    lat: 53.8800, lng: 67.4000, hub: 'petropavl', km: 170, time: '2.5 h', car: 'any', fee: 0, stay: '1 day',
    desc: 'A long forest-edged reservoir on the Ishim River, the favourite fishing and camping water of the north.',
    how: 'Drive southwest from Petropavl to Sergeevka town.',
    season: 'June–August', tips: 'Pike and zander fishing all summer.', tags: 'lake reservoir fishing forest river' },

  /* ===== Akmola Region & Astana ===== */
  { id: 'buiratau', name: 'Buiratau National Park (Ereymentau)', type: 'nature', region: 'Akmola Region',
    lat: 51.6200, lng: 73.1000, hub: 'astana', km: 155, time: '2 h', car: 'any', fee: 2, stay: '1 day',
    desc: 'The Ereymentau hills: rounded granite ridges, birch and black-alder groves, and steppe valleys where wild argali sheep and reintroduced maral deer graze. A quiet day out from Astana with marked eco-trails.',
    how: 'Drive or take a train east from Astana to Ereymentau town; the park visitor centre is in town and trailheads are 10–30 km away.',
    season: 'May–September', tips: 'Ask the park office about the argali viewing route and the deer enclosure.', tags: 'national park mountains steppe wildlife hiking forest ereimentau ereymentau' },
  { id: 'zerenda', name: 'Lake Zerenda', type: 'nature', region: 'Akmola Region',
    lat: 52.9100, lng: 69.1500, hub: 'kokshetau', km: 50, time: '45 min', car: 'any', fee: 0, stay: '1 day',
    desc: 'A calm lake ringed by pine forest and granite boulders — like Burabay twenty years ago, without the crowds.',
    how: 'Drive south from Kokshetau to Zerenda village.',
    season: 'June–August', tips: 'Lakeside guesthouses rent boats and bikes.', tags: 'lake forest swimming resort' },
  { id: 'expo', name: 'Nur Alem — EXPO Sphere', type: 'city', region: 'Astana city',
    lat: 51.0890, lng: 71.4160, hub: 'astana', km: 10, time: '20 min', car: 'any', fee: 6, stay: '2 hours',
    desc: 'The largest spherical building in the world, built for EXPO 2017: eight floors of interactive exhibits about future energy, and a glass bridge at the top.',
    how: 'Bus or taxi to the EXPO site in the south of the Left Bank.',
    season: 'All year', tips: 'Closed Mondays.', tags: 'city museum architecture modern astana' },

  /* ===== Karaganda Region ===== */
  { id: 'karagandacity', name: 'Karaganda City Centre', type: 'city', region: 'Karaganda Region',
    lat: 49.8050, lng: 73.0900, hub: 'karaganda', km: 2, time: '10 min', car: 'any', fee: 1, stay: 'Half day',
    desc: 'A coal city built largely by Gulag prisoners and deported peoples. Stalin-era avenues, the Miners\' Palace of Culture, the miner monument and a strong regional museum.',
    how: 'In the city centre.',
    season: 'All year', tips: 'The EcoMuseum shows relics from Baikonur rocket stages and the Polygon.', tags: 'city soviet architecture museum gulag' },
  { id: 'spassk', name: 'Spassk Memorial', type: 'history', region: 'Karaganda Region', approx: true,
    lat: 49.5300, lng: 73.2700, hub: 'karaganda', km: 40, time: '40 min', car: 'any', fee: 0, stay: '1 hour',
    desc: 'A field of monuments placed by many nations at the mass graves of Spassk camp, where thousands of prisoners of war and internees died. Silent and powerful.',
    how: 'Beside the Karaganda–Almaty highway south of the city.',
    season: 'All year', tips: 'Combine with the KarLag Museum.', tags: 'gulag soviet memorial steppe' },
  { id: 'kent', name: 'Kent Mountains & Kyzyl-Kent Palace', type: 'history', region: 'Karaganda Region', approx: true,
    lat: 49.2500, lng: 75.8500, hub: 'karaganda', km: 270, time: '4 h', car: '4x4', fee: 2, stay: '1 day',
    desc: 'A granite massif with pine forest hiding the ruins of a 17th-century Dzungar Buddhist monastery, plus the excavated Bronze Age town of Kent.',
    how: 'From Karkaraly town drive about 50 km southeast on dirt roads.',
    season: 'May–September', tips: 'Arrange a guide through the Karkaraly park office.', tags: 'mountains forest ruins buddhist ancient hiking' },

  /* ===== Ulytau Region ===== */
  { id: 'terekty', name: 'Terekty Aulie Petroglyphs', type: 'history', region: 'Ulytau Region', approx: true,
    lat: 48.2000, lng: 68.6000, hub: 'zhezkazgan', km: 90, time: '1.5 h', car: 'any', fee: 0, stay: '2 hours',
    desc: 'Smooth granite domes covered with Bronze Age carvings, mostly of horses, at a place still revered as holy. A small necropolis and spring stand beside the rocks.',
    how: 'Northeast of Zhezkazgan near Terekty station.',
    season: 'May–September', tips: 'Low morning or evening light makes the carvings visible.', tags: 'petroglyphs ancient sacred bronze age steppe' },

  /* ===== Pavlodar Region ===== */
  { id: 'maraldy', name: 'Maraldy Pink Lake', type: 'nature', region: 'Pavlodar Region', approx: true,
    lat: 52.3300, lng: 77.7800, hub: 'pavlodar', km: 65, time: '1 h', car: 'any', fee: 0, stay: '2 hours',
    desc: 'A salt lake that turns pink in hot weather, with black therapeutic mud on the shore. Locals come to float and coat themselves in mud.',
    how: 'Drive east from Pavlodar toward Sharbakty.',
    season: 'June–August', tips: 'Bring fresh water to rinse off — there are no showers.', tags: 'salt lake pink swimming steppe' },
  { id: 'bogatyr', name: 'Bogatyr Coal Mine Viewpoint, Ekibastuz', type: 'history', region: 'Pavlodar Region', approx: true,
    lat: 51.7200, lng: 75.3700, hub: 'pavlodar', km: 140, time: '2 h', car: 'any', fee: 0, stay: '1 hour',
    desc: 'One of the largest open-pit coal mines on Earth, with a viewing platform over the terraces and house-sized excavators. Nearby stands a power-station chimney 420 m tall — the tallest in the world.',
    how: 'Drive southwest from Pavlodar to Ekibastuz; the viewpoint is north of the town.',
    season: 'All year', tips: 'On the way to Bayanaul.', tags: 'soviet industry viewpoint mine' },

  /* ===== Abai Region ===== */
  { id: 'zhidebay', name: 'Zhidebay — Abai\'s Homeland', type: 'history', region: 'Abai Region', approx: true,
    lat: 49.1200, lng: 79.0000, hub: 'semey', km: 180, time: '2.5 h', car: 'any', fee: 2, stay: '2 hours',
    desc: 'The winter home of the poet Abai in the Shyngystau hills, kept as a museum, with the twin white mausoleums of Abai and Shakarim rising from the empty steppe.',
    how: 'Drive south from Semey toward Karaul village.',
    season: 'May–September', tips: 'Read a few of Abai\'s "Words of Edification" before you go.', tags: 'museum mausoleum literature poet steppe abai' },

  /* ===== East Kazakhstan Region ===== */
  { id: 'oskemencity', name: 'Oskemen: Ethno-Village & Irtysh', type: 'city', region: 'East Kazakhstan Region',
    lat: 49.9500, lng: 82.6100, hub: 'oskemen', km: 2, time: '10 min', car: 'any', fee: 2, stay: 'Half day',
    desc: 'The gateway to the Altai, where the Ulba joins the Irtysh. The Left-Bank park holds an open-air ethnographic village with real houses of the many peoples of the region.',
    how: 'In the city; taxi to the Left-Bank ethno-park.',
    season: 'May–September', tips: 'The regional museum reserve is one of the best outside Almaty and Astana.', tags: 'city museum river irtysh ethnographic' },
  { id: 'akbaur', name: 'Ak-Baur', type: 'history', region: 'East Kazakhstan Region',
    lat: 49.6802, lng: 82.6855, hub: 'oskemen', km: 40, time: '1 h', car: 'any', fee: 1, stay: '2 hours',
    desc: 'A granite grotto with red-ochre Neolithic paintings and a natural hole in its roof, thought to be an ancient observatory and sanctuary about 5,000 years old.',
    how: 'Drive south from Oskemen toward Sagyr village.',
    season: 'May–October', tips: 'A local guide explains the astronomical theories.', tags: 'ancient petroglyphs sacred cave rock' },
  { id: 'bukhtarma', name: 'Bukhtarma Reservoir', type: 'nature', region: 'East Kazakhstan Region',
    lat: 49.6200, lng: 83.5200, hub: 'oskemen', km: 110, time: '2 h', car: 'any', fee: 0, stay: '1–2 days',
    desc: 'The "Bukhtarma sea" on the Irtysh: 500 km of bays between pine-covered hills and blue Altai ridges, with clean warm water and holiday camps.',
    how: 'Drive east from Oskemen via Serebryansk to the Blue Bay (Golubiy Zaliv) area.',
    season: 'July–August', tips: 'Book cabins ahead in high summer.', tags: 'lake reservoir beach swimming altai forest' }
);

/* ---------- Restaurants worth a visit ----------
   Authentic or modern Kazakh and Central Asian food. Links open a Google Maps search.
   Check opening hours before you go; places change quickly.                         */
const RESTAURANTS = {
  almaty: [
    { name: 'Sandyq', note: 'Restaurant-museum of Kazakh cuisine designed with ethnographers: beshbarmak, kazy, a kumys bar and live folk music.' },
    { name: 'Tary', note: 'Casual sister of Sandyq built around steppe grains — a good, lighter Kazakh lunch.' },
    { name: 'Auyl', note: 'Neo-nomad cuisine in the mountains near Medeu, in a striking modern "village". Reserve ahead.' },
    { name: 'Navat', note: 'Colourful Central Asian teahouse chain: plov, lagman, manty. Easy for groups and families.' },
    { name: 'Alasha', note: 'Uzbek-style courtyard restaurant with evening shows; plov and shashlik.' }
  ],
  astana: [
    { name: 'Qazaq Gourmet', note: 'Fine-dining modern Kazakh cuisine; listed in The World\'s 50 Best Discovery.' },
    { name: 'Sandyq Astana', note: 'The capital branch of the Kazakh restaurant-museum.' },
    { name: 'Arnau', note: 'Traditional national dishes; often recommended for a first taste of Kazakh food.' },
    { name: 'Saksaul', note: 'Popular Central Asian restaurant with warm service.' },
    { name: 'Vechnoe Nebo', note: 'Kazakh and other Turkic cuisines with a panoramic city view.' },
    { name: 'Daididau', note: 'Upscale modern interpretation of Kazakh dishes.' }
  ],
  shymkent: [
    { name: 'Kok-Saray', note: 'Long-standing favourite for Uzbek-style food.' },
    { name: 'Erzhan Plov', note: 'Plov cooked in giant traditional kazans — come at lunchtime before it runs out.' },
    { name: 'Kausar', note: 'Local plov chain; quick and cheap.' },
    { name: 'Central (Old) Bazaar food stalls', note: 'Plov, shashlik and lagman at the source.' }
  ],
  turkistan: [
    { name: 'Karavan-Saray complex', note: 'Tourist quarter beside the mausoleum with several national-cuisine restaurants and an evening boat show.' }
  ],
  aktau: [
    { name: 'Tarih', note: 'Modern Kazakh gastronomy reviving old Mangystau recipes.' }
  ],
  atyrau: [
    { name: 'Bozjyra', note: 'Neo-nomadic fine dining with a sturgeon menu, including sturgeon beshbarmak.' },
    { name: 'Aidyn', note: 'Traditional beshbarmak and a signature "fishbarmak".' },
    { name: 'Sarqyt', note: 'National-style restaurant; alcohol-free.' }
  ],
  aktobe: [
    { name: 'Sarqyt', note: 'National-style interior and live music on Kazakh instruments.' }
  ],
  karaganda: [
    { name: 'Rayan', note: 'Traditional Kazakh table: baursaks with kaymak, beshbarmak, kazy and kumys.' },
    { name: 'Bauyrdaq', note: 'Kazakh fast food — kazy burgers and nauryz-kozhe all year.' }
  ],
  kostanay: [
    { name: 'Tumar', note: 'Praised for beshbarmak and baursaks, with live music.' }
  ]
};

const DISHES = 'Dishes to try anywhere: beshbarmak (boiled meat on flat noodles), kazy (horse sausage), kuyrdak (fried offal), baursak (fried dough), manty, lagman, plov, kumys (fermented mare\'s milk) and shubat (camel milk).';

/* ---------- One plan for every oblast ---------- */
PLANS.push(
  { id: 'zhetisu-3', days: 3, title: 'Zhetisu: dunes, a wooden mosque and the wild-apple mountains', start: 'almaty', car: '4x4', flights: 0,
    regions: ['Zhetisu Region'],
    summary: 'Altyn-Emel, Zharkent and on to Taldykorgan.',
    plan: [
      { t: 'Almaty – Altyn-Emel', stops: ['singingdune'], km: 300, d: 'Drive to Basshi, get the permit and visit the Singing Dune. Overnight in Basshi.' },
      { t: 'Aktau Mountains – Zharkent', stops: ['aktaumts', 'zharkent'], km: 260, d: 'Morning in the coloured mountains, then east to the wooden Zharkent Mosque. Overnight in Zharkent.' },
      { t: 'Zharkent – Almaty', stops: [], km: 340, back: true, d: 'Return on the Khorgos motorway. With two more days, continue instead to Taldykorgan for Burkhan-Bulak waterfall.' }
    ] },
  { id: 'zhambyl-2', days: 2, title: 'Zhambyl: ancient Taraz', start: 'taraz', car: 'any', flights: 0,
    regions: ['Zhambyl Region'],
    summary: 'A 2,000-year-old city and the finest Karakhanid tombs.',
    plan: [
      { t: 'Taraz city', stops: ['tarazold', 'aishabibi'], km: 45, back: true, d: 'Ancient Taraz park, Karakhan mausoleum and Tekturmas in the morning; Aisha Bibi and Babaji Khatun at golden hour.' },
      { t: 'Akyrtas and Merke', stops: ['akyrtas', 'merke'], km: 340, back: true, d: 'The red stone blocks of Akyrtas, then Merke gorge. With a 4x4, go up to the Turkic statues on the plateau.' }
    ] },
  { id: 'kyzylorda-3', days: 3, title: 'Kyzylorda: Syr Darya and the Aral Sea', start: 'kyzylorda', car: '4x4', flights: 0,
    regions: ['Kyzylorda Region'],
    summary: 'The singing monument, a desert lake and the vanished sea.',
    plan: [
      { t: 'Kyzylorda – Korkyt Ata – Kambash', stops: ['korkyt', 'kambash'], km: 380, d: 'Follow the Syr Darya northwest. Stop at the Korkyt Ata memorial, swim at Lake Kambash and sleep in a lakeside camp.' },
      { t: 'Aralsk and the old seabed', stops: ['aral'], km: 200, d: 'Aralsk museum and dry harbour, then by jeep to the North Aral shoreline and the fishing villages. Overnight in Aralsk.' },
      { t: 'Aralsk – Kyzylorda', stops: [], km: 450, back: true, d: 'Long drive or overnight train back to Kyzylorda. Baikonur can be added only with a pre-booked permit tour.' }
    ] },
  { id: 'atyrau-2', days: 2, title: 'Atyrau: two continents and a salt lake', start: 'atyrau', car: 'any', flights: 0,
    regions: ['Atyrau Region'],
    summary: 'The Ural River city, Golden Horde ruins and the white crust of Lake Inder.',
    plan: [
      { t: 'Atyrau and the Ural delta', stops: ['atyraucity', 'akzhaiyk'], km: 90, back: true, d: 'Walk from Europe to Asia across the bridge, then a boat trip in the Akzhaiyk reserve (book ahead). Sturgeon dinner.' },
      { t: 'Saraishyk and Lake Inder', stops: ['saraishyk', 'inder'], km: 370, back: true, d: 'North along the Ural to the Saraishyk museum, then on to walk the salt crust of Lake Inder.' }
    ] },
  { id: 'wko-2', days: 2, title: 'West Kazakhstan: old Uralsk and Lake Shalkar', start: 'oral', car: 'any', flights: 0,
    regions: ['West Kazakhstan Region'],
    summary: 'A Cossack town in Europe and a salt lake in the steppe.',
    plan: [
      { t: 'Old Uralsk', stops: ['oral'], km: 15, back: true, d: 'Merchant mansions, the Pugachev house museum, the Kureni quarter and the Ural River embankment.' },
      { t: 'Lake Shalkar', stops: ['shalkarwko'], km: 150, back: true, d: 'Day at the salt lake: swimming, mud and the chalk hills on the shore.' }
    ] },
  { id: 'aktobe-3', days: 3, title: 'Aktobe: city, reservoir and saiga steppe', start: 'aktobe', car: '4x4', flights: 0,
    regions: ['Aktobe Region'],
    summary: 'An easy first day, then a real expedition east.',
    plan: [
      { t: 'Aktobe and Kargaly', stops: ['aktobecity', 'kargaly'], km: 130, back: true, d: 'Mosque, museum and boulevard in the morning; afternoon swim at the Kargaly reservoir.' },
      { t: 'Aktobe – Irgiz', stops: ['irgiz'], km: 450, d: 'Long drive southeast to Irgiz. Evening drive with a ranger to look for saiga. Simple guesthouse.' },
      { t: 'Zhamanshin crater – Aktobe', stops: ['zhamanshin'], km: 520, back: true, d: 'Morning at the meteorite crater north of Irgiz, then the long road back.' }
    ] },
  { id: 'kostanay-2', days: 2, title: 'Kostanay: Bronze Age and the Naurzum steppe', start: 'kostanay', car: 'any', flights: 0,
    regions: ['Kostanay Region'],
    summary: 'Merchant streets, an Andronovo museum and a UNESCO steppe reserve.',
    plan: [
      { t: 'Kostanay and Lisakovsk', stops: ['kostanaycity', 'lisakovsk'], km: 230, back: true, d: 'Morning walk in the old centre, then the Museum of Upper Tobol in Lisakovsk.' },
      { t: 'Naurzum Reserve', stops: ['naurzum'], km: 400, back: true, d: 'Ranger-led route through feather-grass steppe, pine islands and bird lakes. Swap for the Borovskoe pine lakes if you prefer a lazy day.' }
    ] },
  { id: 'nko-2', days: 2, title: 'North Kazakhstan: Petropavl and the first horsemen', start: 'petropavl', car: 'any', flights: 0,
    regions: ['North Kazakhstan Region'],
    summary: 'A Trans-Siberian city, forest lakes and the Botai site.',
    plan: [
      { t: 'Petropavl', stops: ['petropavl'], km: 15, back: true, d: 'Abylai Khan residence, the merchant street and the regional museum.' },
      { t: 'Imantau, Shalkar and Botai', stops: ['imantau', 'botai'], km: 480, d: 'Drive south to the Aiyrtau lakes for a swim and a hill walk, then the Botai open-air museum. End in Kokshetau.',
        move: { to: 'kokshetau', by: 'car', time: '1 h 30 min', end: true } }
    ] },
  { id: 'akmola-3', days: 3, title: 'Akmola: Ereymentau hills, flamingos and Burabay', start: 'astana', car: 'any', flights: 0,
    regions: ['Akmola Region'],
    summary: 'Three very different day-sized landscapes around the capital.',
    plan: [
      { t: 'Buiratau National Park', stops: ['buiratau'], km: 310, back: true, d: 'Day trip east to the Ereymentau hills: eco-trail through birch groves, argali viewing route and the deer enclosure.' },
      { t: 'ALZHIR and Korgalzhyn', stops: ['alzhir', 'korgalzhyn'], km: 280, back: true, d: 'Memorial museum, then flamingo lakes with a reserve guide.' },
      { t: 'Burabay and Zerenda', stops: ['burabay', 'zerenda'], km: 350, d: 'Burabay\'s rocks and lakes in the morning, quiet Lake Zerenda in the afternoon. End in Kokshetau or return to Astana (3 h).',
        move: { to: 'kokshetau', by: 'car', time: '45 min', end: true } }
    ] },
  { id: 'karaganda-3', days: 3, title: 'Karaganda: Gulag memory and granite mountains', start: 'karaganda', car: 'any', flights: 0,
    regions: ['Karaganda Region'],
    summary: 'The Soviet city, its camps, and Karkaraly\'s forest lakes.',
    plan: [
      { t: 'Karaganda, Dolinka and Spassk', stops: ['karagandacity', 'karlag', 'spassk'], km: 170, back: true, d: 'City centre, the KarLag Museum in Dolinka and the Spassk memorial field.' },
      { t: 'Karaganda – Karkaraly', stops: ['karkaraly'], km: 220, d: 'Drive east; afternoon hike to Lake Basseyn. Overnight in Karkaraly.' },
      { t: 'Shaitankol – Karaganda', stops: ['karkaraly'], km: 220, back: true, d: 'Morning hike to Shaitankol, then return. With a 4x4 and an extra day, add the Kent Mountains.' }
    ] },
  { id: 'ulytau-2', days: 2, title: 'Ulytau: heart of the steppe', start: 'zhezkazgan', car: 'any', flights: 0,
    regions: ['Ulytau Region'],
    summary: 'Tombs of khans and the sacred mountains at the centre of Kazakhstan.',
    plan: [
      { t: 'Jochi Khan, Alasha Khan and Terekty Aulie', stops: ['jochi', 'terekty'], km: 250, back: true, d: 'The two great mausoleums on the Kengir, then the horse petroglyphs of Terekty Aulie.' },
      { t: 'Ulytau Mountains', stops: ['ulytau'], km: 260, back: true, d: 'Ulytau village museum, Altynshoky (Timur\'s stone) and a walk to the Aulie-tau viewpoint.' }
    ] },
  { id: 'pavlodar-3', days: 3, title: 'Pavlodar: pink lake, giant mine and Bayanaul', start: 'pavlodar', car: 'any', flights: 0,
    regions: ['Pavlodar Region'],
    summary: 'From the Irtysh to Kazakhstan\'s first national park.',
    plan: [
      { t: 'Pavlodar and Maraldy', stops: ['pavlodar', 'maraldy'], km: 140, back: true, d: 'Mosque and Irtysh embankment, then float in the pink salt lake.' },
      { t: 'Ekibastuz – Bayanaul', stops: ['bogatyr', 'bayanaul'], km: 240, d: 'Look into the Bogatyr coal pit, then drive on to Lake Jasybay. Overnight by the lake.' },
      { t: 'Bayanaul – Pavlodar', stops: ['bayanaul'], km: 220, back: true, d: 'Morning walk to the rock figures and Konyr-Aulie cave, swim, and return.' }
    ] },
  { id: 'abai-2', days: 2, title: 'Abai Region: poets and the Polygon', start: 'semey', car: 'any', flights: 0,
    regions: ['Abai Region'],
    summary: 'Literary Semey and the homeland of Abai.',
    plan: [
      { t: 'Semey', stops: ['semey'], km: 15, back: true, d: 'Dostoevsky house, Abai museum, the old mosques and the "Stronger than Death" memorial.' },
      { t: 'Zhidebay', stops: ['zhidebay'], km: 360, back: true, d: 'Day trip across the Shyngystau steppe to Abai\'s home and mausoleum. The Kurchatov test-site tour can replace this day if booked weeks ahead.' }
    ] },
  { id: 'eko-3', days: 3, title: 'East Kazakhstan without permits', start: 'oskemen', car: 'any', flights: 0,
    regions: ['East Kazakhstan Region'],
    summary: 'The easy side of the Altai: no border zone, no 4x4.',
    plan: [
      { t: 'Oskemen and Ak-Baur', stops: ['oskemencity', 'akbaur'], km: 90, back: true, d: 'Ethno-village and museum, then the Neolithic grotto of Ak-Baur.' },
      { t: 'Sibiny Lakes', stops: ['sibiny'], km: 170, back: true, d: 'Swimming and granite ridge walks at the five lakes.' },
      { t: 'Bukhtarma Reservoir', stops: ['bukhtarma'], km: 220, back: true, d: 'A beach day on the "Bukhtarma sea", or go north to Ridder for taiga hiking.' }
    ] }
);

/* ---------- Extra route information for the plans in data.js ----------
   back: the day ends back in the base city.
   move: change of base city (by flight, train or car) with travel time.  */
(function () {
  const set = (id, day, props) => Object.assign(PLANS.find((p) => p.id === id).plan[day - 1], props);
  ['almaty-1', 'charyn-1', 'astana-1'].forEach((id) => set(id, 1, { back: true }));
  set('kolsai-2', 2, { back: true });
  set('turkistan-2', 2, { back: true });
  set('astana-2', 1, { back: true }); set('astana-2', 2, { back: true });
  set('almaty-3', 3, { back: true });
  set('mangystau-3', 3, { back: true });
  set('south-4', 4, { back: true });
  set('almaty-5', 1, { back: true }); set('almaty-5', 2, { back: true }); set('almaty-5', 5, { back: true });
  set('altai-5', 1, { back: true }); set('altai-5', 5, { back: true });
  set('north-6', 1, { back: true }); set('north-6', 2, { back: true });
  set('north-6', 4, { move: { to: 'karaganda', by: 'car', time: '5 h 30 min', note: 'via Astana on the motorway' } });
  set('north-6', 6, { move: { to: 'astana', by: 'train', time: '3 h', end: true, note: 'or 2 h 30 min by car' } });
  set('best-7', 1, { back: true }); set('best-7', 3, { back: true });
  set('best-7', 4, { move: { to: 'shymkent', by: 'flight', time: '1 h 30 min' } });
  set('best-7', 5, { move: { to: 'astana', by: 'flight', time: '1 h 45 min', end: true, from: 'turkistan', note: 'from Turkistan airport (HSA), 45 min from Sauran' } });
  set('best-7', 6, { back: true }); set('best-7', 7, { back: true });
  set('mangystau-7', 1, { back: true }); set('mangystau-7', 7, { back: true });
})();

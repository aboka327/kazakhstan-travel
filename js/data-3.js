/* ============================================================
   Third content file: detailed sub-points (so trips can be followed
   stop by stop when zoomed in), more places, Cyrillic names for
   photo/video search, and detailed "cluster" trips with schedules.
   ============================================================ */

/* Compact helper: fills in the usual defaults. */
function N(o) {
  PLACES.push(Object.assign({ car: 'any', fee: 0, season: 'May–September', stay: '1–2 hours', tips: '' }, o));
}

/* ===== East Kazakhstan: Katon-Karagay in detail ===== */
N({ id: 'katonvillage', name: 'Katon-Karagay Village', ru: 'Катон-Карагай село', type: 'city', region: 'East Kazakhstan Region',
  lat: 49.17, lng: 85.61, hub: 'oskemen', km: 350, time: '6–7 h', stay: 'Base for 2–4 nights',
  desc: 'The log-house village that serves as the base for the whole national park: park office, homestays, a small museum, maral deer farms and honey sellers, with the snow line of the Altai behind it.',
  how: 'Asphalt road from Oskemen via Altai town and Ulken Naryn. Shared taxis run daily. Border zone: your permit is checked on the way in.',
  tips: 'Register at the park office on arrival and book the antler bath (June–July) a day ahead.', tags: 'village base altai homestay honey maral border permit' });
N({ id: 'berel', name: 'Berel Royal Burial Mounds', ru: 'Берельские курганы', type: 'history', region: 'East Kazakhstan Region', approx: true,
  lat: 49.37, lng: 86.44, hub: 'oskemen', km: 440, time: '8.5 h (1.5 h from Katon-Karagay)', fee: 2,
  desc: 'A valley of Scythian-era kurgans where permafrost preserved a chieftain buried with 13 horses in gold-covered masks and harness. An on-site museum covers one opened mound under glass.',
  how: 'Gravel road east from Katon-Karagay village through Uryl to Berel village.',
  tips: 'The originals are in Astana\'s National Museum; here you see the grave itself.', tags: 'ancient kurgan saka scythian museum altai' });
N({ id: 'yazevoe', name: 'Lake Yazevoe — Belukha Viewpoint', ru: 'озеро Язевое Белуха', type: 'nature', region: 'East Kazakhstan Region', approx: true,
  lat: 49.57, lng: 86.30, hub: 'oskemen', km: 470, time: '10 h (2.5 h from Berel)', car: '4x4', fee: 5, stay: 'Half day',
  desc: 'A still mountain lake at 1,685 m that mirrors both summits of Belukha (4,506 m) on a clear morning — the classic view of the Kazakh Altai. Cedar forest, a ranger post and simple cabins.',
  how: 'Rough forest track from Berel; in wet weather only by UAZ or on horseback.',
  season: 'Late June–early September', tips: 'The mountain is usually clear before 9 am and clouded by noon.', tags: 'lake mountains altai belukha viewpoint hiking' });
N({ id: 'kokkol', name: 'Kokkol Waterfall', ru: 'водопад Кокколь', type: 'nature', region: 'East Kazakhstan Region', approx: true,
  lat: 49.73, lng: 86.55, hub: 'oskemen', km: 490, time: '2 days from Katon-Karagay', car: '4x4', fee: 5, stay: '1 day',
  walk: 'about 4 h on foot or horseback (12 km) from Lake Yazevoe',
  desc: 'The largest waterfall in the Altai: an 80 m wall of water in a cedar gorge below Belukha. Above it lies the ghost village of the Kokkol tungsten mine, abandoned in the 1950s.',
  how: 'From Lake Yazevoe it is a full-day hike or horse ride (about 12 km one way) with a ranger.',
  season: 'July–August', tips: 'Arrange horses at the Yazevoe ranger post the evening before.', tags: 'waterfall altai hiking horse riding gorge' });
N({ id: 'austrianroad', name: 'Austrian Road', ru: 'Австрийская дорога Алтай', type: 'history', region: 'East Kazakhstan Region', approx: true,
  lat: 49.05, lng: 86.02, hub: 'oskemen', km: 400, time: 'Full-day drive', car: '4x4', stay: '1 day',
  desc: 'A 120 km mountain track cut by Austro-Hungarian prisoners of war in 1915, crossing high passes between Katon-Karagay and Lake Markakol. One of the great off-road drives of Central Asia.',
  how: 'Starts south of Katon-Karagay and ends at Urunkhaika on Markakol. Only in a prepared 4x4, in dry weather.',
  season: 'July–September', tips: 'Bridges wash out — ask rangers about the current state before leaving.', tags: 'mountains altai road pass border permit soviet' });
N({ id: 'shekelmes', name: 'Lake Zaysan & Shekelmes Cape', ru: 'озеро Зайсан мыс Шекельмес', type: 'nature', region: 'East Kazakhstan Region', approx: true,
  lat: 47.90, lng: 84.30, hub: 'oskemen', km: 430, time: '7.5 h', car: '4x4', stay: 'Half day',
  desc: 'One of the oldest lakes on the planet, and on its shore a cape of striped red, yellow and blue clays shaped by wind into mushrooms and towers.',
  how: 'Via Kurchum and steppe tracks along the north shore; usually combined with Kiin-Kerish.',
  season: 'May–June, September', tags: 'lake clay canyon desert zaysan badlands' });

/* ===== Almaty city & region ===== */
N({ id: 'republicsq', name: 'Republic Square & Central State Museum', ru: 'Площадь Республики Алматы Центральный музей', type: 'history', region: 'Almaty city',
  lat: 43.236, lng: 76.951, hub: 'almaty', km: 3, time: '10 min', fee: 11, season: 'All year', stay: '2–3 hours',
  desc: 'The city\'s ceremonial square with the Independence Monument topped by the Golden Man, and nearby the Central State Museum — the best introduction to Kazakh history, from Saka gold to yurts.',
  how: 'Walk or taxi; nearest metro Abai.', tips: 'Foreign visitors pay 5,000 ₸ for all halls of the museum (2026); the square itself is free. Museum closed Tuesdays.', tags: 'city museum saka golden man almaty square' });
N({ id: 'arasan', name: 'Arasan Baths', ru: 'бани Арасан Алматы', type: 'city', region: 'Almaty city',
  lat: 43.262, lng: 76.948, hub: 'almaty', km: 3, time: '10 min', fee: 12, season: 'All year', stay: '2–3 hours',
  desc: 'A monumental Soviet-modernist bathhouse of 1982 with Russian, Finnish and Turkish steam rooms and a domed pool hall. The local way to recover after the mountains.',
  how: 'Beside Panfilov Park.', tips: 'Separate men\'s and women\'s sections; buy an oak-leaf broom at the entrance.', tags: 'city soviet architecture bath spa almaty' });
N({ id: 'tuyuksu', name: 'Mynzhylky & Tuyuksu Glacier', ru: 'Мынжилки ледник Туюксу', type: 'nature', region: 'Almaty city', approx: true,
  lat: 43.06, lng: 77.08, hub: 'almaty', km: 25, time: '45 min + 3 h hike', fee: 2, season: 'June–September', stay: '1 day',
  desc: 'A high valley above Shymbulak: the Mynzhylky dam at 3,000 m, a glaciologists\' station, moraine lakes and the tongue of Tuyuksu, the most studied glacier in Central Asia.',
  how: 'Gondola to Shymbulak, then walk the dirt road up the valley (about 6 km to Mynzhylky, 3 km more to the glacier).',
  tips: 'Altitude is felt above 3,000 m — walk slowly and bring a windproof jacket.', tags: 'glacier mountains hiking tian shan almaty' });
N({ id: 'almaarasan', name: 'Alma-Arasan Gorge', ru: 'ущелье Алма-Арасан', type: 'nature', region: 'Almaty city',
  lat: 43.09, lng: 76.91, hub: 'almaty', km: 20, time: '40 min', fee: 2, season: 'April–October', stay: 'Half day',
  desc: 'A forested gorge next to the Big Almaty valley with warm sulphur springs in open-air stone pools and the trailhead for Ayusai waterfalls.',
  how: 'Bus 28 or taxi to the Alma-Arasan park gate, then walk 3 km up the road.', tags: 'gorge hot springs hiking waterfall forest almaty' });
N({ id: 'saty', name: 'Saty Village', ru: 'село Саты Кольсай', type: 'city', region: 'Almaty Region',
  lat: 43.06, lng: 78.41, hub: 'almaty', km: 275, time: '4.5 h', stay: 'Base for 1–2 nights',
  desc: 'The guesthouse village between Kolsai and Kaindy. Home-cooked dinners, banya, horses for hire and UAZ drivers for the Kaindy track.',
  how: 'Asphalt from Almaty via Kokpek and Zhalanash. Shared taxis from Sayakhat bus station.',
  tips: 'Book a guesthouse with dinner and breakfast — there are no restaurants.', tags: 'village base guesthouse kolsai kaindy horses mountains' });
N({ id: 'ashgrove', name: 'Charyn Ash Grove', ru: 'Чарынская ясеневая роща', type: 'nature', region: 'Almaty Region', approx: true,
  lat: 43.57, lng: 79.30, hub: 'almaty', km: 250, time: '4 h', fee: 3,
  desc: 'A relict forest of Sogdian ash that has survived on the Charyn riverbank since before the Ice Age — a cool green surprise in the desert, protected since 1964.',
  how: 'Downstream from the canyon, off the Shonzhy road at Sarytogay.', season: 'April–October', tags: 'forest river relict national park desert' });
N({ id: 'tuzkol', name: 'Lake Tuzkol', ru: 'озеро Тузколь', type: 'nature', region: 'Almaty Region', approx: true,
  lat: 43.01, lng: 79.98, hub: 'almaty', km: 330, time: '5.5 h', stay: 'Half day',
  desc: 'A salt lake at 1,950 m where, at sunrise, the pyramid of Khan Tengri (7,010 m) is reflected in the water. Shepherds\' yurts and total silence.',
  how: 'Via Kegen and Karasaz village, then a dirt road. Border zone — carry your passport.',
  season: 'June–September', tips: 'Camp or stay in a yurt to catch the dawn view.', tags: 'salt lake mountains khan tengri viewpoint yurt' });
N({ id: 'boroldai', name: 'Boroldai Saka Kurgans', ru: 'Боролдайские сакские курганы', type: 'history', region: 'Almaty Region', approx: true,
  lat: 43.34, lng: 76.86, hub: 'almaty', km: 15, time: '30 min', season: 'All year',
  desc: 'An archaeological park on the edge of Almaty with 47 burial mounds of Saka nobility, up to 14 m high, lined along a plateau with a full view of the Tian Shan wall.',
  how: 'Taxi north-west from the centre.', tags: 'ancient kurgan saka park almaty' });

/* ===== Zhetisu ===== */
N({ id: 'besshatyr', name: 'Besshatyr Royal Kurgans', ru: 'курганы Бесшатыр', type: 'history', region: 'Zhetisu Region', approx: true,
  lat: 43.93, lng: 77.93, hub: 'almaty', km: 240, time: '3.5–4 h', fee: 8,
  desc: 'Thirty-one Saka burial mounds of the 6th–4th centuries BC in Altyn-Emel park; the largest is 17 m high and ringed by standing stones.',
  how: 'Western sector of Altyn-Emel, by park track from Basshi (about 60 km).', season: 'April–June, September–October', tags: 'ancient kurgan saka desert national park' });
N({ id: 'taldykorgancity', name: 'Taldykorgan', ru: 'Талдыкорган', type: 'city', region: 'Zhetisu Region',
  lat: 45.015, lng: 78.37, hub: 'taldykorgan', km: 2, time: '10 min', season: 'All year', stay: 'Half day',
  desc: 'The quiet, green regional capital on the Karatal River: a central park, the Zhansugurov literary museum and a good regional museum. Base for the Zhongar-Alatau.',
  how: 'Flights from Astana; 3.5 h by motorway from Almaty.', tags: 'city museum park' });
N({ id: 'kapalarasan', name: 'Kapal-Arasan Springs', ru: 'Капал-Арасан', type: 'nature', region: 'Zhetisu Region', approx: true,
  lat: 45.14, lng: 79.03, hub: 'taldykorgan', km: 90, time: '1.5 h', fee: 5, season: 'All year', stay: 'Half day',
  desc: 'A mineral-spring spa in the foothills, used since the 1880s. Nearby is the Tamshybulak "weeping" spring that drips from a mossy rock.',
  how: 'Drive east from Taldykorgan toward Kapal village.', tags: 'hot springs spa mountains' });

/* ===== Zhambyl ===== */
N({ id: 'bilikol', name: 'Lake Bilikol', ru: 'озеро Биликоль', type: 'nature', region: 'Zhambyl Region', approx: true,
  lat: 43.07, lng: 70.70, hub: 'taraz', km: 70, time: '1 h', stay: 'Half day',
  desc: 'A reed-fringed steppe lake under the Karatau ridge, loved by anglers and, in migration season, crowded with pelicans, swans and herons.',
  how: 'Drive north-west from Taraz toward Zhanatas.', season: 'April–October', tags: 'lake birdwatching fishing steppe' });

/* ===== Turkistan Region ===== */
N({ id: 'karavansaray', name: 'Turkistan Karavan-Saray', ru: 'Караван-сарай Туркестан', type: 'city', region: 'Turkistan Region',
  lat: 43.292, lng: 68.262, hub: 'turkistan', km: 1, time: '5 min', season: 'All year', stay: 'Evening',
  desc: 'A new tourist quarter in oriental style beside the mausoleum: canals with boats, bazaar streets, restaurants, a flying-theatre show and an evening water performance.',
  how: 'Ten minutes on foot from the Yasawi Mausoleum.', tips: 'Come after dark when the mausoleum and canals are lit.', tags: 'city bazaar architecture silk road evening' });
N({ id: 'ukasha', name: 'Ukasha-Ata Well', ru: 'Укаша-ата', type: 'history', region: 'Turkistan Region', approx: true,
  lat: 43.65, lng: 68.75, hub: 'turkistan', km: 55, time: '1 h',
  desc: 'A 21 m-long tomb of a companion of the Prophet and, on a hill above, a deep rock well where pilgrims lower a bucket: tradition says not everyone draws water.',
  how: 'Drive north of Turkistan toward the Karatau foothills.', season: 'March–November', tags: 'sacred pilgrimage mausoleum karatau' });
N({ id: 'domalakana', name: 'Domalak-Ana Mausoleum', ru: 'мавзолей Домалак-ана', type: 'history', region: 'Turkistan Region', approx: true,
  lat: 43.13, lng: 69.52, hub: 'shymkent', km: 110, time: '1.5 h',
  desc: 'A white mausoleum in the Karatau hills to a woman revered as the mother of several Kazakh tribes. Visited together with the nearby Baidibek-Ata complex.',
  how: 'North from Shymkent toward Shayan.', season: 'March–November', tags: 'sacred pilgrimage mausoleum karatau' });
N({ id: 'zhabagly', name: 'Zhabagly Village', ru: 'село Жабаглы Аксу-Жабаглы', type: 'city', region: 'Turkistan Region',
  lat: 42.43, lng: 70.48, hub: 'shymkent', km: 95, time: '1.5 h', stay: 'Base for 1–3 nights',
  desc: 'The gateway village of Aksu-Zhabagly reserve, with the reserve office and museum and several family guesthouses long used to birdwatchers and botanists.',
  how: 'Train or car to Tulkibas, then 20 minutes by taxi.', tips: 'Guesthouses arrange rangers, horses, jeeps and packed lunches.', tags: 'village base guesthouse reserve birdwatching' });
N({ id: 'aksucanyon', name: 'Aksu Canyon Rim', ru: 'каньон Аксу Аксу-Жабаглы', type: 'nature', region: 'Turkistan Region', approx: true,
  lat: 42.33, lng: 70.40, hub: 'shymkent', km: 120, time: '2.5 h', car: '4x4', fee: 8, stay: 'Half day',
  desc: 'A sudden 500 m-deep, 15 km-long slot in the foothills with the white Aksu River at the bottom and griffon vultures circling at eye level.',
  how: 'From Zhabagly village by jeep with a reserve ranger (about 1.5 h).', season: 'April–October', tags: 'canyon reserve viewpoint birdwatching tian shan' });

/* ===== Kyzylorda ===== */
N({ id: 'kyzylordacity', name: 'Kyzylorda', ru: 'Кызылорда', type: 'city', region: 'Kyzylorda Region',
  lat: 44.85, lng: 65.50, hub: 'kyzylorda', km: 2, time: '10 min', season: 'March–November', stay: 'Half day',
  desc: 'The first capital of Soviet Kazakhstan (1925–29), on the Syr Darya: an old railway station, the regional museum, the Korkyt Ata monument and a riverside promenade.',
  how: 'Flights and trains from Almaty and Astana.', tags: 'city museum river soviet' });
N({ id: 'zhankent', name: 'Zhankent Ruins', ru: 'городище Жанкент', type: 'history', region: 'Kyzylorda Region', approx: true,
  lat: 45.60, lng: 61.90, hub: 'kyzylorda', km: 400, time: '5.5 h',
  desc: 'The clay walls of Yangikent, 10th-century capital of the Oghuz Turks, in the old Syr Darya delta near Kazaly.',
  how: 'Off the Kyzylorda–Aralsk highway south-west of Kazaly.', season: 'March–May, September–November', tags: 'ruins ancient silk road steppe' });

/* ===== Mangystau ===== */
N({ id: 'kyzylkup', name: 'Kyzylkup — "Tiramisu" Hills', ru: 'урочище Кызылкуп', type: 'nature', region: 'Mangystau Region', approx: true,
  lat: 43.87, lng: 53.37, hub: 'aktau', km: 230, time: '4 h', car: '4x4',
  desc: 'Rounded hills banded in cream, pink and chocolate-brown clay that look exactly like layered dessert.',
  how: 'Desert tracks east of the Shetpe–Zhanaozen road; on the way to Bozzhyra.', season: 'April–May, September–October', tags: 'desert clay canyon badlands ustyurt' });
N({ id: 'bokty', name: 'Bokty Mountain', ru: 'гора Бокты', type: 'nature', region: 'Mangystau Region', approx: true,
  lat: 43.55, lng: 53.55, hub: 'aktau', km: 260, time: '4.5 h', car: '4x4',
  desc: 'A perfectly layered table mountain standing alone on the plain — the one printed on the 1,000-tenge note.',
  how: 'Tracks between Kyzylkup and Bozzhyra.', season: 'April–May, September–October', tips: 'Sunset turns the layers gold and violet.', tags: 'desert mountain ustyurt viewpoint' });
N({ id: 'shopanata', name: 'Shopan-Ata Underground Mosque', ru: 'Шопан-ата подземная мечеть', type: 'history', region: 'Mangystau Region', approx: true,
  lat: 43.55, lng: 53.40, hub: 'aktau', km: 210, time: '3.5 h',
  desc: 'The oldest rock-cut mosque in Mangystau (12th–13th century) beside a huge necropolis. Pilgrims always stop here before continuing to Beket-Ata.',
  how: 'On the road from Zhanaozen toward Beket-Ata.', season: 'March–November', tags: 'mosque cave sacred pilgrimage sufi necropolis' });
N({ id: 'sultanepe', name: 'Sultan-Epe & Kapamsay Canyon', ru: 'Султан-эпе Капамсай', type: 'history', region: 'Mangystau Region', approx: true,
  lat: 44.45, lng: 51.05, hub: 'aktau', km: 130, time: '2.5 h', car: '4x4',
  desc: 'An underground mosque of the patron saint of sailors, lit through holes in the roof, at the head of the white-walled Kapamsay canyon.',
  how: 'Tracks off the Aktau–Taushyk road, close to Shakpak-Ata.', season: 'April–May, September–October', tags: 'mosque cave sacred canyon necropolis' });
N({ id: 'saura', name: 'Saura Canyon & Turtle Lake', ru: 'каньон Саура', type: 'nature', region: 'Mangystau Region', approx: true,
  lat: 44.25, lng: 50.85, hub: 'aktau', km: 95, time: '1.5 h', car: '4x4',
  desc: 'A short canyon running to the sea with a freshwater pool full of marsh turtles, and rocky Caspian beaches below.',
  how: 'North along the coast road, then a track to the shore.', season: 'May–September', tags: 'canyon lake beach caspian wildlife' });
N({ id: 'bluebay', name: 'Blue Bay (Golubaya Bukhta)', ru: 'Голубая бухта Мангистау', type: 'nature', region: 'Mangystau Region', approx: true,
  lat: 44.20, lng: 50.90, hub: 'aktau', km: 85, time: '1.5 h', car: '4x4', stay: 'Half day',
  desc: 'The clearest water on the Kazakh Caspian: a turquoise cove under white limestone cliffs with a sandy beach. No facilities — bring everything.',
  how: 'North of Aktau by coast road and dirt track.', season: 'June–September', tags: 'beach caspian swimming cliffs' });
N({ id: 'tamshaly', name: 'Tamshaly Oasis', ru: 'Тамшалы', type: 'nature', region: 'Mangystau Region', approx: true,
  lat: 44.47, lng: 50.67, hub: 'aktau', km: 135, time: '3 h', car: '4x4',
  desc: 'A hidden canyon where spring water drips like rain from an overhanging rock into a pool shaded by mulberry trees.',
  how: 'Tupkaragan peninsula, by track from the Fort Shevchenko road.', season: 'April–October', tags: 'canyon springs oasis caspian' });
N({ id: 'kenderli', name: 'Kenderli Beach', ru: 'Кендерли', type: 'nature', region: 'Mangystau Region', approx: true,
  lat: 42.75, lng: 52.60, hub: 'aktau', km: 220, time: '3 h', stay: '1–2 days',
  desc: 'A shallow, warm bay with long white sand near the Turkmen border — the best swimming beach in the country.',
  how: 'South from Aktau via Zhanaozen.', season: 'June–September', tags: 'beach caspian swimming resort' });

/* ===== Aktobe, Kostanay, North Kazakhstan ===== */
N({ id: 'mugalzhar', name: 'Mugalzhar Hills', ru: 'Мугалжары', type: 'nature', region: 'Aktobe Region', approx: true,
  lat: 48.60, lng: 58.55, hub: 'aktobe', km: 230, time: '3.5 h', stay: '1 day',
  desc: 'The southern end of the Ural Mountains: low rocky ridges, birch groves in the valleys and springs, with Big Boktybai (657 m) as the summit.',
  how: 'South from Aktobe via Kandyagash to the Emba area.', tags: 'mountains steppe hiking ural' });
N({ id: 'rudny', name: 'Sokolov Iron-Ore Pit, Rudny', ru: 'Соколовский карьер Рудный', type: 'history', region: 'Kostanay Region', approx: true,
  lat: 52.97, lng: 63.12, hub: 'kostanay', km: 50, time: '45 min', season: 'All year',
  desc: 'A viewing point over an open-pit mine more than 500 m deep, found in 1949 when a pilot noticed his compass going wild.',
  how: 'Drive south-west from Kostanay to Rudny.', tags: 'soviet industry mine viewpoint' });
N({ id: 'syrymbet', name: 'Syrymbet — Shokan Ualikhanov Estate', ru: 'Сырымбет усадьба Айганым', type: 'history', region: 'North Kazakhstan Region', approx: true,
  lat: 53.43, lng: 67.93, hub: 'kokshetau', km: 130, time: '2 h', fee: 1,
  desc: 'The rebuilt wooden estate of Aiganym, grandmother of the explorer and scholar Shokan Ualikhanov, on a forested hillside — a rare example of a 19th-century Kazakh noble home.',
  how: 'West of Kokshetau via Saumalkol.', tags: 'museum architecture khan literature forest' });

/* ===== Akmola & Astana ===== */
N({ id: 'zhumbaktas', name: 'Okzhetpes & Zhumbaktas Rocks', ru: 'Окжетпес Жумбактас Бурабай', type: 'nature', region: 'Akmola Region',
  lat: 53.093, lng: 70.262, hub: 'astana', km: 255, time: '3 h', fee: 2,
  desc: 'The emblem of Burabay: the "Sphinx" rock rising from the Blue Bay of Lake Borovoe beneath the 300 m Okzhetpes cliff. Rent a rowing boat to circle the rock.',
  how: 'From Burabay village walk or drive 5 km along the lake to the Blue Bay.', tags: 'lake rock boat burabay viewpoint legend' });
N({ id: 'bolektau', name: 'Bolektau Viewpoint', ru: 'гора Болектау Бурабай', type: 'nature', region: 'Akmola Region',
  lat: 53.078, lng: 70.290, hub: 'astana', km: 250, time: '3 h', fee: 2,
  desc: 'An easy 30-minute climb to the classic panorama: Lake Borovoe on one side, Big Chebachye on the other, with a strip of pine forest between.',
  how: 'Trail starts at the edge of Burabay village.', tips: 'Best an hour before sunset.', tags: 'viewpoint hiking lake forest burabay' });
N({ id: 'abylaiclearing', name: 'Abylai Khan\'s Clearing', ru: 'Поляна Абылай хана Бурабай', type: 'history', region: 'Akmola Region',
  lat: 53.088, lng: 70.245, hub: 'astana', km: 256, time: '3 h', fee: 2,
  desc: 'A forest glade under Mount Kokshe where Abylai Khan held councils in the 18th century, marked by a tall stele and a granite "throne". The trail to Kokshetau peak (947 m) starts here.',
  how: 'Beyond the Blue Bay; a small museum stands at the entrance.', tags: 'khan monument forest hiking burabay' });
N({ id: 'shchuchye', name: 'Lake Shchuchye', ru: 'озеро Щучье Щучинск', type: 'nature', region: 'Akmola Region',
  lat: 52.99, lng: 70.22, hub: 'astana', km: 235, time: '2.5 h', stay: 'Half day',
  desc: 'The deepest and clearest lake of the Burabay group, wrapped in pine forest, with the national ski-jump complex on its shore.',
  how: 'Next to Shchuchinsk town and the Burabay railway station.', tags: 'lake forest swimming ski burabay' });
N({ id: 'kokshetaucity', name: 'Kokshetau', ru: 'Кокшетау', type: 'city', region: 'Akmola Region',
  lat: 53.285, lng: 69.39, hub: 'kokshetau', km: 2, time: '10 min', stay: 'Half day',
  desc: 'A calm northern city between lake and hills: old wooden merchant houses, a history museum and Bukpa hill for the view over Lake Kopa.',
  how: 'Fast train from Astana (about 3.5 h) or flights.', tags: 'city museum lake architecture' });
N({ id: 'sandyktau', name: 'Sandyktau Hills', ru: 'Сандыктау', type: 'nature', region: 'Akmola Region', approx: true,
  lat: 52.50, lng: 68.90, hub: 'kokshetau', km: 110, time: '1.5 h', stay: '1 day',
  desc: 'Pine-covered granite hills with hidden villages — an unvisited corner sometimes called the "little Switzerland" of Akmola, with walking trails and a forest sanatorium.',
  how: 'South-west from Kokshetau toward Balkashino.', tags: 'mountains forest hiking' });
N({ id: 'pyramid', name: 'Palace of Peace & Reconciliation', ru: 'Дворец мира и согласия Астана', type: 'city', region: 'Astana city',
  lat: 51.123, lng: 71.464, hub: 'astana', km: 6, time: '15 min', fee: 4, season: 'All year', stay: '1 hour',
  desc: 'Norman Foster\'s 62 m glass pyramid built for the Congress of World Religions, with an opera hall in the base and a stained-glass apex filled with painted doves.',
  how: 'On the Right Bank side of the presidential axis; guided tours leave every half hour.', tags: 'city architecture modern astana' });
N({ id: 'grandmosque', name: 'Astana Grand Mosque', ru: 'Главная мечеть Астаны', type: 'history', region: 'Astana city', approx: true,
  lat: 51.08, lng: 71.42, hub: 'astana', km: 11, time: '25 min', season: 'All year', stay: '1 hour',
  desc: 'Opened in 2022, the largest mosque in Central Asia: a 90 m main dome, four 130 m minarets and a vast blue hand-woven carpet.',
  how: 'Taxi to the south of the Left Bank, near EXPO.', tips: 'Free entry; robes and scarves are lent at the door.', tags: 'mosque sacred architecture modern astana' });

/* ===== Karaganda, Ulytau, Pavlodar, Abai ===== */
N({ id: 'shaitankol', name: 'Shaitankol & Basseyn Lakes', ru: 'озеро Шайтанколь Каркаралы', type: 'nature', region: 'Karaganda Region', approx: true,
  lat: 49.37, lng: 75.42, hub: 'karaganda', km: 225, time: '3 h + 2 h hike', fee: 2, stay: 'Half day',
  desc: 'Two tiny lakes cupped in granite high above Karkaraly: "Devil\'s Lake", wrapped in legends, and Basseyn, a natural rock pool on a summit.',
  how: 'Marked trail from the Karkaraly park gate, 5 km each way with a steady climb.', tags: 'lake mountains hiking forest legend' });
N({ id: 'begazy', name: 'Begazy Necropolis', ru: 'некрополь Бегазы', type: 'history', region: 'Karaganda Region', approx: true,
  lat: 48.75, lng: 75.00, hub: 'balkhash', km: 230, time: '4 h', car: '4x4',
  desc: 'Megalithic tombs of Bronze Age chieftains built from granite slabs weighing several tonnes — the site that gave its name to the Begazy-Dandybai culture.',
  how: 'North of Balkhash via Aktogay village, then steppe tracks.', tags: 'ancient bronze age megalith steppe' });
N({ id: 'zhezkazgancity', name: 'Zhezkazgan', ru: 'Жезказган', type: 'city', region: 'Ulytau Region',
  lat: 47.78, lng: 67.71, hub: 'zhezkazgan', km: 2, time: '10 min', stay: 'Half day',
  desc: 'A copper city in the desert where Soyuz crews are met after landing. The museum of mining and smelting and the Kengir reservoir beach fill a spare afternoon.',
  how: 'Flights from Astana and Almaty; overnight train from Karaganda.', tags: 'city museum soviet space industry' });
N({ id: 'jasybay', name: 'Lake Jasybay', ru: 'озеро Жасыбай Баянаул', type: 'nature', region: 'Pavlodar Region', approx: true,
  lat: 50.84, lng: 75.57, hub: 'pavlodar', km: 230, time: '3 h', fee: 2, stay: '1 day',
  desc: 'The prettiest of Bayanaul\'s lakes: clear warm water in a bowl of forested granite, with two sandy beaches and most of the park\'s guesthouses.',
  how: 'From Bayanaul village over a short pass with a viewpoint.', season: 'June–August', tags: 'lake beach swimming forest bayanaul' });
N({ id: 'konyraulie', name: 'Konyr-Aulie Cave, Bayanaul', ru: 'пещера Коныр-Аулие Баянаул', type: 'history', region: 'Pavlodar Region', approx: true,
  lat: 50.82, lng: 75.63, hub: 'pavlodar', km: 225, time: '3 h + 40 min climb', fee: 2,
  desc: 'A sacred cave reached by a long wooden stairway through the forest; inside is a stone bowl of cold water believed to grant wishes.',
  how: 'Trailhead on the road between Bayanaul village and Jasybay.', tags: 'cave sacred pilgrimage forest bayanaul' });
N({ id: 'kempirtas', name: 'Kempirtas — "Baba Yaga" Rock', ru: 'Кемпиртас Баянаул', type: 'nature', region: 'Pavlodar Region', approx: true,
  lat: 50.80, lng: 75.72, hub: 'pavlodar', km: 222, time: '3 h',
  desc: 'A weathered granite outcrop with the unmistakable profile of an old witch, the best known of Bayanaul\'s stone figures.',
  how: 'Beside the road to Lake Toraigyr.', tags: 'rock mountains legend bayanaul' });
N({ id: 'gusiny', name: 'Goose Flight Fossil Site', ru: 'Гусиный перелёт Павлодар', type: 'history', region: 'Pavlodar Region', approx: true,
  lat: 52.30, lng: 76.93, hub: 'pavlodar', km: 3, time: '10 min',
  desc: 'A cliff on the Irtysh inside the city where bones of hipparions, sabre-toothed cats and ancient giraffes from 7 million years ago were found; now an open-air park with life-size models.',
  how: 'On the river embankment.', tags: 'museum ancient fossils river park' });
N({ id: 'kozykorpesh', name: 'Kozy Korpesh & Bayan Sulu Mausoleum', ru: 'мавзолей Козы Корпеш и Баян сулу', type: 'history', region: 'Abai Region', approx: true,
  lat: 46.87, lng: 79.97, hub: 'semey', km: 420, time: '6 h',
  desc: 'A slender stone tower over a thousand years old, tied to the Kazakh "Romeo and Juliet" legend. It stands alone in the steppe by the Ayagoz River.',
  how: 'Near Tansyk station on the Semey–Almaty road and railway, south of Ayagoz.', tags: 'mausoleum ancient legend steppe sacred' });
N({ id: 'konyrabai', name: 'Konyr-Aulie Cave, Abai Region', ru: 'пещера Коныр-Аулие Абайская область', type: 'nature', region: 'Abai Region', approx: true,
  lat: 49.33, lng: 79.57, hub: 'semey', km: 140, time: '2.5 h', fee: 1,
  desc: 'A limestone cave in the Shyngystau hills with an underground lake you cross by boat.',
  how: 'South from Semey toward Karaul, turning east near Tokhtamys.', tags: 'cave lake sacred steppe' });

/* ---------- Cyrillic names for the older places (used for photo and video search) ---------- */
(function () {
  const RU = {
    panfilov: 'Вознесенский собор Алматы', koktobe: 'Кок-Тобе', medeu: 'Медеу Шымбулак', bao: 'Большое Алматинское озеро',
    charyn: 'Чарынский каньон', kolsai: 'Кольсайские озёра', kaindy: 'озеро Каинды', issyk: 'озеро Иссык', turgen: 'Тургеньское ущелье Асы',
    tamgaly: 'Тамгалы петроглифы', tamgalytas: 'Тамгалы-Тас', singingdune: 'Поющий бархан Алтын-Эмель', aktaumts: 'горы Актау Алтын-Эмель',
    burkhan: 'водопад Бурхан-Булак', alakol: 'озеро Алаколь', aishabibi: 'мавзолей Айша-Биби', akyrtas: 'Акыртас', yasawi: 'мавзолей Ходжи Ахмеда Ясави',
    otrar: 'Отрар Арыстан-Баб', sauran: 'городище Сауран', aksuzhabagly: 'Аксу-Жабаглы', sairam: 'Сайрам', baikonur: 'Байконур космодром',
    aral: 'Аральск Аральское море', bozzhyra: 'Бозжыра', beketata: 'Бекет-ата', sherkala: 'гора Шеркала', torysh: 'долина шаров Торыш',
    tuzbair: 'сор Тузбаир', karagiye: 'впадина Карагие', shakpakata: 'Шакпак-ата', saraishyk: 'Сарайшык', oral: 'Уральск',
    bokeyorda: 'Бокей Орда музей', aktolagai: 'Актолагай', zhamanshin: 'кратер Жаманшин', naurzum: 'Наурзумский заповедник', petropavl: 'Петропавловск',
    imantau: 'озеро Имантау Шалкар', baiterek: 'Байтерек Астана', natmuseum: 'Национальный музей Казахстана Астана', alzhir: 'АЛЖИР музей',
    korgalzhyn: 'Коргалжынский заповедник', burabay: 'Бурабай Боровое', karlag: 'музей Карлаг Долинка', karkaraly: 'Каркаралинский национальный парк',
    balkhash: 'озеро Балхаш', bektauata: 'Бектау-Ата', jochi: 'мавзолей Жошы хана', ulytau: 'Улытау', bayanaul: 'Баянаул', pavlodar: 'мечеть Машхур Жусупа Павлодар',
    semey: 'Семей', polygon: 'Семипалатинский полигон Курчатов', sibiny: 'Сибинские озёра', ridder: 'Риддер Западный Алтай', kiinkerish: 'Киин-Кериш',
    markakol: 'озеро Маркаколь', katon: 'Рахмановские ключи Катон-Карагай',
    kokzhailau: 'Кок-Жайляу', butakovka: 'Бутаковский водопад', ushkonyr: 'Ушконыр', kapshagay: 'Капшагай Конаев', bartogay: 'Бартогай',
    blackcanyon: 'Чёрный каньон Чарын', zharkent: 'Жаркентская мечеть', zhasylkol: 'озеро Жасылколь Жонгар-Алатау', tarazold: 'Тараз мавзолей Карахана',
    merke: 'Мерке святилище', shymqala: 'Шымкент цитадель', sairamugam: 'Сайрам-Угам', akmeshit: 'пещера Акмешит', kazygurt: 'Казыгурт',
    korkyt: 'Коркыт-ата мемориал', syganak: 'Сыганак городище', kambash: 'озеро Камбаш', aktaucity: 'Актау набережная', fortshevchenko: 'Форт-Шевченко',
    zhygylgan: 'Жыгылган', airakty: 'Айракты', atyraucity: 'Атырау', inder: 'озеро Индер', akzhaiyk: 'Акжайык резерват', akkergeshen: 'Аккегершин',
    shalkarwko: 'озеро Шалкар ЗКО', aktobecity: 'Актобе мечеть Нур Гасыр', kargaly: 'Каргалинское водохранилище', irgiz: 'Иргиз-Тургайский резерват',
    kostanaycity: 'Костанай', borovskoe: 'Боровское Костанайская область', lisakovsk: 'Лисаковск музей', botai: 'Ботай', sergeevka: 'Сергеевское водохранилище',
    buiratau: 'Буйратау Ерейментау', zerenda: 'озеро Зеренда', expo: 'Нур Алем ЭКСПО', karagandacity: 'Караганда', spassk: 'Спасск мемориал',
    kent: 'Кент Кызыл-Кент', terekty: 'Теректы Аулие', maraldy: 'озеро Маралды', bogatyr: 'разрез Богатырь Экибастуз', zhidebay: 'Жидебай',
    oskemencity: 'Усть-Каменогорск', akbaur: 'Ак-Баур', bukhtarma: 'Бухтарминское водохранилище'
  };
  PLACES.forEach((p) => { if (!p.ru && RU[p.id]) p.ru = RU[p.id]; });
})();

/* ---------- Trip kinds: country-wide, one per oblast, or one cluster of places ---------- */
PLANS.forEach((pl) => {
  pl.kind = ['best-7', 'north-6'].includes(pl.id) ? 'country'
    : /^(zhetisu|zhambyl|kyzylorda|atyrau|wko|aktobe|kostanay|nko|akmola|karaganda|ulytau|pavlodar|abai|eko)-/.test(pl.id) || ['almaty-5', 'mangystau-7', 'south-4'].includes(pl.id) ? 'oblast'
    : 'cluster';
});

/* ---------- Altai plan rewritten in detail ---------- */
Object.assign(PLANS.find((p) => p.id === 'altai-5'), {
  title: 'Kazakh Altai: Katon-Karagay and Belukha views',
  summary: 'Three full days inside Katon-Karagay National Park: Scythian kurgans, a mirror lake under Belukha, hot springs and the biggest waterfall in the Altai. Border permit needed.',
  plan: [
    { t: 'Oskemen – Sibiny Lakes – Oskemen', stops: ['oskemencity', 'sibiny'], km: 170, back: true,
      d: 'Arrival day: collect the border permit from your operator, see the ethno-village, then swim at the Sibiny Lakes.',
      sched: ['Morning: land in Oskemen, pick up permits and food supplies; Left-Bank ethno-village (1.5 h).',
        '14:00 drive to the Sibiny Lakes (1.5 h); swim in lake 3 and walk the granite ridge between lakes 3 and 4 (1 h).',
        '19:00 back in Oskemen; early night — tomorrow is a long drive.'] },
    { t: 'Oskemen – Bukhtarma – Katon-Karagay', stops: ['bukhtarma', 'katonvillage'], km: 360,
      d: 'A full day on the road with the scenery improving every hour.',
      sched: ['07:00 leave Oskemen; 09:30 coffee and a swim stop on the Bukhtarma reservoir near Serebryansk.',
        '13:00 lunch in Ulken Naryn (lagman and manty in roadside cafés).',
        '15:00 border-zone checkpoint — passports and permits. 16:30 arrive in Katon-Karagay village.',
        'Evening: park office registration, village walk to the wooden mosque and museum, banya and dinner at the homestay.'] },
    { t: 'Berel kurgans – Lake Yazevoe', stops: ['berel', 'yazevoe'], km: 130,
      d: 'Into the heart of the park: Scythian tombs, then a forest track to the lake under Belukha.',
      sched: ['08:00 drive east through Uryl (1.5 h) with a stop at a maral deer farm.',
        '10:00 Berel: museum over Kurgan 11 and a walk among the mounds (1.5 h).',
        '12:30 picnic, then 2.5 h by 4x4 or UAZ up the forest track to Lake Yazevoe.',
        'Evening: walk the lakeshore trail (3 km), dinner at the ranger cabins. Night at the lake.'] },
    { t: 'Kokkol Waterfall – Rakhmanov Springs', stops: ['kokkol', 'katon'], km: 60,
      d: 'The best day: Belukha at dawn, the waterfall, and a hot soak.',
      sched: ['06:00 sunrise reflection of Belukha in Yazevoe — clear in the early morning only.',
        '07:30 hike or ride with a ranger to Kokkol Waterfall (about 12 km, 4 h); lunch at the falls; optional 1 h more to the abandoned Kokkol mine.',
        '15:00 return to the vehicles and drive to the Rakhmanov Springs (2 h).',
        'Evening: radon hot pools (37–42 °C) and a walk to Lake Rakhmanov. Night at the springs resort.'] },
    { t: 'Rakhmanov Springs – Oskemen', stops: ['katonvillage'], km: 480, back: true,
      d: 'A very long return; split it with a night in Katon-Karagay if you have a sixth day.',
      sched: ['06:30 leave the springs; 09:30 honey and herbal-tea shopping in Katon-Karagay village.',
        '13:00 lunch in Ulken Naryn; 19:00 arrive in Oskemen.'] }
  ]
});

/* ---------- New detailed cluster trips ---------- */
PLANS.push(
  { id: 'katon-4', kind: 'cluster', days: 4, title: 'Katon-Karagay slow: village life and Berel', start: 'oskemen', car: '4x4', flights: 0,
    regions: ['East Kazakhstan Region'],
    summary: 'A gentler Altai trip based in one homestay, without the hard Kokkol hike.',
    plan: [
      { t: 'Oskemen – Katon-Karagay', stops: ['bukhtarma', 'katonvillage'], km: 360, d: 'Drive in with a swim stop on the Bukhtarma.',
        sched: ['07:00 depart; 09:30 Bukhtarma beach stop; 13:00 lunch in Ulken Naryn.', '16:30 arrive, register at the park office, settle into the homestay.'] },
      { t: 'Village day: marals, honey and a ridge walk', stops: ['katonvillage'], km: 30, d: 'A slow day at 1,000 m to get used to the mountains.',
        sched: ['09:00 maral farm visit: deer, antler workshop, antler bath in season.', '12:00 beekeeper visit and tasting of mountain honey.', '15:00 3-hour walk up the Sarymsakty ridge trail for a view of the Bukhtarma valley.'] },
      { t: 'Berel and Lake Yazevoe', stops: ['berel', 'yazevoe', 'katonvillage'], km: 260, d: 'A long day trip to the kurgans and the Belukha viewpoint, returning to the same homestay.',
        sched: ['06:30 depart; 08:30 Berel museum and mounds.', '10:30 forest track to Lake Yazevoe; picnic and lakeshore walk (2 h).', '15:00 start back; 19:30 dinner in the village.'] },
      { t: 'Katon-Karagay – Oskemen', stops: [], km: 350, back: true, d: 'Return drive.',
        sched: ['08:00 depart; 12:00 lunch in Ulken Naryn; 15:00 last swim on the Bukhtarma; 18:00 Oskemen.'] }
    ] },
  { id: 'markakol-5', kind: 'cluster', days: 5, title: 'South Altai loop: Kiin-Kerish, Markakol and the Austrian Road', start: 'oskemen', car: '4x4', flights: 0,
    regions: ['East Kazakhstan Region'],
    summary: 'An expedition loop: flaming clay canyons, a larch-ringed lake and a legendary mountain track. Border permit and an experienced driver are essential.',
    plan: [
      { t: 'Oskemen – Kurchum – Kiin-Kerish', stops: ['kiinkerish'], km: 400, d: 'Across the Bukhtarma ferry to the dry Zaysan basin.',
        sched: ['06:00 depart; 10:00 ferry across the Bukhtarma reservoir (can queue for 1–2 h in summer).', '13:00 lunch and fuel in Kurchum — last petrol for two days.', '17:00 Kiin-Kerish at golden hour; camp beside the canyons.'] },
      { t: 'Shekelmes – Lake Markakol', stops: ['shekelmes', 'markakol'], km: 260, d: 'From desert to taiga in one day.',
        sched: ['Sunrise walk in Kiin-Kerish (1.5 h) before the heat.', '09:00 drive to Shekelmes Cape on Lake Zaysan (2 h); 1 h among the clay towers.', '13:00 climb over Marble Pass to Markakol; 18:00 Urunkhaika village homestay.'] },
      { t: 'Lake Markakol', stops: ['markakol'], km: 20, d: 'A rest day on the lake.',
        sched: ['Morning boat trip with a ranger, fishing for uskuch (local lenok).', 'Afternoon walk along the Urunkhaika river trail through larch forest.', 'Evening banya and fish dinner at the homestay.'] },
      { t: 'Austrian Road to Katon-Karagay', stops: ['austrianroad', 'katonvillage'], km: 150, d: 'All day on the track built by prisoners of war in 1915.',
        sched: ['07:00 start; Alatai Pass (1,800 m) with views of Markakol behind you.', '12:00 picnic at the Kara-Koba river crossing.', '15:00 Burkhat Pass (2,140 m): Belukha is visible in clear weather.', '18:30 descend to Katon-Karagay village.'] },
      { t: 'Katon-Karagay – Oskemen', stops: ['bukhtarma'], km: 350, back: true, d: 'Asphalt all the way back.',
        sched: ['08:00 depart; 12:00 lunch in Ulken Naryn; 14:30 swim stop on the Bukhtarma; 18:00 Oskemen.'] }
    ] },
  { id: 'saty-3', kind: 'cluster', days: 3, title: 'Kolsai and Kaindy slowly, with the second-lake hike', start: 'almaty', car: 'any', flights: 0,
    regions: ['Almaty Region'],
    summary: 'Two nights in Saty village so there is time for the real highlight: the trail to the second Kolsai lake.',
    plan: [
      { t: 'Almaty – Charyn – Black Canyon – Saty', stops: ['charyn', 'blackcanyon', 'saty'], km: 300, d: 'The canyon on the way in.',
        sched: ['07:00 depart Almaty; 10:30 Charyn: walk the Valley of Castles to the river and back (2.5 h, 4 km).', '14:00 lunch at the eco-park or a picnic; 15:00 Black Canyon viewpoint (20 min).', '17:00 arrive in Saty; banya and home dinner.'] },
      { t: 'Kolsai: hike to the second lake', stops: ['kolsai', 'saty'], km: 40, d: 'A full hiking day.',
        sched: ['08:00 drive to Kolsai-1 (30 min); walk the boardwalk viewpoint.', '09:00 trail to Kolsai-2 "Mynzholky" at 2,252 m: 8 km and 450 m of climb, about 3 h up. Horses can be hired for the way up.', '12:30 picnic on the shore; 14:00 walk down (2.5 h).', '17:30 back in Saty.'] },
      { t: 'Kaindy – Almaty', stops: ['kaindy'], km: 320, back: true, d: 'The sunken forest in morning light, then home.',
        sched: ['07:30 UAZ from Saty to Kaindy (50 min, river fords).', '08:30 walk 20 minutes down to the lake; follow the shore path to the far end for the classic view.', '11:00 back in Saty; 12:00 depart; lunch at Kokpek; 17:30 Almaty.'] }
    ] },
  { id: 'charynvalley-2', kind: 'cluster', days: 2, title: 'Charyn valley off the beaten track', start: 'almaty', car: 'any', flights: 0,
    regions: ['Almaty Region'],
    summary: 'More than the Valley of Castles: a turquoise reservoir, a relict forest and a dawn view of Khan Tengri.',
    plan: [
      { t: 'Almaty – Bartogay – Charyn – Kegen', stops: ['bartogay', 'charyn', 'blackcanyon'], km: 300, d: 'Three very different views of the same river system.',
        sched: ['07:00 depart; 09:30 Bartogay dam viewpoint (30 min).', '11:00 Charyn Valley of Castles walk (2.5 h); lunch.', '15:30 Black Canyon; continue to Kegen or Karasaz for a guesthouse or yurt.'] },
      { t: 'Lake Tuzkol – Ash Grove – Almaty', stops: ['tuzkol', 'ashgrove'], km: 430, back: true, d: 'Start in the dark for the mountain reflection.',
        sched: ['05:00 drive to Lake Tuzkol for sunrise on Khan Tengri.', '09:00 breakfast, then back north past Charyn to the Ash Grove (3 h); walk the riverside trail (1 h).', '15:00 depart for Almaty via Shonzhy; 19:00 arrive.'] }
    ] },
  { id: 'almatymtn-3', kind: 'cluster', days: 3, title: 'Almaty mountains without leaving the city', start: 'almaty', car: 'any', flights: 0,
    regions: ['Almaty city'],
    summary: 'Three day-hikes using only city buses and taxis, sleeping in the same hotel every night.',
    plan: [
      { t: 'Medeu – Shymbulak – Tuyuksu', stops: ['medeu', 'tuyuksu'], km: 50, back: true, d: 'Up to the glacier valley.',
        sched: ['08:00 bus 12 to Medeu; 09:00 gondola to Shymbulak, then the upper lifts to Talgar Pass (3,200 m).', '10:30 walk the road up-valley to the Mynzhylky dam (1.5 h); fit walkers continue 1 h to the Tuyuksu moraine.', '15:00 back at Shymbulak for late lunch; 17:00 down to the city.', 'Evening: Arasan Baths.'] },
      { t: 'Kok-Zhailau', stops: ['kokzhailau'], km: 30, back: true, d: 'The classic local hike.',
        sched: ['08:00 taxi to the Prosveshchenets Ecopost on the Medeu road.', '08:30 trail up through apple and aspen forest to the plateau (5 km, 2.5 h).', '11:30 picnic with a view of Big Almaty Peak; optional 1.5 h more to Kumbel foothill.', '14:00 descend; 17:00 Green Bazaar for dried fruit before it closes.'] },
      { t: 'Big Almaty Lake and Alma-Arasan', stops: ['bao', 'almaarasan'], km: 70, back: true, d: 'Turquoise water and a hot-spring soak.',
        sched: ['08:00 taxi to the Big Almaty gorge checkpoint; shuttle or walk to the lake (check the current access rule).', '10:00 viewpoint above the dam; do not go down to the water.', '13:00 back down; taxi to Alma-Arasan; 3 km walk to the sulphur springs.', '18:00 sunset at Kok-Tobe.'] }
    ] },
  { id: 'altynemel-2', kind: 'cluster', days: 2, title: 'Altyn-Emel National Park in full', start: 'almaty', car: 'any', flights: 0,
    regions: ['Zhetisu Region'],
    summary: 'Both halves of the park: Saka kurgans and the Singing Dune, then the coloured mountains.',
    plan: [
      { t: 'Almaty – Basshi – Besshatyr – Singing Dune', stops: ['besshatyr', 'singingdune'], km: 400, d: 'The western sector.',
        sched: ['06:30 depart; 11:00 Basshi village: park office, permits, lunch at the guesthouse.', '13:00 Besshatyr kurgans (1.5 h drive): walk around the Great Mound and the standing stones.', '17:00 Singing Dune: 40-minute climb, then run down to hear it hum. Watch for kulan herds on the way back.', '20:00 dinner in Basshi.'] },
      { t: 'Aktau and Katutau Mountains – Almaty', stops: ['aktaumts'], km: 420, back: true, d: 'The eastern sector, then home.',
        sched: ['07:00 depart; 08:00 the 700-year-old willow at Kosbastau.', '09:30 Aktau Mountains: 2-hour loop walk along the dry canyon floor.', '12:30 Katutau lava formations (30 min); picnic.', '14:00 start back; 20:00 Almaty.'] }
    ] },
  { id: 'burabay-2', kind: 'cluster', days: 2, title: 'Burabay on foot', start: 'astana', car: 'any', flights: 0,
    regions: ['Akmola Region'],
    summary: 'Every famous rock and viewpoint, at walking pace, with a night in the park.',
    plan: [
      { t: 'Astana – Shchuchye – Bolektau – Blue Bay', stops: ['shchuchye', 'bolektau', 'zhumbaktas'], km: 265, d: 'Arrive, climb for the view, row around the Sphinx.',
        sched: ['08:00 train or car to Shchuchinsk (2.5 h); 10:30 Lake Shchuchye embankment and the ski-jump viewpoint.', '12:30 lunch in Burabay village; 14:00 climb Bolektau (30 min up).', '16:00 walk the lakeside boardwalk to the Blue Bay (5 km); hire a rowing boat around Zhumbaktas.', 'Evening: smoked fish at the village market. Night in Burabay.'] },
      { t: 'Abylai Khan\'s Clearing – Kokshetau peak – Astana', stops: ['abylaiclearing', 'burabay'], km: 265, back: true, d: 'A proper hike, then back to the capital.',
        sched: ['08:30 Abylai Khan\'s Clearing: stele, throne stone and museum (1 h).', '09:30 trail toward Kokshetau peak (947 m): 3–4 h return with some scrambling; the lower viewpoint is enough for most.', '14:00 lunch; 15:30 "Dancing Birches" grove (30 min).', '17:00 depart; 20:00 Astana.'] }
    ] },
  { id: 'kokshetau-3', kind: 'cluster', days: 3, title: 'Kokshetau lakes and the first horsemen', start: 'kokshetau', car: 'any', flights: 0,
    regions: ['Akmola Region', 'North Kazakhstan Region'],
    summary: 'Quiet lakes, forest hills and two unusual museums west of Kokshetau.',
    plan: [
      { t: 'Kokshetau – Zerenda', stops: ['kokshetaucity', 'zerenda'], km: 60, d: 'An easy first day.',
        sched: ['10:00 Kokshetau history museum and Bukpa hill viewpoint.', '13:00 drive to Zerenda (45 min); lunch by the lake.', '15:00 boat or bike hire; walk to the "Stone Tales" boulders. Night in Zerenda.'] },
      { t: 'Imantau – Syrymbet – Botai', stops: ['imantau', 'syrymbet', 'botai'], km: 240, d: 'Lakes in the morning, history in the afternoon.',
        sched: ['08:00 drive to Lake Imantau (1.5 h); swim and climb the lakeside hill (1 h).', '12:00 Syrymbet estate of Aiganym (1 h tour).', '15:00 Botai open-air museum: reconstructed dwellings of the first horse-herders.', '18:00 guesthouse on Lake Shalkar.'] },
      { t: 'Sandyktau – Kokshetau', stops: ['sandyktau'], km: 260, back: true, d: 'Return through the forest hills.',
        sched: ['09:00 drive south to Sandyktau (2 h); forest walk to the granite ridge viewpoint (2 h).', '14:00 lunch in Balkashino; 17:00 Kokshetau.'] }
    ] },
  { id: 'bayanaul-2', kind: 'cluster', days: 2, title: 'Bayanaul: lakes, cave and stone figures', start: 'pavlodar', car: 'any', flights: 0,
    regions: ['Pavlodar Region'],
    summary: 'A weekend in Kazakhstan\'s first national park.',
    plan: [
      { t: 'Pavlodar – Ekibastuz – Jasybay', stops: ['bogatyr', 'jasybay'], km: 240, d: 'Industrial giant, then the beach.',
        sched: ['08:00 depart; 10:00 Bogatyr coal-pit viewpoint (30 min).', '13:00 Bayanaul village; over the pass to Lake Jasybay with a stop at the viewpoint.', '15:00 swim; 17:00 walk to the "Stone Head" and "Dove" rocks on the shore.'] },
      { t: 'Konyr-Aulie – Kempirtas – Pavlodar', stops: ['konyraulie', 'kempirtas', 'bayanaul'], km: 250, back: true, d: 'A sacred cave and the witch rock.',
        sched: ['08:30 Konyr-Aulie cave: 40-minute stairway climb through pine forest.', '11:00 Kempirtas rock and Lake Toraigyr (1 h).', '13:00 lunch in Bayanaul village; local kumys.', '14:30 depart; 17:30 Pavlodar.'] }
    ] },
  { id: 'karkaraly-2', kind: 'cluster', days: 2, title: 'Karkaraly hiking weekend', start: 'karaganda', car: 'any', flights: 0,
    regions: ['Karaganda Region'],
    summary: 'Two granite lakes and an old steppe town.',
    plan: [
      { t: 'Karaganda – Karkaraly – Basseyn', stops: ['karkaraly', 'shaitankol'], km: 225, d: 'Afternoon summit lake.',
        sched: ['08:00 depart; 11:00 Karkaraly: Kunanbai mosque, wooden merchant houses, nature museum (1.5 h).', '13:00 lunch; 14:00 trail to Lake Basseyn (4.5 km each way, 2 h up).', '19:00 guesthouse in town or forest lodge.'] },
      { t: 'Shaitankol – Karaganda', stops: ['shaitankol', 'karkaraly'], km: 225, back: true, d: 'The Devil\'s Lake.',
        sched: ['08:00 trail to Shaitankol (5 km each way, 2 h up); read the legend at the top.', '13:00 lunch; 14:00 the Forester\'s House (a wooden fairy-tale lodge of 1913).', '15:00 depart; 18:00 Karaganda.'] }
    ] },
  { id: 'astana-3', kind: 'cluster', days: 3, title: 'Astana in depth', start: 'astana', car: 'any', flights: 0,
    regions: ['Astana city', 'Akmola Region'],
    summary: 'All the landmark buildings, two great museums and a sobering half-day outside the city.',
    plan: [
      { t: 'Left Bank axis', stops: ['baiterek', 'pyramid'], km: 25, back: true, d: 'Walk the planned city from end to end.',
        sched: ['10:00 Khan Shatyr (inside: the indoor beach on the top floor).', '11:30 walk Nurzhol Boulevard past the "lighter" towers to Baiterek; lift to the 97 m deck.', '14:00 lunch; 15:30 Ak Orda viewpoint and across the river to the Palace of Peace pyramid (tour 45 min).', 'Evening: Ishim embankment walk and Atyrau bridge.'] },
      { t: 'Museums and mosques', stops: ['natmuseum', 'grandmosque', 'expo'], km: 35, back: true, d: 'Gold, domes and a glass sphere.',
        sched: ['10:00 National Museum: Hall of Gold first (separate ticket), then nomad culture (3 h).', '13:30 Hazrat Sultan Mosque next door; lunch.', '15:30 Astana Grand Mosque (1 h).', '17:00 Nur Alem sphere at EXPO: start from the top floor and walk down (2 h).'] },
      { t: 'ALZHIR and the old Right Bank', stops: ['alzhir'], km: 90, back: true, d: 'History before departure.',
        sched: ['09:30 drive to Akmol (45 min); ALZHIR memorial museum (1.5 h).', '13:00 back in town: lunch at a Kazakh restaurant.', '15:00 Right Bank old Tselinograd streets and the central market.'] }
    ] },
  { id: 'turkistan-1', kind: 'cluster', days: 1, title: 'Turkistan in one day', start: 'turkistan', car: 'any', flights: 0,
    regions: ['Turkistan Region'],
    summary: 'The holy city itself, on foot, with a short pilgrimage drive.',
    plan: [
      { t: 'Mausoleum, old town and Karavan-Saray', stops: ['yasawi', 'ukasha', 'karavansaray'], km: 115, back: true, d: 'Morning inside the walls, afternoon in the hills, evening by the canals.',
        sched: ['08:00 Yasawi Mausoleum before the heat: the great bronze cauldron, the tomb chamber, tiled exterior (1.5 h).', '09:30 the rest of the citadel: Rabia Sultan Begim mausoleum, underground Hilvet mosque, bathhouse museum, city walls.', '12:00 plov lunch; rest through the hottest hours.', '15:30 drive to Ukasha-Ata (1 h each way).', '19:00 Karavan-Saray: boat ride, bazaar, evening show; mausoleum floodlit after dark.'] }
    ] },
  { id: 'tienshan-3', kind: 'cluster', days: 3, title: 'Western Tian Shan: Aksu-Zhabagly and Sairam-Ugam', start: 'shymkent', car: 'any', flights: 0,
    regions: ['Turkistan Region'],
    summary: 'A UNESCO reserve from a family guesthouse: canyon rim, tulip meadows and a mountain gorge.',
    plan: [
      { t: 'Shymkent – Zhabagly', stops: ['zhabagly', 'aksuzhabagly'], km: 110, d: 'Settle in and take a first walk.',
        sched: ['09:00 depart Shymkent; 11:00 Zhabagly: reserve museum and ticket office.', '13:00 lunch at the guesthouse; 15:00 walk with a ranger to the Kshi-Kaindy foothill meadows (3 h). April–May: Greig\'s tulips.', 'Evening: home dinner; birders check the village fields for rollers and bee-eaters.'] },
      { t: 'Aksu Canyon', stops: ['aksucanyon', 'zhabagly'], km: 90, d: 'The big view.',
        sched: ['08:00 jeep with a ranger to the canyon rim (1.5 h).', '10:00 walk along the rim (2 h); vultures and lammergeiers at eye level; picnic.', '14:00 optional steep descent to the river (2 h return) for fit walkers.', '17:30 back in Zhabagly.'] },
      { t: 'Sairam-Ugam – Shymkent', stops: ['sairamugam'], km: 190, back: true, d: 'A second park on the way back.',
        sched: ['08:00 depart; 10:30 Sairam-Su gorge trailhead.', '11:00 walk up-valley through juniper forest toward the lower lake (3–4 h return).', '16:00 drive to Shymkent (1.5 h); shashlik dinner.'] }
    ] },
  { id: 'tupkaragan-2', kind: 'cluster', days: 2, title: 'North Mangystau coast: cave mosques and hidden coves', start: 'aktau', car: '4x4', flights: 0,
    regions: ['Mangystau Region'],
    summary: 'The Tupkaragan peninsula: closer to Aktau and far quieter than Bozzhyra.',
    plan: [
      { t: 'Aktau – Blue Bay – Saura – Fort Shevchenko – Tamshaly', stops: ['bluebay', 'saura', 'fortshevchenko', 'tamshaly'], km: 190, d: 'Along the Caspian shore.',
        sched: ['08:00 depart; 09:30 swim at the Blue Bay.', '11:30 Saura canyon and the turtle pool (1 h).', '13:30 lunch and the Shevchenko museum in Fort Shevchenko.', '16:30 Tamshaly oasis; camp near the shore.'] },
      { t: 'Zhygylgan – Sultan-Epe – Shakpak-Ata – Aktau', stops: ['zhygylgan', 'sultanepe', 'shakpakata'], km: 230, back: true, d: 'Collapsed earth and underground mosques.',
        sched: ['07:30 Zhygylgan: walk down among the fallen blocks to the fossil footprints (2 h).', '11:30 Sultan-Epe mosque and the head of Kapamsay canyon.', '13:30 picnic; 14:30 Shakpak-Ata: carved interior and the cliff necropolis.', '16:30 start back; 19:00 Aktau.'] }
    ] },
  { id: 'bozzhyra-2', kind: 'cluster', days: 2, title: 'Ustyurt short: Kyzylkup, Bokty and Bozzhyra', start: 'aktau', car: '4x4', flights: 0,
    regions: ['Mangystau Region'],
    summary: 'The shortest way to see the famous white "fangs", with one night under the stars.',
    plan: [
      { t: 'Aktau – Karagiye – Kyzylkup – Bokty – Bozzhyra', stops: ['karagiye', 'kyzylkup', 'bokty', 'bozzhyra'], km: 330, d: 'Colour by day, cliffs at sunset.',
        sched: ['07:00 depart; 08:00 Karagiye Depression viewpoint.', '11:00 leave the asphalt; Kyzylkup "tiramisu" hills (1 h).', '14:00 picnic at Bokty Mountain.', '17:00 Bozzhyra upper panorama for sunset; camp on the plateau.'] },
      { t: 'Bozzhyra – Shopan-Ata – Beket-Ata – Aktau', stops: ['bozzhyra', 'shopanata', 'beketata'], km: 420, back: true, d: 'Sunrise, then the pilgrim road.',
        sched: ['05:30 sunrise from the "Fangs" viewpoint; descend to the valley floor and walk to the base of the towers (2 h).', '10:00 drive to Beket-Ata (2 h); stairway down to the mosque (1 h return).', '14:00 Shopan-Ata mosque and necropolis.', '15:30 asphalt via Zhanaozen; 19:30 Aktau.'] }
    ] },
  { id: 'zhongar-3', kind: 'cluster', days: 3, title: 'Taldykorgan and the Zhongar-Alatau', start: 'taldykorgan', car: '4x4', flights: 0,
    regions: ['Zhetisu Region'],
    summary: 'The least-visited mountains in the south: the country\'s tallest waterfall and an old spa.',
    plan: [
      { t: 'Taldykorgan – Kapal-Arasan', stops: ['taldykorgancity', 'kapalarasan'], km: 100, d: 'City morning, spa afternoon.',
        sched: ['10:00 Taldykorgan regional museum and central park.', '13:00 drive to Kapal-Arasan (1.5 h); mineral baths.', '17:00 walk to the Tamshybulak dripping spring. Night at the sanatorium or in Kapal.'] },
      { t: 'Kora Gorge – Burkhan-Bulak', stops: ['burkhan'], km: 180, d: 'A hard off-road day.',
        sched: ['07:00 drive to Tekeli (2 h); meet the local driver.', '09:30 Kora gorge track: 55 km, about 3 h, with fords.', '13:00 waterfall: 20-minute walk to the foot of the lower cascade; picnic.', '15:00 start back; camp in the gorge or return to Tekeli by 19:00.'] },
      { t: 'Tekeli – Taldykorgan', stops: [], km: 45, back: true, d: 'A short return leaving time for a train or flight.',
        sched: ['09:00 Tekeli: the "Street of Fountains" mountain-water channel and viewpoint.', '11:00 drive to Taldykorgan (45 min).'] }
    ] }
);

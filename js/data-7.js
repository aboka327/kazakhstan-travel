/* Part 7: trips for the national parks and nature reserves that had none. */
(function () {
  const P = (o) => {
    const ids = [...new Set(o.plan.flatMap((d) => d.stops))];
    o.regions = [...new Set(ids.map((id) => PLACES.find((p) => p.id === id).region))];
    o.kind = 'park'; o.days = o.plan.length; o.flights = 0; o.car = o.car || 'any';
    PLANS.push(o);
  };
  P({ id: 'pk-sairam-2', park: 'Sairam-Ugam National Park', title: 'Sairam-Ugam: gorges of the Western Tian Shan', start: 'shymkent',
    summary: 'Two days of walking in the juniper gorges above Shymkent, with a night in a village guesthouse at the park gate.',
    plan: [
      { t: 'Shymkent – Sayram-su gorge', stops: ['sairamugam'], km: 80, d: 'Drive to the park, pay the fee at the cordon and walk up the Sayram-su valley towards the glacier lakes. Sleep in a guesthouse or camp.' },
      { t: 'Second gorge – Shymkent', stops: ['sairamugam'], km: 80, back: true, d: 'A morning hike in a neighbouring gorge (ask the rangers which trail is open), then back to Shymkent.' }
    ] });
  P({ id: 'pk-kokshetau-2', park: 'Kokshetau National Park', title: 'Kokshetau National Park: Zerenda and Imantau', start: 'kokshetau',
    summary: 'The quiet neighbour of Burabay: pine-ringed lakes, granite hills and far fewer people.',
    plan: [
      { t: 'Lake Zerenda', stops: ['zerenda'], km: 100, back: true, d: 'Forest trails, a beach and the viewpoint rocks above the lake.' },
      { t: 'Imantau and Shalkar', stops: ['imantau'], km: 200, back: true, d: 'Boat to the island on Imantau, a climb for the view, and a swim in Shalkar.' }
    ] });
  P({ id: 'pk-buiratau-1', park: 'Buiratau National Park', title: 'Buiratau in a day from Astana', start: 'astana',
    summary: 'Steppe hills, birch groves and an enclosure with maral deer near Ereymentau — the nearest national park to the capital.',
    plan: [
      { t: 'Astana – Buiratau – Astana', stops: ['buiratau'], km: 320, back: true, d: 'Leave early. Visitor centre in Ereymentau, an eco-trail in the hills and a drive to look for argali and marmots.' }
    ] });
  P({ id: 'pk-korgalzhyn-2', park: 'Korgalzhyn Nature Reserve', title: 'Korgalzhyn: flamingo lakes with a night in the village', start: 'astana',
    summary: 'Staying overnight lets you be on the water at sunrise, when the birds are most active. May–September.',
    plan: [
      { t: 'Astana – Korgalzhyn', stops: ['korgalzhyn'], km: 130, d: 'Visitor centre and museum, then an evening drive with a ranger to the nearest lakes. Sleep in a village guesthouse.' },
      { t: 'Flamingo lakes – Astana', stops: ['korgalzhyn'], km: 150, back: true, d: 'Sunrise at the lakes for flamingos and pelicans, back to Astana after lunch.' }
    ] });
  P({ id: 'pk-naurzum-2', park: 'Naurzum Nature Reserve', title: 'Naurzum: pine islands in the steppe', start: 'kostanay',
    summary: 'A UNESCO-listed reserve of relict pine forest, salt lakes and eagle nests. Visits are only with a reserve guide — arrange it before you go.',
    plan: [
      { t: 'Kostanay – Naurzum', stops: ['naurzum'], km: 200, d: 'Drive south to Karamendy village, the reserve museum, and an evening walk on an eco-trail.' },
      { t: 'Reserve trail – Kostanay', stops: ['naurzum'], km: 200, back: true, d: 'Morning route with a guide through the Naurzum pine wood and to a lake viewpoint, then return.' }
    ] });
  P({ id: 'pk-westaltai-2', park: 'West Altai Nature Reserve', title: 'West Altai: taiga above Ridder', start: 'oskemen',
    summary: 'Dark fir taiga, alpine meadows and granite tors on the border ridge. The reserve itself needs a permit and a ranger.',
    plan: [
      { t: 'Oskemen – Ridder', stops: ['ridder'], km: 120, d: 'Drive up the Ulba valley to Ridder, the botanical garden and a short hike. Sleep in Ridder.' },
      { t: 'Reserve route – Oskemen', stops: ['ridder'], km: 150, back: true, d: 'A day route with a reserve ranger, or the Ivanovsky ridge viewpoints outside the reserve, then back to Oskemen.' }
    ] });
  P({ id: 'pk-irgiz-3', park: 'Irgiz-Turgai Nature Reserve', title: 'Irgiz-Turgai: in search of the saiga', start: 'aktobe', car: '4x4',
    summary: 'A long expedition into empty steppe for the largest saiga herds on Earth. Only with the reserve rangers; best in May.',
    plan: [
      { t: 'Aktobe – Irgiz', stops: ['irgiz'], km: 450, d: 'A full day on the road to Irgiz village. Meet the reserve staff and sleep in the village.' },
      { t: 'Steppe and lakes', stops: ['irgiz'], km: 150, d: 'With rangers by 4x4 to the saiga range and the Irgiz lakes for water birds.' },
      { t: 'Irgiz – Aktobe', stops: [], km: 450, back: true, d: 'Return to Aktobe.' }
    ] });
  P({ id: 'pk-akzhaiyk-1', park: 'Akzhaiyk Nature Reserve', title: 'Akzhaiyk: the Ural delta by boat', start: 'atyrau',
    summary: 'A day among reeds, lotus fields (late July–August) and thousands of water birds where the Ural meets the Caspian.',
    plan: [
      { t: 'Atyrau – delta – Atyrau', stops: ['akzhaiyk'], km: 90, back: true, d: 'Book the boat through the reserve office in Atyrau. Three to four hours on the channels, then back to the city.' }
    ] });

  /* Older plans that are really park trips. */
  const ALSO = { 'zhongar-3': 'Zhongar-Alatau National Park', 'markakol-5': 'Markakol Nature Reserve' };
  PLANS.forEach((pl) => { if (ALSO[pl.id]) pl.park = ALSO[pl.id]; });
})();

import { item, special, pkg } from './helpers.js';

// Sumber: "# Explore". Persentase "hemat -+ 9%" pada Inazuma, Sumeru Forest, dan Sumeru Desert
// tidak jelas di sumber sehingga discount dibiarkan null (tidak ditampilkan).
export const explore = {
  id: 'explore',
  label: 'Explore',
  title: 'Explore',
  intro: 'Harga joki eksplorasi per region. Area khusus ditandai terpisah, dan paket ALL IN mencantumkan persentase hemat sesuai sumber.',
  groups: [
    {
      id: 'mondstadt', name: 'Mondstadt', entries: [
        item('Starfell Vale', 60000), item('Windary Hill', 60000), item('Windwail Highland', 60000),
        item('Brightcrown Mountains', 60000), item('Windrest Peak', 70000),
        special('Dragonspine', 110000), special('Temple of Space', 100000),
        pkg('ALL IN', 470000, '9'),
      ],
    },
    {
      id: 'liyue', name: 'Liyue', entries: [
        item('Bishui Plains', 60000), item('Minlin', 60000), item('Qiongji Estuary', 60000),
        item('Lisha', 60000), item('Sea of Clouds', 50000), item('Chasm', 80000),
        item('Mt. Laixin', 70000), item('Chenyu Vale: Upper Vale', 70000), item('Chenyu Vale: Southern Mountain', 70000),
        special('Chasm Underground', 100000),
        pkg('ALL IN', 615000, '9'),
      ],
    },
    {
      id: 'inazuma', name: 'Inazuma', entries: [
        item('Narukami Island', 75000), item('Yashiori Island', 80000), item('Watatsumi Island', 75000),
        item('Seirai Island', 80000), item('Tsurumi Island', 75000), item('Kannazuka', 75000),
        special('Enkanomiya', 120000),
        pkg('ALL IN', 525000, null),
      ],
    },
    {
      id: 'sumeru-forest', name: 'Sumeru Forest', entries: [
        item('Lokapala Jungle', 80000), item('Avidya Forest', 75000), item('Vissudha Field', 80000),
        item('Ardravi Valley', 80000), item('Ashavan Realm', 90000), item('Vanarana', 150000),
        pkg('ALL IN', 500000, null),
      ],
    },
    {
      id: 'sumeru-desert', name: 'Sumeru Desert', entries: [
        item('Lost Nursery', 80000), item('Land of Lower Setekh', 80000), item('Land of Upper Setekh', 80000),
        item('Hypostyle Desert', 100000), item('Desert of Hadramaveth', 100000), item('Gavireh Lajavard', 90000),
        item('Realm of Farakhkert', 80000),
        pkg('ALL IN', 550000, null),
      ],
    },
    {
      id: 'fontaine', name: 'Fontaine', entries: [
        item('Belleau Region', 80000), item('Beryl Region', 70000), item('Morte Region', 90000),
        item('Court of Fontaine Region', 80000), item('Erinnyes Forest', 80000), item('Liffey Region', 80000),
        item('Fontaine Research', 80000), item('Nostoi Region', 80000),
        special('Sea of Bygone Eras', 130000),
        pkg('ALL IN', 690000, '10'),
      ],
    },
    {
      id: 'natlan', name: 'Natlan', entries: [
        item('Tequemecan Valley', 80000), item('Coatepec Mountain', 80000), item('Toyac Springs', 80000),
        item('Basin of Unnumbered Flames', 80000), item('Tezcatepetonco Range', 70000), item('Quahuacan Cliff', 80000),
        item('Ochkanatlan', 90000), item('Atocpan', 90000), item('Easybreeze Holiday Resort', 130000),
        special('Ancient Sacred Mountain', 100000),
        pkg('ALL IN', 770000, '10'),
      ],
    },
    {
      id: 'nod-krai', name: 'Nod-Krai', entries: [
        item('Hiisi Island', 70000), item('Lempo Island', 70000), item('Paha Isle', 80000),
        item('Ashveil Peak', 70000), item('Wavechaser Plain', 70000), item('Voidsea Outlook', 70000),
        item('Dunanna Pit', 20000),
        special('Frost Moon', 170000),
        special('Dark Side Moon', 70000, {
          children: [item('Lunar Highlands', 70000), item('Moontide Sea', 60000)],
        }),
        pkg('ALL IN', 580000, '6'),
      ],
    },
    {
      id: 'snezhnaya', name: 'Snezhnaya', entries: [
        item('Volkodlak Tundra', 90000), item('Flamefeather Valley', 90000), item('Fellfrost Peak', 100000),
        item('Everfrozen Earth', 120000), item('White Birch Snowgrave', 150000), item('Novokitezhgrad', 120000),
        item('Wingspan Peak', 150000),
        pkg('ALL IN', 740000, '9'),
      ],
    },
  ],
};

import { item, sub, row } from './helpers.js';

// Sumber: "# Ascend Monument". Setiap bahan dasar memiliki turunan dengan harga per level.
export const ascendMonument = {
  id: 'ascend-monument',
  label: 'Ascend Monument',
  title: 'Ascend Monument',
  intro: 'Harga bahan Ascend Monument per item dan per level sesuai sumber.',
  groups: [
    {
      id: 'ascend-monument-list', name: 'Bahan Ascend Monument', entries: [
        item('Crimson Agate', 1000, {
          unit: 'each',
          children: [sub('Frostbearing Tree', [row('Level 1–8', 8000, 'level'), row('Level 9–12', 10000, 'level')])],
        }),
        item('Spirit Carp', 2000, { unit: 'each', children: [item('Rainjade Oblation', 8000, { unit: 'level' })] }),
        item('Plume of Purifying Light', 2000, { unit: 'each', children: [item('Amrita Pool', 10000, { unit: 'level' })] }),
        item('Lumenspar', 1000, { unit: 'each', children: [item('Lumenstone', 8000, { unit: 'level' })] }),
        item('Mnemonic Cluster', 2000, { unit: 'each', children: [item('Memory Core', 10000, { unit: 'level' })] }),
      ],
    },
  ],
};

import { item, pkg } from './helpers.js';

// Sumber: "# Ascend". Rentang level sesuai sumber; "Level" ditambahkan sebagai label.
export const ascend = {
  id: 'ascend',
  label: 'Ascend',
  title: 'Ascend',
  intro: 'Harga ascend karakter, talent, dan weapon. Paket 1–90 atau 1–10 menampilkan persentase hemat sesuai sumber.',
  groups: [
    {
      id: 'ascend-character', name: 'Character', entries: [
        item('Level 1–20', 3000), item('Level 20–40', 7000), item('Level 40–50', 10000),
        item('Level 50–60', 15000), item('Level 60–70', 20000), item('Level 70–80', 30000),
        item('Level 80–90', 50000),
        pkg('Paket 1–90', 130000, '3,70'),
      ],
    },
    {
      id: 'ascend-talent', name: 'Talent', entries: [
        item('Level 1–5', 5000, { unit: 'level' }), item('Level 5–8', 15000, { unit: 'level' }),
        item('Level 8–10', 20000, { unit: 'level' }),
        pkg('Paket 1–10', 100000, '4,76'),
      ],
    },
    {
      id: 'ascend-weapon-b5', name: 'Weapon B5', entries: [
        item('Level 1–40', 5000), item('Level 40–50', 7000), item('Level 50–60', 10000),
        item('Level 60–70', 15000), item('Level 70–80', 25000), item('Level 80–90', 50000),
        pkg('Paket 1–90', 100000, '10'),
      ],
    },
    {
      id: 'ascend-weapon-b4', name: 'Weapon B4', entries: [
        item('Level 1–40', 4000), item('Level 40–50', 5000), item('Level 50–60', 10000),
        item('Level 60–70', 15000), item('Level 70–80', 20000), item('Level 80–90', 30000),
        pkg('Paket 1–90', 75000, '10'),
      ],
    },
  ],
};

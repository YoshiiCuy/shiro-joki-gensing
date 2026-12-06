import { item, pkg } from './helpers.js';

// Sumber: "# TCG"
export const tcg = {
  id: 'tcg',
  label: 'TCG',
  title: 'TCG',
  intro: 'Harga level, achievement, dan paket TCG. Paket mencantumkan persentase hemat sesuai sumber.',
  groups: [
    {
      id: 'tcg-level', name: 'Level', entries: [
        item('Level', 5000, { unit: 'level' }),
        pkg('Level 1–10', 47000, '6'),
      ],
    },
    {
      id: 'tcg-achievement', name: 'Achievement TCG', entries: [
        item('Easy', 2000, { unit: 'each' }),
        item('Medium', 3000, { unit: 'each' }),
        item('Hard', 5000, { unit: 'each' }),
        pkg('Achievement Full Package', 35000, '14'),
      ],
    },
    {
      id: 'tcg-full', name: 'Full Package', entries: [
        pkg('TCG Full Package', 70000, '14'),
      ],
    },
  ],
};

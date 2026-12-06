import { item, pkg } from './helpers.js';

// Sumber: "# Fishing"
export const fishing = {
  id: 'fishing',
  label: 'Fishing',
  title: 'Fishing',
  intro: 'Harga Base, Refinement, dan R5 Package untuk setiap area fishing.',
  groups: [
    {
      id: 'the-catch', name: 'The Catch', entries: [
        item('Base', 20000),
        item('Refinement', 10000, { unit: 'each' }),
        pkg('R5 Package', 55000),
      ],
    },
    {
      id: 'end-of-the-line', name: 'End of the Line', entries: [
        item('Base', 15000),
        item('Refinement', 8000, { unit: 'each' }),
        pkg('R5 Package', 45000),
      ],
    },
    {
      id: 'fleuve-cendre-ferryman', name: 'Fleuve Cendre Ferryman', entries: [
        item('Base', 15000),
        item('Refinement', 8000, { unit: 'each' }),
        pkg('R5 Package', 45000),
      ],
    },
    {
      id: 'achievement-2000-fishes', name: 'Achievement 2000 Fishes', entries: [
        item('Achievement 2000 Fishes', 200000),
      ],
    },
  ],
};

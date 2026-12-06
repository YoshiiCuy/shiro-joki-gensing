import { item, pkg } from './helpers.js';

// Sumber: "# Quest"
export const quest = {
  id: 'quest',
  label: 'Quest',
  title: 'Quest',
  intro: 'Harga quest per act atau per story sesuai sumber.',
  groups: [
    {
      id: 'archon', name: 'Archon', entries: [
        item('Archon Quest', 30000, { unit: 'act' }),
        item('Interlude Quest', 35000, { unit: 'act' }),
        pkg('ALL Archon Quest', 1270000, '10'),
      ],
    },
    {
      id: 'world', name: 'World', entries: [
        item('Major World Quest', 40000, { unit: 'act' }),
        item('Short World Quest', 20000, { unit: 'act' }),
      ],
    },
    {
      id: 'story', name: 'Story', entries: [
        item('Story Quest', 25000, { unit: 'story char' }),
      ],
    },
  ],
};

import { item } from './helpers.js';

// Sumber: "# culus" (dibaca sebagai Oculi). Harga per pcs.
export const oculi = {
  id: 'oculi',
  label: 'Oculi',
  title: 'Oculi',
  intro: 'Harga oculi per pcs untuk setiap elemen.',
  groups: [
    {
      id: 'oculi-list', name: 'Oculi per Elemen', entries: [
        item('Anemo', 1000, { unit: 'pcs' }), item('Geo', 1500, { unit: 'pcs' }),
        item('Electro', 2000, { unit: 'pcs' }), item('Dendro', 2000, { unit: 'pcs' }),
        item('Hydro', 2000, { unit: 'pcs' }), item('Pyro', 2000, { unit: 'pcs' }),
        item('Luno', 1500, { unit: 'pcs' }), item('Cryo', 1500, { unit: 'pcs' }),
      ],
    },
  ],
};

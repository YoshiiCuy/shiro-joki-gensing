import { explore } from './explore.js';
import { oculi } from './oculi.js';
import { ascendMonument } from './ascend-monument.js';
import { quest } from './quest.js';
import { tcg } from './tcg.js';
import { fishing } from './fishing.js';
import { ascend } from './ascend.js';
import { rawatAkun } from './rawat-akun.js';
import { events } from './events.js';

// Urutan kategori mengikuti brief. Kategori event memakai data dari events.js.
export const CATEGORIES = [
  explore,
  oculi,
  ascendMonument,
  quest,
  tcg,
  fishing,
  ascend,
  rawatAkun,
  {
    id: 'free-constellation-event',
    label: 'Free Constellation Event',
    title: 'Free Constellation Event',
    intro: 'Detail event Free Constellation. Informasinya sama dengan bagian Event Terbaru.',
    type: 'event',
    groups: [],
    events: events.filter((e) => e.id === 'free-constellation-event'),
  },
  {
    id: 'event-terbaru',
    label: 'Event Terbaru',
    title: 'Event Terbaru',
    intro: 'Daftar event terbaru SHIRO.',
    type: 'event',
    groups: [],
    events,
  },
];

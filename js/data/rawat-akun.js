import { item, pkg } from './helpers.js';

// Sumber: "# Rawat Akun" beserta catatan.
export const rawatAkun = {
  id: 'rawat-akun',
  label: 'Rawat Akun',
  title: 'Rawat Akun',
  intro: 'Layanan rawat akun harian, mingguan, bulanan, dan per patch.',
  groups: [
    {
      id: 'rawat-akun-list', name: 'Paket Rawat Akun', entries: [
        item('Daily', 3000),
        item('Weekly', 20000),
        item('Monthly', 80000),
        pkg('1 Patch', 110000),
      ],
    },
  ],
  notes: [
    'Spend resin bisa request domain/leyline.',
    'Weekly 1 patch sudah termasuk weekly boss dan reputasi.',
  ],
};

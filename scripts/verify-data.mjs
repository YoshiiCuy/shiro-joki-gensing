// Verifikasi data pricelist: struktur, harga numerik, dan nilai kunci sesuai sumber.
// Jalankan: npm run verify
import { CATEGORIES } from '../js/data/categories.js';
import { renderPanel, renderStellar, renderTerms } from '../js/render.js';
import { formatPrice } from '../js/format.js';
import { existsSync } from 'node:fs';

let errors = 0;
const fail = (msg) => { errors++; console.error('✗ ' + msg); };
const ok = (msg) => console.log('✓ ' + msg);

// 1. Setiap entri harus punya harga numerik (kecuali sub/grup)
const walk = (entries, path) => {
  for (const e of entries) {
    if (e.kind !== 'sub' && typeof e.price !== 'number') fail(`Harga tidak numerik: ${path} > ${e.name}`);
    if (e.discount && !/^±?\d+(,\d+)?$/.test(e.discount)) fail(`Format diskon aneh: ${path} > ${e.name} (${e.discount})`);
    if (e.children) walk(e.children, `${path} > ${e.name}`);
    for (const r of e.rows || []) {
      if (typeof r.price !== 'number') fail(`Baris tanpa harga: ${path} > ${e.name} > ${r.label}`);
    }
  }
};
for (const cat of CATEGORIES) {
  for (const g of cat.groups) walk(g.entries, `${cat.label} > ${g.name}`);
}
ok(`Struktur ${CATEGORIES.length} kategori diperiksa`);

// 2. Jumlah kategori dan grup sesuai brief
const expected = ['Explore', 'Oculi', 'Ascend Monument', 'Quest', 'TCG', 'Fishing', 'Ascend', 'Rawat Akun', 'Free Constellation Event', 'Event Terbaru'];
const labels = CATEGORIES.map((c) => c.label);
expected.forEach((l, i) => labels[i] === l ? null : fail(`Urutan kategori salah di posisi ${i}: ${labels[i]}`));
ok('Urutan kategori sesuai brief');

const explore = CATEGORIES.find((c) => c.id === 'explore');
if (explore.groups.length !== 9) fail(`Explore harus 9 region, ditemukan ${explore.groups.length}`);
else ok('Explore: 9 region');

// 3. Nilai kunci (harga per sumber pricelist joki genshin.txt)
const find = (catId, groupId, name) => {
  const g = CATEGORIES.find((c) => c.id === catId)?.groups.find((x) => x.id === groupId);
  const hit = g?.entries.find((e) => e.name === name);
  return hit;
};
const checks = [
  ['explore', 'mondstadt', 'ALL IN', 470000, '9'],
  ['explore', 'liyue', 'ALL IN', 615000, '9'],
  ['explore', 'fontaine', 'ALL IN', 690000, '10'],
  ['explore', 'natlan', 'ALL IN', 770000, '10'],
  ['explore', 'nod-krai', 'ALL IN', 580000, '6'],
  ['explore', 'snezhnaya', 'ALL IN', 740000, '9'],
  ['quest', 'archon', 'ALL Archon Quest', 1270000, '10'],
  ['tcg', 'tcg-full', 'TCG Full Package', 70000, '14'],
  ['ascend', 'ascend-character', 'Paket 1–90', 130000, '3,70'],
  ['ascend', 'ascend-talent', 'Paket 1–10', 100000, '4,76'],
  ['ascend', 'ascend-weapon-b5', 'Paket 1–90', 100000, '10'],
  ['ascend', 'ascend-weapon-b4', 'Paket 1–90', 75000, '10'],
  ['rawat-akun', 'rawat-akun-list', '1 Patch', 110000, null],
];
for (const [cat, grp, name, price, disc] of checks) {
  const e = find(cat, grp, name);
  if (!e) fail(`Tidak ditemukan: ${cat}/${grp}/${name}`);
  else if (e.price !== price || (e.discount ?? null) !== disc) fail(`Nilai salah ${cat}/${grp}/${name}: ${e.price} ${e.discount}`);
}
ok(`${checks.length} nilai kunci cocok dengan sumber`);

// 4. Format harga
const fmt = [[60000, '60k'], [1270000, '1.270k'], [1500, '1,5k'], [1000, '1k'], [27000, '27k']];
for (const [v, want] of fmt) formatPrice(v) === want ? null : fail(`formatPrice(${v}) = ${formatPrice(v)}, harusnya ${want}`);
ok('Format harga konsisten');

// 5. Render tidak menghasilkan undefined / NaN
for (const cat of CATEGORIES) {
  const html = renderPanel(cat);
  if (/undefined|NaN|null/.test(html)) fail(`Render ${cat.label} mengandung undefined/NaN/null`);
}
if (/undefined|NaN/.test(renderStellar()) || /undefined|NaN/.test(renderTerms())) fail('Render stellar/terms bermasalah');
ok('Render semua panel bersih');

// 6. Aset gambar dan font ada di disk
for (const p of ['public/images/icon-catshiro.png', 'public/images/logo-genshin.png', 'public/images/logo-hoyoverse.png', 'public/images/logo-geforcenow.png', 'public/images/stellar-card.jpg', 'public/fonts/vag-rounded-next-bold.otf']) {
  existsSync(p) ? null : fail(`Aset hilang: ${p}`);
}
ok('Aset gambar dan font tersedia');

console.log(errors ? `\n${errors} masalah ditemukan.` : '\nSemua pemeriksaan lulus.');
process.exit(errors ? 1 : 0);

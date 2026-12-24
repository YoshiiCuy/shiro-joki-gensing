# SHIRO — Website Pricelist Genshin Impact Joki

Website publik katalog dan pricelist layanan joki Genshin Impact. Tidak memiliki admin panel, login, atau sistem akun.

## Menjalankan lokal

Tidak butuh instalasi dependensi. Cukup jalankan server statis dari folder ini:

```bash
python3 -m http.server 3000
# atau
npx serve -l 3000 .
```

Buka `http://localhost:3000`. Catatan: `index.html` memakai ES Modules, jadi jangan dibuka langsung dengan `file://`.

Verifikasi data (harga, struktur, aset):

```bash
npm run verify
```

## Struktur

```
index.html              Halaman tunggal (hero, event, pricelist, stellar card, T&C, testimoni, kontak, footer)
css/styles.css          Seluruh styling, token tema terang & gelap
js/main.js              Inisialisasi: tab, pencarian, navigasi, tema, kontak
js/render.js            Render accordion pricelist, event, stellar card, T&C
js/search.js            Indeks dan logika pencarian
js/theme.js             Tema otomatis WIB + preferensi manual (localStorage)
js/icons.js             Ikon SVG inline bergaya Lucide
js/format.js            Format harga dan utilitas
js/data/                SUMBER DATA (lihat bagian di bawah)
public/images/          Logo dan icon SHIRO
public/fonts/           VAG Rounded Next Bold (judul brand)
scripts/verify-data.mjs Pemeriksaan data
```

## Mengubah data

Semua harga, layanan, event, dan ketentuan ada di `js/data/`. Komponen UI tidak perlu diubah.

| File | Isi |
|---|---|
| `explore.js` | Region Explore dan paket ALL IN |
| `oculi.js` | Harga oculi per pcs |
| `ascend-monument.js` | Bahan Ascend Monument |
| `quest.js` | Archon, World, Story |
| `tcg.js` | Level, achievement, paket TCG |
| `fishing.js` | The Catch, End of the Line, Fleuve Cendre Ferryman, Achievement 2000 Fishes |
| `ascend.js` | Character, Talent, Weapon B5, Weapon B4 |
| `rawat-akun.js` | Paket rawat akun dan catatannya |
| `events.js` | Free Constellation Event, Tempat Akar Kristal Tumbuh Mendalam, Pencarian Kebenaran Unik, Dunia yang Ia Cintai (satu sumber untuk seluruh situs) |
| `stellar.js` | Aturan Stellar Card |
| `terms.js` | Terms & Conditions |
| `site.js` | Konfigurasi situs dan kontak |
| `categories.js` | Urutan kategori |
| `helpers.js` | Pembantu pembuat entri (`item`, `special`, `pkg`, `sub`, `row`) |

Harga ditulis dalam Rupiah sebagai angka (`60000` tampil sebagai `60k`). Entri `pkg` adalah paket dengan persentase hemat (string, misalnya `'9'` atau `'3,70'`). Entri `special` ditandai "Khusus".

## Konfigurasi kontak

Buka `js/data/site.js` dan isi nilai berikut:

- `CONTACT.WHATSAPP_NUMBER`: format internasional tanpa `+`, contoh `628xxxxxxxxxx`. Tombol WhatsApp otomatis muncul dengan pesan pembuka.
- `CONTACT.CONTACT_URL`: tautan kontak alternatif.
- `CONTACT.SOCIAL_LINKS`: daftar `{ label, url }`.

Jika kosong, tombol Contact Admin disembunyikan. Tidak ada tombol yang tampil aktif tanpa fungsi.

Domain final juga perlu diisi di `SITE.url` (`site.js`), `robots.txt`, `sitemap.xml`, dan meta `og:` di `index.html`.

## Tema

- 05.00–16.59 WIB: Light Mode. 17.00–04.59 WIB: Dark Mode. Zona waktu `Asia/Jakarta`.
- Tombol ikon di navbar mengganti tema secara manual. Preferensi disimpan di `localStorage` dan tidak ditimpa jadwal.
- Tautan "Ikuti jadwal tema WIB" di footer menghapus preferensi manual.
- Jadwal dicek setiap 30 detik, sehingga tetap benar meski halaman dibiarkan terbuka.

## Deploy

Karena situs statis, bisa di-deploy ke Vercel, Netlify, Cloudflare Pages, atau GitHub Pages.

- **Vercel**: import repo GitHub, Framework Preset "Other", Build Command kosong, Output Directory kosong. `vercel.json` sudah berisi security headers dan CSP.
- **Netlify / Cloudflare Pages**: Build Command kosong, Publish directory `.`. Terjemahkan header di `vercel.json` ke `_headers` jika diperlukan.
- **GitHub Pages**: aktifkan Pages dari branch utama, root folder.

Pastikan hosting melayani HTTPS. Tautan Padlet dibuka dengan `rel="noopener noreferrer"`.

## Catatan sumber yang perlu dikonfirmasi

Beberapa hal dari file sumber diperlakukan dengan hati-hati:

1. **Typo nama** diperbaiki: `Amrita Poll` menjadi `Amrita Pool`, `Lunar Highlads` menjadi `Lunar Highlands`, `White Brich` menjadi `White Birch`, `ALL Achon Quest` menjadi `ALL Archon Quest`, serta beberapa typo kecil lain. Harga tidak diubah.
2. **Persentase hemat tidak jelas** di sumber (`hemat -+ 9%`) untuk ALL IN Inazuma, Sumeru Forest, dan Sumeru Desert. Badge hemat tidak ditampilkan untuk ketiganya.
3. **Nod-Krai**: `Frost Moon 170k` ditampilkan sebagai area khusus, dan `Dark Side Moon 70k` sebagai area khusus dengan turunan `Lunar Highlands` dan `Moontide Sea`. Susunan ini diambil dari urutan baris di sumber.
4. **Stellar Card** diambil dari gambar contoh. Aturannya: minimal pembelian 20k per stamp (kelipatan, maksimal 3 stamp per hari), 5 stamp untuk diskon 3% (maks. Rp15.000), dan 10 stamp untuk diskon 9% (maks. Rp30.000). Mohon konfirmasi bahwa aturan ini berlaku untuk publik.
5. **Gambar Stellar Card** memuat nama pelanggan contoh dan nomor WhatsApp (`wa.me/6283108357464`). Nomor tersebut tidak dipakai sebagai kontak di kode. Jika memang nomor admin, isi `WHATSAPP_NUMBER`.
6. **Logo GeForce NOW** sudah ada di `public/images/` tetapi belum ditampilkan, karena posisinya di website belum jelas dari brief. Beri tahu di bagian mana logo ini harus muncul.
7. **Persentase Ascend** `3,70%` dan `4,76%` ditampilkan apa adanya dengan koma sesuai sumber.
8. **Nominal penghematan** tidak ditampilkan. Dari data, hasil hitungan tidak selaras dengan persentase di sumber (misalnya Liyue: selisih ±9,6%, sumber menulis 9%). Sesuai brief, persentase sumber yang dipakai.
9. **Font VAG Rounded Next Bold** hanya dipakai untuk judul brand. Pastikan lisensi font mengizinkan penggunaan di web.

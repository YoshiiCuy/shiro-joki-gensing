// Sumber: "Event terbaru". Data yang belum tersedia (tanggal, hadiah, harga) tidak diisi.
// image: opsional. imageSize: [lebar, tinggi] gambar asli, dipakai untuk mencegah layout bergeser.
export const events = [
  {
    id: 'free-constellation-event',
    title: 'Free Constellation Event',
    image: 'public/images/events/free-constellation-event.jpg',
    imageAlt: 'Tampilan Events Overview untuk To Temper Thyself and Journey Far',
    imageSize: [1200, 677],
    items: [
      'Daily commission + 120 Original Resin',
    ],
    pricing: [
      { label: 'Harga per point', value: '27k/point' },
      { label: 'ALL Clear', value: '200k' },
    ],
  },
  {
    id: 'tempat-akar-kristal-tumbuh-mendalam',
    title: 'Tempat Akar Kristal Tumbuh Mendalam',
    image: 'public/images/events/tempat-akar-kristal-tumbuh-mendalam.jpg',
    imageAlt: 'Tampilan Preview Event Tempat Akar Kristal Tumbuh Mendalam di Snezhnaya',
    imageSize: [1200, 430],
    // Akhir event. Diatur dari sisa waktu 37 hari pada saat update ini (18 Des 2026, 19.57 WIB).
    // Ubah nilai ini jika jadwal event berbeda (format ISO dengan zona waktu WIB).
    endsAt: '2027-01-24T19:57:00+07:00',
    items: [
      'Free daily + spend resin (bisa request)',
    ],
    pricing: [
      { label: 'Harga event', value: '250k' },
    ],
  },
  {
  id: 'senandung-angin-dan-nama-bunga',
  title: 'Senandung Angin dan Nama Bunga',
  image: 'public/images/events/senandung-angin-dan-nama-bunga.png',
  imageAlt: 'Tampilan Preview Event Senandung Angin dan Nama Bunga',
  imageSize: [1200, 434],

// Akhir event: 17 hari dari 31 Desember 2026, 23.44 WIB.
endsAt: '2027-01-17T23:44:00+07:00',

  items: [
    'Free daily',
  ],
  pricing: [
    { label: 'Harga event', value: '25k' },
  ],
},
  {
    id: 'dunia-yang-ia-cintai',
    title: 'Dunia yang Ia Cintai',
    image: 'public/images/events/dunia-yang-ia-cintai.jpg',
    imageAlt: 'Tampilan Preview Event Dunia yang Ia Cintai, Quest Archon',
    imageSize: [1100, 477],
    // Akhir event. Diatur dari sisa waktu 38 hari pada saat update ini (19 Dec 2026, 12.22 WIB).
    endsAt: '2027-01-26T12:22:00+07:00',
    items: [],
    pricing: [
      { label: 'Harga event', value: '30k' },
    ],
  },
];

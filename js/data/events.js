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
    id: 'pertahanan-total-menentang-penghakiman-lalim',
    title: 'Pertahanan Total: Menentang Penghakiman Lalim',
    image: 'public/images/events/pertahanan-total-menentang-penghakiman-lalim.jpg',
    imageAlt: 'Banner event Pertahanan Total: Menentang Penghakiman Lalim',
    imageSize: [1013, 382],
    // Akhir event. Diatur dari sisa waktu 3 hari 10 jam pada saat update ini.
    // Ubah nilai ini jika jadwal event berbeda (format ISO dengan zona waktu WIB).
    endsAt: '2026-12-15T23:34:00+07:00',
    items: [],
    pricing: [
      { label: 'Harga event', value: '17k' },
      { label: 'Dengan Archon Quest 7.2', value: '35k' },
    ],
  },
];

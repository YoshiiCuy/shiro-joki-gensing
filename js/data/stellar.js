// Sumber: gambar contoh Stellar Card (Sample-Stellar-card.jpg).
// Gambar contoh juga memuat kontak dan nama pelanggan; keduanya TIDAK dipakai di sini.
export const stellarCard = {
  title: 'Stellar Card',
  image: 'public/images/stellar-card.jpg',
  imageAlt: 'Contoh kartu stamp Stellar Card SHIRO',
  rules: [
    'Minimal pembelian 20k untuk mendapatkan 1 stamp, berlaku kelipatan.',
    'Maksimal 3 stamp per hari.',
  ],
  tiers: [
    { stamps: 5, discount: '3%', max: 'Rp15.000', note: 'Kumpulkan 5 stamp' },
    { stamps: 10, discount: '9%', max: 'Rp30.000', note: 'Kumpulkan 10 stamp' },
  ],
};

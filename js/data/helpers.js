// Pembantu pembuat entri data. Harga dalam Rupiah (contoh: 60k = 60000).
// kind: 'item' (layanan biasa) | 'special' (area khusus) | 'package' (paket) | 'sub' (grup turunan)
export const item = (name, price, extra = {}) => ({ kind: 'item', name, price, ...extra });
export const special = (name, price, extra = {}) => ({ kind: 'special', name, price, ...extra });
export const pkg = (name, price, discount = null, extra = {}) => ({ kind: 'package', name, price, discount, ...extra });
export const sub = (name, rows = []) => ({ kind: 'sub', name, price: null, rows });
export const row = (label, price, unit = null) => ({ label, price, unit });

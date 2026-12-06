// Format harga: 60000 -> "60k", 1270000 -> "1.270k", 1500 -> "1,5k"
export function formatPrice(value) {
  if (value == null) return '';
  if (value >= 1000) {
    const k = value / 1000;
    return `${k.toLocaleString('id-ID', { maximumFractionDigits: 2 })}k`;
  }
  return value.toLocaleString('id-ID');
}

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function slug(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function normalize(text) {
  return String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
}

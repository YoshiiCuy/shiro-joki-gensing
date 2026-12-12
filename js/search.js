import { CATEGORIES } from './data/categories.js';
import { formatPrice, normalize } from './format.js';

// Membangun indeks pencarian dari seluruh kategori, grup, dan entri (termasuk turunan).
export function buildIndex() {
  const index = [];
  for (const cat of CATEGORIES) {
    if (cat.type === 'event') {
      // Setiap event hanya diindeks sekali, di kategori Event Terbaru
      if (cat.id !== 'event-terbaru') continue;
      for (const ev of cat.events) {
        index.push({
          catId: cat.id, catLabel: cat.label, groupId: null, groupName: 'Event',
          name: ev.title, priceText: ev.pricing.map((p) => p.value).join(' '),
          haystack: normalize(`${cat.label} event free constellation ${ev.title} ${ev.items.join(' ')}`),
        });
      }
      continue;
    }
    for (const group of cat.groups) {
      const walk = (entries, parentName = null) => {
        for (const e of entries) {
          const label = parentName ? `${parentName} ${e.name}` : e.name;
          const rowText = (e.rows || []).map((r) => r.label).join(' ');
          index.push({
            catId: cat.id, catLabel: cat.label, groupId: group.id, groupName: group.name,
            name: label,
            priceText: e.price != null ? formatPrice(e.price) + (e.unit ? `/${e.unit}` : '') : '',
            haystack: normalize(`${cat.label} ${group.name} ${label} ${rowText} ${e.kind}`),
          });
          if (e.children) walk(e.children, e.name);
        }
      };
      walk(group.entries);
    }
  }
  return index;
}

export function search(index, query) {
  const tokens = normalize(query).split(' ').filter(Boolean);
  if (!tokens.length) return [];
  return index.filter((item) => tokens.every((t) => item.haystack.includes(t))).slice(0, 40);
}

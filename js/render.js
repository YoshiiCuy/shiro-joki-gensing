import { CATEGORIES } from './data/categories.js';
import { events } from './data/events.js';
import { stellarCard } from './data/stellar.js';
import { terms } from './data/terms.js';
import { icon } from './icons.js';
import { esc, formatPrice, slug } from './format.js';

const UNIT_SUFFIX = (unit) => (unit ? `<span class="unit">/${esc(unit)}</span>` : '');

function renderRows(rows = []) {
  if (!rows.length) return '';
  return `<ul class="rows">${rows.map((r) => `
    <li class="row">
      <span class="row-label">${esc(r.label)}</span>
      <span class="row-price">${formatPrice(r.price)}${UNIT_SUFFIX(r.unit)}</span>
    </li>`).join('')}</ul>`;
}

function renderEntry(e, depth = 0, i = 0) {
  const kind = e.kind || 'item';
  let tag = '';
  if (kind === 'special') tag = '<span class="tag tag-special">Khusus</span>';
  if (kind === 'package' && e.name !== 'ALL IN') tag = '<span class="tag tag-pkg">Paket</span>';

  const price = e.price != null
    ? `<span class="price">${formatPrice(e.price)}</span>${UNIT_SUFFIX(e.unit)}`
    : '';
  const save = e.discount ? `<span class="save">Hemat ${esc(e.discount)}%</span>` : '';
  const children = (e.children || []).map((c) => renderEntry(c, depth + 1)).join('');

  return `
  <li class="entry kind-${kind} depth-${depth}" style="--i:${i}">
    <div class="entry-head">
      <div class="entry-name"><span>${esc(e.name)}</span>${tag}</div>
      ${price || save ? `<div class="entry-price">${price}${save}</div>` : ''}
    </div>
    ${renderRows(e.rows)}
    ${children ? `<ul class="children">${children}</ul>` : ''}
  </li>`;
}

function renderGroup(cat, group, index) {
  const count = group.entries.length;
  return `
  <details class="group" id="${cat.id}-${group.id}" data-group="${group.id}" ${index === 0 ? 'open' : ''}>
    <summary>
      <span class="group-title">${esc(group.name)}</span>
      <span class="group-meta">${count} item</span>
      <span class="chev">${icon('chevron-down', { size: 18 })}</span>
    </summary>
    <ul class="entries">${group.entries.map((e, i) => renderEntry(e, 0, i)).join('')}</ul>
  </details>`;
}

export function renderEventCard(list = events) {
  return list.map((ev) => {
    const [w, h] = ev.imageSize || [1200, 675];
    const hasBody = (ev.items?.length || 0) + (ev.pricing?.length || 0) > 0;
    return `
  <article class="event-card${ev.image ? ' has-media' : ''}" data-tilt>
    ${ev.image ? `
    <figure class="event-media" style="aspect-ratio: ${w} / ${h}">
      <img src="${esc(ev.image)}" alt="${esc(ev.imageAlt || ev.title)}" width="${w}" height="${h}" loading="lazy" decoding="async">
    </figure>` : ''}
    <div class="event-content">
      <div class="event-head">
        <span class="event-badge">${icon('gift', { size: 16 })} Event Terbaru</span>
        <h3>${esc(ev.title)}</h3>
      </div>
      ${ev.endsAt ? `
      <div class="countdown" data-ends-at="${esc(ev.endsAt)}" aria-live="off">
        <span class="countdown-label">${icon('clock', { size: 16 })} Sisa waktu</span>
        <div class="countdown-units">
          <div><strong data-u="d">--</strong><span>hari</span></div>
          <div><strong data-u="h">--</strong><span>jam</span></div>
          <div><strong data-u="m">--</strong><span>menit</span></div>
          <div><strong data-u="s">--</strong><span>detik</span></div>
        </div>
        <p class="countdown-ended" hidden>Event telah berakhir</p>
      </div>` : ''}
      ${hasBody ? `
      <ul class="event-items">
        ${(ev.items || []).map((t) => `<li>${icon('check', { size: 16 })}<span>${esc(t)}</span></li>`).join('')}
      </ul>
      <dl class="event-pricing">
        ${(ev.pricing || []).map((p) => `
        <div>
          <dt>${esc(p.label)}</dt>
          <dd>${esc(p.value)}</dd>
        </div>`).join('')}
      </dl>` : ''}
    </div>
  </article>`;
  }).join('');
}

export function renderPanel(cat) {
  if (cat.type === 'event') {
    return `
    <div class="panel-intro">${esc(cat.intro)}</div>
    <div class="event-wrap">${renderEventCard(cat.events)}</div>`;
  }
  const groups = cat.groups.map((g, i) => renderGroup(cat, g, i)).join('');
  const notes = cat.notes?.length
    ? `<aside class="notes">
         <div class="notes-title">${icon('info', { size: 16 })} Catatan</div>
         <ul>${cat.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
       </aside>`
    : '';
  return `
  <div class="panel-intro">${esc(cat.intro)}</div>
  <div class="group-list" data-stagger>${groups}</div>
  ${notes}`;
}

export function renderStellar() {
  const s = stellarCard;
  return `
  <div class="stellar-visual" data-tilt>
    <img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" width="1600" height="900" loading="lazy" decoding="async">
  </div>
  <div class="stellar-info">
    <ul class="tiers" data-stagger>
      ${s.tiers.map((t) => `
      <li class="tier">
        <div class="tier-stamps">${t.stamps}<span> stamp</span></div>
        <div class="tier-body">
          <div class="tier-off">Diskon ${esc(t.discount)}</div>
          <div class="tier-max">Maks. potongan ${esc(t.max)}</div>
        </div>
      </li>`).join('')}
    </ul>
    <ul class="stellar-rules" data-stagger>
      ${s.rules.map((r) => `<li>${icon('check', { size: 16 })}<span>${esc(r)}</span></li>`).join('')}
    </ul>
  </div>`;
}

export function renderTerms() {
  return terms.map((t, i) => `
  <article class="term-card">
    <div class="term-head">
      <span class="term-num">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(t.title)}</h3>
    </div>
    <ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  </article>`).join('');
}

// Dipakai bersama oleh pencarian dan tab.
export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id);
}

export { slug };

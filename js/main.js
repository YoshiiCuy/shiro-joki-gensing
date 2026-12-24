import { CATEGORIES } from './data/categories.js';
import { SITE, CONTACT } from './data/site.js';
import { icon } from './icons.js';
import { esc } from './format.js';
import { initTheme } from './theme.js';
import { renderPanel, renderStellar, renderTerms, renderEventCard } from './render.js';
import { buildIndex, search } from './search.js';
import { initMotion, refreshStagger, updateTabIndicator } from './motion.js';

const CAT_ICONS = {
  'explore': 'map',
  'oculi': 'gem',
  'ascend-monument': 'landmark',
  'quest': 'scroll',
  'tcg': 'layers',
  'fishing': 'fish',
  'ascend': 'trending-up',
  'rawat-akun': 'wallet',
  'free-constellation-event': 'gift',
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Ikon statis ---------- */
function hydrateIcons() {
  $$('[data-icon]').forEach((el) => {
    el.innerHTML = icon(el.dataset.icon, { size: Number(el.dataset.size) || 18 });
  });
}

/* ---------- Kontak ---------- */
function contactHref() {
  if (CONTACT.WHATSAPP_NUMBER) {
    const msg = encodeURIComponent('Halo admin SHIRO, saya ingin bertanya tentang pricelist joki Genshin Impact.');
    return `https://wa.me/${CONTACT.WHATSAPP_NUMBER}?text=${msg}`;
  }
  return CONTACT.CONTACT_URL || '';
}

function renderContact() {
  const href = contactHref();
  $$('[data-contact]').forEach((el) => {
    if (href) {
      el.href = href;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
      el.hidden = false;
    }
  });
  const social = $('#social-links');
  if (social && CONTACT.SOCIAL_LINKS.length) {
    social.innerHTML = CONTACT.SOCIAL_LINKS.map((s) =>
      `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}${icon('external-link', { size: 14 })}</a>`
    ).join('');
    social.hidden = false;
  }
  const note = $('#contact-note');
  if (note) note.hidden = !!href;
}

/* ---------- Tema ---------- */
function setupTheme() {
  const btn = $('#theme-toggle');
  const resetBtn = $('#theme-reset');
  const iconSlot = $('#theme-icon');
  const api = initTheme(({ theme, manual }) => {
    iconSlot.innerHTML = icon(theme === 'dark' ? 'moon' : 'sun', { size: 20 });
    const next = theme === 'dark' ? 'terang' : 'gelap';
    const label = `Mode ${theme === 'dark' ? 'gelap' : 'terang'} aktif. Ganti ke mode ${next}`;
    btn.setAttribute('aria-label', label);
    btn.title = label;
    if (resetBtn) resetBtn.hidden = !manual;
  });
  btn.addEventListener('click', () => api.toggle());
  resetBtn?.addEventListener('click', () => api.resetToAuto());
}

/* ---------- Pricelist: tab dan panel ---------- */
const tabsEl = () => $('#tabs');
const panelsEl = () => $('#panels');

function renderPricelist() {
  tabsEl().innerHTML = CATEGORIES.map((c, i) => `
    <button class="tab" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}"
            aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-cat="${c.id}">
      ${icon(CAT_ICONS[c.id] || 'layers', { size: 16 })}<span>${esc(c.label)}</span>
    </button>`).join('');

  panelsEl().innerHTML = CATEGORIES.map((c, i) => `
    <section class="panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${i === 0 ? '' : 'hidden'}>
      <h3 class="panel-title">${esc(c.title)}</h3>
      ${renderPanel(c)}
    </section>`).join('');

  // Judul dan pengantar dibungkus agar tampil sebagai satu panel kaca
  $$('.panel', panelsEl()).forEach((panel) => {
    const title = $('.panel-title', panel);
    const intro = $('.panel-intro', panel);
    if (!title || !intro) return;
    const head = document.createElement('div');
    head.className = 'panel-head';
    title.before(head);
    head.append(title, intro);
  });
}

function selectCategory(id, { scrollTab = true } = {}) {
  const wasHidden = $(`#panel-${id}`)?.hidden;
  const tabs = $$('.tab', tabsEl());
  tabs.forEach((t) => {
    const active = t.dataset.cat === id;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
    if (active && scrollTab) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });
  $$('.panel', panelsEl()).forEach((p) => { p.hidden = p.id !== `panel-${id}`; });
  updateTabIndicator();
  if (wasHidden) refreshStagger($(`#panel-${id}`));
}

function setupTabs() {
  const list = tabsEl();
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (btn) selectCategory(btn.dataset.cat);
  });
  list.addEventListener('keydown', (e) => {
    const tabs = $$('.tab', list);
    const idx = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    let next = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      selectCategory(tabs[next].dataset.cat);
      tabs[next].focus();
    }
  });
}

/* ---------- Pencarian ---------- */
function setupSearch() {
  const input = $('#search');
  const clear = $('#search-clear');
  const results = $('#search-results');
  const tabsWrap = $('#pricelist-body');
  const index = buildIndex();
  let timer;

  const render = (q) => {
    if (!q.trim()) {
      results.hidden = true;
      results.innerHTML = '';
      tabsWrap.hidden = false;
      clear.hidden = true;
      return;
    }
    clear.hidden = false;
    tabsWrap.hidden = true;
    results.hidden = false;
    const hits = search(index, q);
    if (!hits.length) {
      results.innerHTML = `
        <div class="empty">
          ${icon('search', { size: 22 })}
          <p>Tidak ada layanan yang cocok dengan “${esc(q)}”.</p>
          <p class="muted">Coba nama region, item, atau kategori lain, misalnya “Liyue”, “Oculi”, atau “TCG”.</p>
        </div>`;
      return;
    }
    results.innerHTML = `
      <p class="results-count">${hits.length}${hits.length === 40 ? '+' : ''} hasil</p>
      <ul class="result-list">
        ${hits.map((h, i) => `
        <li style="--i:${i}">
          <button class="result" data-i="${i}" data-cat="${h.catId}" data-group="${h.groupId ?? ''}">
            <span class="result-cat">${esc(h.catLabel)}${h.groupName ? ` · ${esc(h.groupName)}` : ''}</span>
            <span class="result-name">${esc(h.name)}</span>
            <span class="result-price">${esc(h.priceText)}</span>
          </button>
        </li>`).join('')}
      </ul>`;
  };

  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => render(input.value), 120);
  });
  clear.addEventListener('click', () => { input.value = ''; render(''); input.focus(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { input.value = ''; render(''); }
  });

  results.addEventListener('click', (e) => {
    const btn = e.target.closest('.result');
    if (!btn) return;
    const catId = btn.dataset.cat;
    const groupId = btn.dataset.group;
    input.value = '';
    render('');
    selectCategory(catId);
    if (groupId) {
      const group = document.getElementById(`${catId}-${groupId}`);
      if (group) {
        group.open = true;
        group.scrollIntoView({ behavior: 'smooth', block: 'start' });
        group.classList.add('flash');
        setTimeout(() => group.classList.remove('flash'), 1600);
      }
    } else {
      $('#pricelist').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ---------- Event, Stellar, Terms, Hero ---------- */
function renderHeroCategories() {
  const wrap = $('#hero-cats');
  wrap.innerHTML = CATEGORIES.map((c) => `
    <button class="hero-cat" data-cat="${c.id}">
      ${icon(CAT_ICONS[c.id] || 'layers', { size: 18 })}
      <span>${esc(c.label)}</span>
      ${icon('arrow-right', { size: 14, cls: 'hero-cat-arrow' })}
    </button>`).join('');
  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.hero-cat');
    if (!btn) return;
    selectCategory(btn.dataset.cat, { scrollTab: false });
    $('#pricelist').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => $(`#tab-${btn.dataset.cat}`)?.focus({ preventScroll: true }), 400);
  });
}

/* ---------- Navigasi ---------- */
function setupNav() {
  const header = $('.site-header');
  const menuBtn = $('#menu-btn');
  const menu = $('#mobile-menu');

  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    document.body.classList.toggle('menu-open', open);
    if (open) {
      menu.classList.remove('closing');
      menu.hidden = false;
    } else if (!menu.hidden) {
      menu.classList.add('closing');
      const done = (e) => {
        if (e.target !== menu) return;
        menu.hidden = true;
        menu.classList.remove('closing');
        menu.removeEventListener('animationend', done);
      };
      menu.addEventListener('animationend', done);
    }
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    $('#back-to-top').hidden = window.scrollY < 600;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active state berdasarkan section yang sedang terlihat
  const links = $$('[data-nav]');
  const sections = links.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => {
          const on = a.dataset.nav === en.target.id;
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));

  $('#back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Animasi masuk (dihormati prefers-reduced-motion) ---------- */
function setupReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  // Dimainkan ulang setiap elemen masuk ke layar
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.target.classList.toggle('is-visible', en.isIntersecting));
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}

/* ---------- Footer ---------- */
function renderFooter() {
  const hours = $('#admin-hours');
  if (hours) hours.textContent = SITE.adminHours;
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Hitung mundur event ---------- */
function setupCountdowns() {
  const boxes = $$('.countdown[data-ends-at]');
  if (!boxes.length) return;
  const tick = () => {
    const now = Date.now();
    boxes.forEach((box) => {
      const end = new Date(box.dataset.endsAt).getTime();
      const diff = end - now;
      const ended = !(diff > 0);
      box.querySelector('.countdown-units').hidden = ended;
      box.querySelector('.countdown-ended').hidden = !ended;
      if (ended) return;
      const total = Math.floor(diff / 1000);
      const d = Math.floor(total / 86400);
      const h = Math.floor((total % 86400) / 3600);
      const m = Math.floor((total % 3600) / 60);
      const sec = total % 60;
      // Hanya tulis jika nilai berubah, supaya animasi hanya jalan saat satuannya bergeser
      const set = (k, v) => {
        const el = box.querySelector(`[data-u="${k}"]`);
        const val = String(v).padStart(2, '0');
        if (el.textContent !== val) el.textContent = val;
      };
      set('d', d); set('h', h); set('m', m); set('s', sec);
    });
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- Start ---------- */
function init() {
  hydrateIcons();
  renderHeroCategories();
  renderPricelist();
  setupTabs();
  setupSearch();
  $('#event-body').innerHTML = `<div class="event-wrap">${renderEventCard()}</div>`;
  $('#stellar-body').innerHTML = renderStellar();
  $('#terms-body').innerHTML = renderTerms();
  renderContact();
  setupTheme();
  setupNav();
  setupReveal();
  renderFooter();
  setupCountdowns();
  initMotion();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

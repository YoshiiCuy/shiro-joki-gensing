// Animasi dan interaksi tambahan. Semua efek dimatikan jika pengguna memilih reduced motion.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* Judul hero: huruf muncul satu per satu */
function splitHeroTitle() {
  const el = $('#hero-title');
  if (!el || reduce) return;
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  el.innerHTML = [...text].map((c, i) =>
    `<span class="ch" aria-hidden="true" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
}

/* Progress bar scroll di bagian atas */
function scrollProgress() {
  if (reduce) return;
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* Parallax ringan pada judul hero */
function heroParallax() {
  const title = $('#hero-title');
  if (!title || reduce) return;
  let queued = false;
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const y = Math.min(window.scrollY, 800);
      title.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
    });
  }, { passive: true });
}

/* Stagger: anak elemen muncul berurutan */
function prepareStagger(root = document) {
  $$('[data-stagger]', root).forEach((parent) => {
    [...parent.children].forEach((child, i) => child.style.setProperty('--i', i));
  });
}

export function refreshStagger(root = document) {
  $$('[data-stagger]', root).forEach((el) => {
    el.classList.remove('is-visible');
    void el.offsetWidth;
    requestAnimationFrame(() => el.classList.add('is-visible'));
  });
}

function initStagger() {
  prepareStagger();
  const items = $$('[data-stagger]');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  // Animasi dimainkan ulang setiap elemen masuk ke layar (termasuk saat kembali ke atas)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.target.classList.toggle('is-visible', en.isIntersecting));
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}

/* Hero: intro dimainkan ulang setiap kali hero terlihat */
function initHeroIntro() {
  const hero = $('#home');
  if (!hero) return;
  if (reduce || !('IntersectionObserver' in window)) { hero.classList.add('is-in'); return; }
  const io = new IntersectionObserver(([en]) => hero.classList.toggle('is-in', en.isIntersecting), { threshold: 0.25 });
  io.observe(hero);
}

/* Indikator tab yang bergeser mengikuti tab aktif */
let indicator = null;
export function updateTabIndicator() {
  const tabs = $('#tabs');
  if (!tabs || !indicator) return;
  const active = $('.tab[aria-selected="true"]', tabs);
  if (!active) return;
  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.height = `${active.offsetHeight}px`;
  indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
}

function initTabIndicator() {
  const tabs = $('#tabs');
  if (!tabs) return;
  indicator = document.createElement('span');
  indicator.className = 'tab-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  tabs.prepend(indicator);
  updateTabIndicator();
  window.addEventListener('resize', updateTabIndicator);
  if (document.fonts?.ready) document.fonts.ready.then(updateTabIndicator);
}

/* Kartu 3D mengikuti kursor (desktop saja) */
function initTilt() {
  if (reduce || !finePointer) return;
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest?.('[data-tilt]');
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = 'transform .15s ease-out';
    el.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
  });
  document.addEventListener('pointerout', (e) => {
    const el = e.target.closest?.('[data-tilt]');
    if (!el || el.contains(e.relatedTarget)) return;
    el.style.transition = 'transform .5s ease';
    el.style.transform = '';
  });
}

/* Tombol yang sedikit tertarik ke kursor */
function initMagnetic() {
  if (reduce || !finePointer) return;
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest?.('[data-magnetic]');
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.15;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  });
  document.addEventListener('pointerout', (e) => {
    const el = e.target.closest?.('[data-magnetic]');
    if (!el || el.contains(e.relatedTarget)) return;
    el.style.transform = '';
  });
}

/* Efek ripple saat tombol ditekan */
function initRipple() {
  if (reduce) return;
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest?.('.btn');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const span = document.createElement('span');
    const size = Math.max(r.width, r.height) * 2;
    span.className = 'ripple';
    span.style.width = span.style.height = `${size}px`;
    span.style.left = `${e.clientX - r.left - size / 2}px`;
    span.style.top = `${e.clientY - r.top - size / 2}px`;
    btn.appendChild(span);
    span.addEventListener('animationend', () => span.remove());
  });
}

/* Angka hitung mundur berganti dengan animasi */
function initDigitFlip() {
  if (reduce || !('MutationObserver' in window)) return;
  const mo = new MutationObserver((muts) => {
    muts.forEach((m) => {
      const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!el) return;
      el.classList.remove('tick');
      void el.offsetWidth;
      el.classList.add('tick');
    });
  });
  $$('[data-u]').forEach((el) => mo.observe(el, { childList: true, characterData: true, subtree: true }));
  document.addEventListener('animationend', (e) => {
    if (e.target.matches?.('[data-u]')) e.target.classList.remove('tick');
  });
}

/* Ikon tema berputar saat diganti */
function initThemeSpin() {
  const btn = $('#theme-toggle');
  if (!btn || reduce) return;
  btn.addEventListener('click', () => {
    const slot = $('#theme-icon');
    slot.classList.remove('spin');
    void slot.offsetWidth;
    slot.classList.add('spin');
  });
}

export function initMotion() {
  splitHeroTitle();
  initHeroIntro();
  scrollProgress();
  heroParallax();
  initStagger();
  initTabIndicator();
  initTilt();
  initMagnetic();
  initRipple();
  initDigitFlip();
  initThemeSpin();
}

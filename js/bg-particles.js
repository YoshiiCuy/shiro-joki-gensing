// Animasi background: partikel canvas yang saling terhubung dan menjauhi kursor.
// Diadaptasi dari Portfolio Yoshii; warna disesuaikan dengan aksen Shiro dan mengikuti tema terang/gelap.
// Modul mandiri: tidak membaca atau mengubah bagian lain dari situs.

const canvas = document.querySelector('.bg-canvas');
const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;

if (ctx) {
  const CONFIG = { count: 60, minSize: 1.2, maxSize: 3, speed: 0.5, connectionDist: 130, mouseRadius: 120 };

  // Warna per tema. Dark memakai aksen #8FB4E3, Light memakai aksen #2C6BAF agar kontras di latar terang.
  const PALETTES = {
    dark:  { sat: 70, light: 74, alpha: [0.45, 0.95], line: '143, 180, 227', lineAlpha: 0.32 },
    light: { sat: 62, light: 42, alpha: [0.40, 0.85], line: '44, 107, 175',  lineAlpha: 0.30 },
  };
  const HUE_MIN = 204; // rentang hue biru, sekitar aksen Shiro
  const HUE_RANGE = 22;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let width = 0;
  let height = 0;
  let particles = [];
  let palette = PALETTES.dark;
  const mouse = { x: null, y: null };

  const readTheme = () => {
    palette = document.documentElement.dataset.theme === 'light' ? PALETTES.light : PALETTES.dark;
  };

  const targetCount = () =>
    Math.min(Math.round((width * height) / 15000) + 30, CONFIG.count);

  const makeParticle = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * (CONFIG.maxSize - CONFIG.minSize) + CONFIG.minSize,
    vx: (Math.random() - 0.5) * CONFIG.speed,
    vy: (Math.random() - 0.5) * CONFIG.speed * 0.8,
    hue: Math.random() * HUE_RANGE + HUE_MIN,
    a: Math.random(), // 0..1, dipetakan ke rentang alpha tema aktif
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = targetCount();
    while (particles.length < target) particles.push(makeParticle());
    if (particles.length > target) particles.length = target;
    if (reduce) draw();
  };

  const update = () => {
    const { x: mx, y: my } = mouse;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (mx !== null) {
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < CONFIG.mouseRadius) {
          const force = (CONFIG.mouseRadius - dist) / CONFIG.mouseRadius;
          const angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * force * 3;
          p.y -= Math.sin(angle) * force * 3;
        }
      }

      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -20) p.y = height + 10;
      if (p.y > height + 20) p.y = -10;
    }
  };

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const { sat, light, alpha, line, lineAlpha } = palette;

    for (const p of particles) {
      const a = alpha[0] + p.a * (alpha[1] - alpha[0]);
      const color = `hsla(${p.hue}, ${sat}%, ${light}%, `;
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.4);
      grad.addColorStop(0, `${color}${a})`);
      grad.addColorStop(1, `${color}0)`);
      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    const maxDist = CONFIG.connectionDist;
    ctx.lineWidth = 0.6;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${line}, ${lineAlpha * (1 - dist / maxDist)})`;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  const loop = () => {
    if (!document.hidden) { update(); draw(); }
    requestAnimationFrame(loop);
  };

  readTheme();
  resize();
  window.addEventListener('resize', resize);

  // Ganti warna partikel saat tema berubah (otomatis WIB maupun toggle manual).
  new MutationObserver(() => { readTheme(); if (reduce) draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  if (reduce) {
    draw(); // satu frame statis, tanpa gerakan
  } else {
    if (finePointer) {
      window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
      document.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
    }
    loop();
  }
}

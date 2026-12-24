// Background "pixel blast": awan piksel dengan dithering yang bergeser pelan, berkilau,
// menyala di dekat kursor, dan beriak saat diklik/ditekan. Terinspirasi React Bits (Pixel Blast).
// WebGL murni tanpa library. Bukan partikel: seluruhnya dihitung per-piksel di shader.
// Modul mandiri; warna mengikuti tema terang/gelap Shiro.

const canvas = document.querySelector('.bg-canvas');
const gl = canvas && canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });

const MAX_RIPPLES = 6;
const RIPPLE_LIFE = 1.6; // detik
const CURSOR_RADIUS = 170; // piksel canvas

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform float uPixel;
uniform vec3 uColor;
uniform float uAlpha;
uniform vec3 uMouse;      // xy = posisi (px), z = kekuatan 0..1
uniform vec3 uRip[${MAX_RIPPLES}]; // xy = pusat (px), z = umur (detik), < 0 = tidak aktif

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.02 + vec2(17.1, 9.7); a *= .5; }
  return v;
}
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(.5 * a) * .25 + bayer2(a); }

void main(){
  vec2 frag = gl_FragCoord.xy / uPixel;
  vec2 cell = floor(frag);
  vec2 local = fract(frag);
  vec2 c = (cell + .5) * uPixel;
  vec2 uv = c / uRes.y;
  float t = uTime;

  // Awan: fbm dengan domain warp, bergeser pelan
  vec2 q = uv * 2.3 + vec2(t * .022, -t * .014);
  vec2 w = vec2(fbm(q + vec2(0., t * .03)), fbm(q + vec2(5.2, 1.3)));
  float n = fbm(q + 1.6 * w);
  float v = smoothstep(.46, .86, n);

  // Kilau halus per piksel
  v += (hash(cell + floor(t * 1.5)) - .5) * .14 * v;

  // Menyala di dekat kursor
  v += uMouse.z * smoothstep(${CURSOR_RADIUS}., 0., distance(c, uMouse.xy)) * .8;

  // Riak dari klik
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec3 r = uRip[i];
    if (r.z >= 0.) {
      float x = (distance(c, r.xy) - r.z * 420.) / 36.;
      v += exp(-x * x) * (1. - r.z / ${RIPPLE_LIFE.toFixed(1)}) * .9;
    }
  }
  v = clamp(v, 0., 1.);

  // Dithering Bayer 8x8 lalu bentuk kotak piksel dengan celah 1 px
  float on = step(bayer8(cell), v);
  float sq = step(1. / uPixel, local.x) * step(1. / uPixel, local.y);
  float a = uAlpha * on * sq * (.72 + .28 * v);
  gl_FragColor = vec4(uColor * a, a);
}`;

if (gl) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Warna dan ketebalan per tema (turunan aksen Shiro). Dark: biru muda terang #AACDF7, Light: biru tua #1C5496.
  const PALETTES = {
    dark:  { color: [170 / 255, 205 / 255, 247 / 255], alpha: 0.52 },
    light: { color: [28 / 255, 84 / 255, 150 / 255],   alpha: 0.42 },
  };

  let prog, loc, lost = false;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, s: 0, inside: false };
  const ripples = [];
  const ripData = new Float32Array(MAX_RIPPLES * 3);
  let pixel = 4;
  let rafId = 0;
  let last = 0;
  const t0 = performance.now() - Math.random() * 60000;
  const STATIC_TIME = 14;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };

  const setup = () => {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    loc = {};
    ['uRes', 'uTime', 'uPixel', 'uColor', 'uAlpha', 'uMouse', 'uRip'].forEach((n) => { loc[n] = gl.getUniformLocation(prog, n); });
    gl.clearColor(0, 0, 0, 0);
  };

  const resize = () => {
    canvas.width = Math.max(1, Math.ceil(window.innerWidth));
    canvas.height = Math.max(1, Math.ceil(window.innerHeight));
    gl.viewport(0, 0, canvas.width, canvas.height);
    pixel = Math.max(3, Math.round(window.innerWidth / 320)); // 3 px di ponsel, 4 px di laptop
    draw(reduce ? STATIC_TIME : (performance.now() - t0) / 1000); // gambar ulang langsung agar tidak berkedip saat ukuran berubah
  };

  const palette = () => (document.documentElement.dataset.theme === 'light' ? PALETTES.light : PALETTES.dark);

  function draw(time) {
    if (lost) return;
    const pal = palette();
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(loc.uRes, canvas.width, canvas.height);
    gl.uniform1f(loc.uTime, time);
    gl.uniform1f(loc.uPixel, pixel);
    gl.uniform3f(loc.uColor, pal.color[0], pal.color[1], pal.color[2]);
    gl.uniform1f(loc.uAlpha, pal.alpha);
    gl.uniform3f(loc.uMouse, mouse.x, mouse.y, mouse.s);

    const now = performance.now();
    for (let i = 0; i < MAX_RIPPLES; i++) {
      const r = ripples[i];
      const age = r ? (now - r.t) / 1000 : -1;
      ripData[i * 3] = r ? r.x : 0;
      ripData[i * 3 + 1] = r ? r.y : 0;
      ripData[i * 3 + 2] = r && age < RIPPLE_LIFE ? age : -1;
    }
    gl.uniform3fv(loc.uRip, ripData);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const frame = (now) => {
    rafId = requestAnimationFrame(frame);
    if (document.hidden || now - last < 33) return; // sekitar 30 fps, cukup untuk gaya piksel
    last = now;
    // Kursor dihaluskan; kekuatan memudar saat kursor keluar
    mouse.x += (mouse.tx - mouse.x) * 0.18;
    mouse.y += (mouse.ty - mouse.y) * 0.18;
    mouse.s += ((mouse.inside ? 1 : 0) - mouse.s) * 0.12;
    while (ripples.length && (performance.now() - ripples[0].t) / 1000 > RIPPLE_LIFE) ripples.shift();
    draw((performance.now() - t0) / 1000);
  };

  // Posisi dipetakan ke koordinat canvas (asal di kiri bawah)
  const toCanvas = (e) => [e.clientX * (canvas.width / window.innerWidth), canvas.height - e.clientY * (canvas.height / window.innerHeight)];

  try {
    setup();
    resize();
    window.addEventListener('resize', resize);
    new MutationObserver(() => { if (reduce) draw(STATIC_TIME); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    if (reduce) {
      draw(STATIC_TIME); // satu frame statis
    } else {
      if (finePointer) {
        window.addEventListener('pointermove', (e) => {
          const [x, y] = toCanvas(e);
          if (!mouse.inside && mouse.s < 0.02) { mouse.x = x; mouse.y = y; }
          mouse.tx = x; mouse.ty = y; mouse.inside = true;
        }, { passive: true });
        document.addEventListener('mouseleave', () => { mouse.inside = false; });
      }
      window.addEventListener('pointerdown', (e) => {
        const [x, y] = toCanvas(e);
        ripples.push({ x, y, t: performance.now() });
        if (ripples.length > MAX_RIPPLES) ripples.shift();
      }, { passive: true });
      rafId = requestAnimationFrame(frame);
    }

    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; cancelAnimationFrame(rafId); });
    canvas.addEventListener('webglcontextrestored', () => {
      lost = false;
      setup(); resize();
      if (!reduce) rafId = requestAnimationFrame(frame);
    });
  } catch (err) {
    console.warn('Background piksel tidak aktif:', err);
    canvas.hidden = true; // latar gradasi dasar tetap tampil
  }
}

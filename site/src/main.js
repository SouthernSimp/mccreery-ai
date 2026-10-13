import './styles.css';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { sendBrief, shapeAt } from './site.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const smooth = t => t * t * (3 - 2 * t);
$('#yr').textContent = new Date().getFullYear();

/* ── email copy ── */
$('#copy').addEventListener('click', e => {
  const b = e.currentTarget;
  navigator.clipboard.writeText('nate@mccreery.ai').then(() => b.textContent = 'Copied', () => {
    const r = document.createRange(); r.selectNodeContents($('#email')); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Selected';
  });
});

/* ── project brief: three steps, sent through the existing contact API ── */
{
  let step = 0, sending = false;
  const form = $('#brief-form'), next = $('#next-step'), back = $('#back'), formError = $('#form-error');
  const titles = ['What would you like to do?', 'What’s getting in the way?', 'Where can I reach you?'];
  const show = () => {
    form.querySelectorAll('[data-step]').forEach(d => d.hidden = +d.dataset.step !== step);
    form.querySelectorAll('.steps i').forEach((d, i) => d.classList.toggle('on', i <= step));
    $('#step-title').textContent = titles[step]; $('#step-count').textContent = `Project brief · ${step + 1} of 3`;
    back.hidden = step === 0; next.textContent = step === 2 ? 'Send my brief ↗' : 'Continue →';
  };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = [...form.querySelectorAll(`[data-step="${step}"] [required]`)].find(f => !f.checkValidity());
    if (bad) { bad.reportValidity(); return; }
    if (step < 2) { step++; show(); $('#step-title').focus(); return; }
    if (sending) return;
    sending = true; next.disabled = back.disabled = true; next.textContent = 'Sending…'; formError.hidden = true;
    try {
      $('#done-msg').textContent = await sendBrief(Object.fromEntries(new FormData(form)));
      form.hidden = true; $('#done').hidden = false;
    } catch (err) {
      formError.textContent = err.message; formError.hidden = false;
    } finally {
      sending = false; next.disabled = back.disabled = false; if (!form.hidden) show();
    }
  });
  back.addEventListener('click', () => { step--; show(); $('#step-title').focus(); });
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer = null;
if (!reduce) { try { renderer = new THREE.WebGLRenderer({ canvas: $('#sky'), antialias: false, alpha: true }); } catch (e) { renderer = null; } }
if (!renderer) root.classList.add('static');
else motion(renderer);

function motion(renderer) {
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add('loading');
  const lenis = new Lenis({ lerp: .085 });
  lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); lenis.stop();
  const unlock = () => { root.classList.remove('loading'); lenis.start(); };
  setTimeout(unlock, 9000); // never leave the page locked if something stalls
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const el = document.querySelector(a.getAttribute('href')); if (!el) return;
    e.preventDefault(); lenis.scrollTo(el, { duration: 2.2 });
  });

  /* ===================== the particle sky ===================== */
  const T = THREE;
  const PR = Math.min(devicePixelRatio || 1, 2); renderer.setPixelRatio(PR);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 100); cam.position.z = 14;
  const N = innerWidth < 760 ? 7000 : 13000;
  const cur = new Float32Array(N * 3), col = new Float32Array(N * 3), sz = new Float32Array(N), delay = new Float32Array(N), seed = new Float32Array(N), star = new Float32Array(N * 3);
  const isStar = i => i % 5 === 0;
  for (let i = 0; i < N; i++) {
    seed[i] = Math.random(); delay[i] = Math.random() * .35; sz[i] = isStar(i) ? .35 + Math.random() * .7 : .7 + Math.random() * 1.2;
    star[i * 3] = (Math.random() - .5) * 46; star[i * 3 + 1] = (Math.random() - .5) * 30; star[i * 3 + 2] = -6 - Math.random() * 20;
    cur[i * 3] = (Math.random() - .5) * .4; cur[i * 3 + 1] = (Math.random() - .5) * .4; cur[i * 3 + 2] = (Math.random() - .5) * .4;
    col[i * 3] = 1; col[i * 3 + 1] = .5; col[i * 3 + 2] = .2;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(cur, 3));
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  geo.setAttribute('aSize', new T.BufferAttribute(sz, 1));
  const mat = new T.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPR: { value: PR }, uScale: { value: 1 } },
    vertexShader: `attribute float aSize; attribute vec3 color; varying vec3 vC; uniform float uTime, uPR, uScale;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float tw = .7 + .3 * sin(uTime * 2.2 + aSize * 61.0);
        gl_PointSize = aSize * uPR * uScale * tw * 54.0 / -mv.z; vC = color; }`,
    fragmentShader: `varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float a = pow(1.0 - d * 2.0, 1.6); gl_FragColor = vec4(vC * a * 1.05, a); }`,
    transparent: true, depthWrite: false, blending: T.AdditiveBlending
  });
  const cloud = new T.Points(geo, mat); scene.add(cloud);

  const PAL = { cream: [.93, .91, .88], sun: [1, .42, .17], peach: [1, .75, .55], blue: [.36, .55, 1], dim: [.55, .55, .62] };
  const pick = () => { const r = Math.random(); return r < .5 ? PAL.cream : r < .7 ? PAL.peach : r < .85 ? PAL.sun : PAL.blue; };

  // draw a shape on a 2D canvas, sample its filled pixels into particle targets (with the pixel's own color)
  function sample(draw, W = 1000, H = 600) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    draw(g, W, H);
    const d = g.getImageData(0, 0, W, H).data, pts = [];
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { const k = (y * W + x) * 4; if (d[k + 3] > 120) pts.push(x, y, d[k] / 255, d[k + 1] / 255, d[k + 2] / 255); }
    return { pts, W, H };
  }
  const rrect = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const CREAM = '#ece9e2', SUN = '#ff6a2b', BLUE = '#5b8cff', PEACH = '#ffbf8c';
  const DRAW = {
    handled: (g, W, H) => { const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, PEACH); gr.addColorStop(.5, CREAM); gr.addColorStop(1, SUN); g.fillStyle = gr; let fs = 300; g.font = `800 ${fs}px "Funnel Display", sans-serif`; fs *= Math.min(1, (W * .94) / g.measureText('HANDLED').width); g.font = `800 ${fs}px "Funnel Display", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HANDLED', W / 2, H / 2); },
    chat: g => { g.fillStyle = CREAM; rrect(g, 170, 110, 660, 320, 110); g.fill(); g.beginPath(); g.moveTo(260, 400); g.lineTo(220, 520); g.lineTo(380, 420); g.fill(); g.fillStyle = SUN; [380, 500, 620].forEach(x => { g.beginPath(); g.arc(x, 270, 42, 0, 7); g.fill(); }); },
    doc: g => { g.fillStyle = CREAM; g.beginPath(); g.moveTo(320, 30); g.lineTo(600, 30); g.lineTo(690, 120); g.lineTo(690, 570); g.lineTo(320, 570); g.closePath(); g.fill(); g.fillStyle = BLUE; [[370, 150, 180], [370, 210, 260], [370, 270, 220], [370, 330, 250], [370, 390, 150]].forEach(([x, y, w]) => { rrect(g, x, y, w, 22, 11); g.fill(); }); g.fillStyle = SUN; g.beginPath(); g.arc(660, 480, 96, 0, 7); g.fill(); g.strokeStyle = CREAM; g.lineWidth = 26; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(612, 482); g.lineTo(646, 516); g.lineTo(712, 446); g.stroke(); },
    grid: g => { const cs = [CREAM, BLUE, CREAM, SUN, CREAM, BLUE, CREAM, BLUE, PEACH]; for (let k = 0; k < 9; k++) { g.fillStyle = cs[k]; rrect(g, 290 + (k % 3) * 150, 75 + Math.floor(k / 3) * 150, 125, 125, 26); g.fill(); } },
    house: g => { g.fillStyle = CREAM; g.beginPath(); g.moveTo(500, 40); g.lineTo(790, 280); g.lineTo(730, 280); g.lineTo(730, 560); g.lineTo(270, 560); g.lineTo(270, 280); g.lineTo(210, 280); g.closePath(); g.fill(); g.fillStyle = SUN; rrect(g, 445, 380, 110, 180, 18); g.fill(); g.fillStyle = BLUE; rrect(g, 320, 320, 90, 90, 14); g.fill(); rrect(g, 590, 320, 90, 90, 14); g.fill(); },
    path: g => { g.strokeStyle = CREAM; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); for (let x = 60; x <= 940; x += 4) { const y = 300 + Math.sin((x - 60) / 880 * Math.PI * 2.5) * 70; x === 60 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.fillStyle = SUN; [100, 300, 500, 700, 900].forEach(x => { const y = 300 + Math.sin((x - 60) / 880 * Math.PI * 2.5) * 70; g.beginPath(); g.arc(x, y, 34, 0, 7); g.fill(); }); },
    sun: g => { g.strokeStyle = 'rgba(91,140,255,.9)'; g.lineWidth = 8; [250, 330, 410].forEach(r => { g.beginPath(); g.arc(500, 420, r, Math.PI, 0); g.stroke(); }); const gr = g.createRadialGradient(450, 300, 20, 500, 420, 190); gr.addColorStop(0, '#ffd8b0'); gr.addColorStop(.55, SUN); gr.addColorStop(1, '#c4400f'); g.fillStyle = gr; g.beginPath(); g.arc(500, 420, 180, Math.PI, 0); g.fill(); g.fillStyle = CREAM; g.fillRect(0, 414, 1000, 12); },
  };
  const samples = {};
  // [center x, center y, max width, max height] in world units; each shape is scaled to fit its box
  const PLACE = d => ({
    handled: d ? [0, .9, 12.5, 3.2] : [0, 2.1, 9, 2.2],
    chat: d ? [3.5, -.1, 6.4, 4.8] : [0, 2.5, 9, 3.2], doc: d ? [3.5, -.1, 6.4, 5.2] : [0, 2.5, 9, 3.4], grid: d ? [3.5, -.1, 6.4, 4.8] : [0, 2.5, 9, 3.2], house: d ? [3.5, -.2, 6.4, 5] : [0, 2.5, 9, 3.3],
    path: d ? [0, -2.2, 13.5, 2.4] : [0, 3.3, 9, 1.4], sun: d ? [0, 1.2, 12, 6.4] : [0, 2.5, 9, 3.4], ring: d ? [3.9, 0, 3] : [0, 2.6, 1.7],
  });
  const shapes = {};
  let halfH = 1, halfW = 1;
  function build() {
    const P = PLACE(innerWidth > 760);
    for (const name in DRAW) {
      const { pts } = samples[name], n = pts.length / 5, [cx, cy, bw, bh] = P[name];
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (let k = 0; k < pts.length; k += 5) { const x = pts[k], y = pts[k + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const sc = Math.min(Math.min(bw, halfW * 1.72) / (x1 - x0), bh / (y1 - y0)), mx0 = (x0 + x1) / 2, my0 = (y0 + y1) / 2;
      const pos = new Float32Array(N * 3), c = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const j = i * 3;
        if (isStar(i)) { pos[j] = star[j]; pos[j + 1] = star[j + 1]; pos[j + 2] = star[j + 2]; c.set(PAL.dim, j); continue; }
        const k = Math.floor(Math.random() * n) * 5;
        pos[j] = cx + (pts[k] - mx0) * sc; pos[j + 1] = cy - (pts[k + 1] - my0) * sc; pos[j + 2] = (Math.random() - .5) * .9;
        c[j] = pts[k + 2]; c[j + 1] = pts[k + 3]; c[j + 2] = pts[k + 4];
      }
      shapes[name] = { pos, col: c };
    }
    // chaos: a drifting swarm across the whole screen
    { const base = new Float32Array(N * 3), c = new Float32Array(N * 3), pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) { const j = i * 3; if (isStar(i)) { base[j] = star[j]; base[j + 1] = star[j + 1]; base[j + 2] = star[j + 2]; c.set(PAL.dim, j); continue; }
        base[j] = (Math.random() - .5) * halfW * 2.05; base[j + 1] = (Math.random() - .5) * halfH * 2.05; base[j + 2] = -5 + Math.random() * 8; c.set(pick(), j); }
      shapes.chaos = { pos, col: c, dyn(t) { for (let i = 0; i < N; i++) { const j = i * 3, s = seed[i] * 6.28; pos[j] = base[j] + Math.sin(t * .23 + base[j + 1] * .35 + s) * .7; pos[j + 1] = base[j + 1] + Math.cos(t * .19 + base[j] * .3 + s) * .6; pos[j + 2] = base[j + 2] + Math.sin(t * .3 + s) * .5; } } }; }
    // ring: an orbit of points that keeps turning
    { const [cx, cy, R] = P.ring, th = new Float32Array(N), ph = new Float32Array(N), c = new Float32Array(N * 3), pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) { th[i] = Math.random() * 6.283; ph[i] = Math.random() * 6.283; c.set(isStar(i) ? PAL.dim : (Math.random() < .55 ? PAL.blue : Math.random() < .7 ? PAL.cream : PAL.sun), i * 3); }
      shapes.ring = { pos, col: c, dyn(t) { const ct = Math.cos(1.05), st = Math.sin(1.05); for (let i = 0; i < N; i++) { const j = i * 3; if (isStar(i)) { pos[j] = star[j]; pos[j + 1] = star[j + 1]; pos[j + 2] = star[j + 2]; continue; }
        const a = th[i] + t * .18, rr = R + Math.cos(ph[i]) * .38 * (1 + seed[i]), x = Math.cos(a) * rr, z = Math.sin(a) * rr, y = Math.sin(ph[i]) * .38;
        pos[j] = cx + x; pos[j + 1] = cy + y * ct - z * st * .45; pos[j + 2] = y * st + z * ct; } } }; }
  }
  function size() {
    const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    halfH = cam.position.z * Math.tan(20 * Math.PI / 180); halfW = halfH * cam.aspect;
    mat.uniforms.uScale.value = Math.min(1.25, Math.max(.75, h / 900));
  }

  /* scroll → which two shapes, and how far between them */
  const secs = $$('[data-shape]'), seq = secs.map(s => s.dataset.shape);
  let centers = [];
  const measure = () => { centers = secs.map(s => { const r = s.getBoundingClientRect(); return r.top + scrollY + r.height / 2; }); };

  const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: false };
  addEventListener('pointermove', e => { ptr.tx = e.clientX / innerWidth * 2 - 1; ptr.ty = e.clientY / innerHeight * 2 - 1; ptr.on = true; }, { passive: true });
  document.addEventListener('pointerleave', () => ptr.on = false);

  let gathered = true, vel = 0;
  const clock = new T.Clock();
  function frame() {
    const t = clock.getElapsedTime(); mat.uniforms.uTime.value = t;
    ptr.x += (ptr.tx - ptr.x) * .08; ptr.y += (ptr.ty - ptr.y) * .08;
    vel += (Math.min(60, Math.abs(lenis.velocity)) - vel) * .1;
    const [k, f] = shapeAt(centers, scrollY + innerHeight / 2), A = shapes[seq[k]], B = shapes[seq[k + 1]];
    if (A.dyn) A.dyn(t); if (B.dyn && B !== A) B.dyn(t);
    const amp = .02 + vel * .006, mx = ptr.x * halfW, my = -ptr.y * halfH, R = 1.5;
    const ap = A.pos, bp = B.pos, ac = A.col, bc = B.col;
    for (let i = 0; i < N; i++) {
      const j = i * 3, s = seed[i];
      let tx, ty, tz;
      if (gathered) { tx = (s - .5) * .5; ty = (delay[i] - .17) * 1.4; tz = 0; }
      else {
        const e = smooth(clamp((f - delay[i]) / .65)), bulge = Math.sin(e * Math.PI);
        tx = ap[j] + (bp[j] - ap[j]) * e + Math.sin(t * 1.7 + s * 40) * amp + bulge * (s - .5) * 2.2;
        ty = ap[j + 1] + (bp[j + 1] - ap[j + 1]) * e + Math.cos(t * 1.3 + s * 33) * amp;
        tz = ap[j + 2] + (bp[j + 2] - ap[j + 2]) * e + bulge * (delay[i] - .17) * 16;
        col[j] = ac[j] + (bc[j] - ac[j]) * e; col[j + 1] = ac[j + 1] + (bc[j + 1] - ac[j + 1]) * e; col[j + 2] = ac[j + 2] + (bc[j + 2] - ac[j + 2]) * e;
      }
      let x = cur[j] + (tx - cur[j]) * .12, y = cur[j + 1] + (ty - cur[j + 1]) * .12;
      cur[j + 2] += (tz - cur[j + 2]) * .12;
      if (ptr.on && !isStar(i)) { const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy; if (d2 < R * R) { const q = (1 - Math.sqrt(d2) / R) * .32; x += dx * q; y += dy * q; } }
      cur[j] = x; cur[j + 1] = y;
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true;
    const spin = Math.sin(f * Math.PI) * .55 * (k % 2 ? -1 : 1);
    cloud.rotation.y += ((ptr.x * .16 + spin) - cloud.rotation.y) * .08;
    cloud.rotation.x += ((ptr.y * .07) - cloud.rotation.x) * .08;
    cam.position.z = 14 + vel * .02;
    renderer.render(scene, cam);
  }

  /* ===================== copy motion ===================== */
  // split headings into letters, keeping words intact
  $$('.kin').forEach(h => {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          [...part].forEach(ch => { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.appendChild(c); });
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else walk(n);
    });
    h.setAttribute('aria-label', h.textContent); walk(h);
  });
  $$('.kin:not(.hero-h)').forEach(h => gsap.from($$('.c', h), { yPercent: 120, rotationX: -95, opacity: 0, ease: 'power2.out', stagger: .025, scrollTrigger: { trigger: h, start: 'top 92%', end: 'top 55%', scrub: .8 } }));
  // hero words blow apart as the particles take over
  $$('.hero-h .w').forEach(w => gsap.to(w, { x: () => (Math.random() - .5) * 500, y: () => -120 - Math.random() * 300, rotation: () => (Math.random() - .5) * 60, opacity: 0, filter: 'blur(10px)', ease: 'power1.in', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 30%', scrub: true } }));
  gsap.to('.hero .lede, .hero .ctas, .hero .eyebrow, .hint', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '45% top', scrub: true } });
  $$('.card, .case, .form-card').forEach(el => gsap.from(el, { y: 80, rotationX: -18, transformPerspective: 900, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' } }));
  gsap.from('.statement p', { opacity: 0, y: 40, filter: 'blur(8px)', ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 40%', end: 'top 0%', scrub: true } });
  gsap.from('.step', { y: 50, opacity: 0, stagger: .12, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.steps', start: 'top 85%' } });
  gsap.from('.cta .row > *', { y: 30, opacity: 0, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.cta .row', start: 'top 92%' } });
  gsap.from('.brief .lead, .brief .mail', { y: 30, opacity: 0, stagger: .1, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.brief', start: 'top 75%' } });
  gsap.from('.wordmark', { yPercent: 60, opacity: 0, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  const nav = $('.nav');
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => nav.classList.toggle('hide', s.direction === 1 && s.scroll() > 300) });

  if (!matchMedia('(pointer:fine)').matches) $('.hint').innerHTML = '<i></i>Scroll and watch them land.';
  else {
    const ring = $('.cursor'), cx = gsap.quickTo(ring, 'x', { duration: .35, ease: 'power3' }), cy = gsap.quickTo(ring, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); });
    $$('a, button, input, textarea').forEach(el => { el.addEventListener('mouseenter', () => gsap.to(ring, { scale: 1.8, borderColor: '#ff6a2b', duration: .3 })); el.addEventListener('mouseleave', () => gsap.to(ring, { scale: 1, borderColor: 'rgba(236,233,226,.6)', duration: .3 })); });
  }

  /* ===================== boot ===================== */
  const fonts = Promise.race([document.fonts.load('800 236px "Funnel Display"'), new Promise(r => setTimeout(r, 1800))]).catch(() => {});
  const n = { v: 0 }, ldn = $('#ldn');
  gsap.set('.hero-h .c', { yPercent: 110, opacity: 0 });
  gsap.set('.hero .eyebrow, .hero .lede, .hero .ctas, .nav .wrap > *, .hint', { opacity: 0, y: 24 });
  const ld = gsap.timeline({ paused: true })
    .to(n, { v: 100, duration: 2.2, ease: 'power2.inOut', onUpdate: () => ldn.textContent = String(Math.round(n.v)).padStart(2, '0') }, 0)
    .from('#loader .ring', { scale: 0, transformOrigin: '50% 50%', opacity: 0, stagger: .15, duration: 1, ease: 'expo.out' }, .1)
    .from('#loader .hz', { scaleX: 0, transformOrigin: '50% 50%', duration: 1, ease: 'expo.inOut' }, .2)
    .fromTo('#loader .lsun', { attr: { cy: 60 } }, { attr: { cy: 0 }, duration: 1.6, ease: 'power3.out' }, .5)
    .to('#loader svg', { scale: .2, opacity: 0, duration: .6, ease: 'power3.in' }, 2.35)
    .to('#loader .cap, #loader .n', { opacity: 0, duration: .4 }, 2.35)
    .add(() => { gathered = false; }, 2.75)
    .to('#loader', { backgroundColor: 'rgba(5,7,13,0)', duration: .9, ease: 'power2.out' }, 2.75)
    .add(() => { $('#loader').remove(); unlock(); measure(); ScrollTrigger.refresh(); }, 3.6)
    .to('.nav .wrap > *', { opacity: 1, y: 0, stagger: .06, duration: .8, ease: 'expo.out' }, 3.0)
    .to('.hero .eyebrow', { opacity: 1, y: 0, duration: .8, ease: 'expo.out' }, 3.0)
    .to('.hero-h .c', { yPercent: 0, opacity: 1, stagger: .022, duration: 1.1, ease: 'expo.out' }, 3.05)
    .to('.hero .lede, .hero .ctas, .hint', { opacity: 1, y: 0, stagger: .08, duration: .9, ease: 'expo.out' }, 3.5);
  fonts.then(() => {
    for (const k in DRAW) samples[k] = k === 'handled' ? sample(DRAW[k], 1400, 420) : sample(DRAW[k]);
    size(); build(); measure();
    gsap.ticker.add(frame);
    ld.play();
  });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); build(); measure(); }, 150); });
  ScrollTrigger.addEventListener('refresh', measure);
}

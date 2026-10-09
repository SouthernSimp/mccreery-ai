import './styles.css';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { filmProgress, sendBrief } from './site.js';

(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ramp = (v, a, b) => clamp((v - a) / (b - a));
  const win = (v, a, b, f = .04) => Math.min(ramp(v, a, a + f), 1 - ramp(v, b - f, b));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const G = gsap, ST = ScrollTrigger;
  const stage = $('#stage'), ptr = { x: 0, y: 0 };
  let thoughts = null;
  $('#yr').textContent = new Date().getFullYear();

  /* ── ridgelines: sums of sines, one generator for every hill on the page ── */
  function ridge(w, h, base, amp, waves, seed) {
    let d = `M0 ${h} `;
    for (let x = 0; x <= w; x += w / 100) d += `L${x.toFixed(1)} ${(base - amp * waves.reduce((s, [f, k], i) => s + k * Math.sin(x * f + seed * (i + 1)), 0)).toFixed(1)} `;
    return d + `L${w} ${h}Z`;
  }
  const RIDGE = [[120, 60, [[.004, 1], [.011, .4], [.023, .15]], 1.3], [170, 55, [[.005, 1], [.013, .35], [.03, .12]], 4.1], [220, 45, [[.006, 1], [.017, .3], [.04, .1]], 2.2], [250, 38, [[.0045, 1], [.012, .35], [.05, .08]], 5.7], [200, 70, [[.003, 1], [.009, .4], [.02, .1]], 3.3]];
  $$('[data-ridge]').forEach(svg => { const [b, a, w, s] = RIDGE[svg.dataset.ridge]; svg.querySelector('path').setAttribute('d', ridge(1600, 400, b, a, w, s)); });
  $$('[data-mini]').forEach(svg => { const i = +svg.dataset.mini, path = svg.querySelector('path'); path.setAttribute('d', ridge(800, 300, 90 + (i % 3) * 30, 40 - (i % 3) * 8, [[.007, 1], [.019, .35], [.04, .1]], i * 1.7 + .4)); path.setAttribute('fill', svg.dataset.fill); });

  /* ── stars ── */
  function stars(canvas, n) {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), ctx = canvas.getContext('2d');
    canvas.width = r.width * dpr; canvas.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let i = 0; i < n; i++) {
      const x = Math.random() * r.width, y = Math.random() * r.height * .7, s = Math.random() * 1.3 + .2;
      ctx.fillStyle = `rgba(236,233,226,${(Math.random() * .7 + .2) * (1 - y / r.height)})`;
      ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
    }
  }
  const drawStars = () => { stars($('#stars'), Math.round(innerWidth / 4)); $$('[data-stars]').forEach(c => stars(c, 120)); };

  /* ── sky palettes ── */
  const SKIES = {
    morning:   { sky: ['#8fa3c9', '#d6b6c6', '#f6cfa8'], sun: '#ffa966', ridges: ['#a395b0', '#76708a', '#4e5a48', '#1d2419'], stars: 0, y: 56 },
    afternoon: { sky: ['#4a71b0', '#9cb2d6', '#ead8c4'], sun: '#ffcf86', ridges: ['#8b96ad', '#5f6b82', '#475a3d', '#192117'], stars: 0, y: 30 },
    evening:   { sky: ['#232c58', '#7a5a8c', '#f08a5d'], sun: '#ff6a2b', ridges: ['#6a5a7c', '#43395a', '#2c3524', '#0f140e'], stars: .3, y: 64 },
  };
  const NIGHT = { sky: ['#04060d', '#0c1330', '#252f58'], ridges: ['#1f2749', '#151c3a', '#0d1428', '#07090f'] };
  const ORDER = ['morning', 'afternoon', 'evening'];
  const hour = new Date().getHours();
  let phase = hour >= 5 && hour < 12 ? 'morning' : hour >= 12 && hour < 17 ? 'afternoon' : 'evening';
  $('#greet').textContent = hour >= 5 && hour < 12 ? 'Good morning.' : hour >= 12 && hour < 17 ? 'Good afternoon.' : hour >= 17 && hour < 22 ? 'Good evening.' : 'Still here.';
  const ridgePaths = $$('.stage [data-ridge] path');
  let p = 0;

  function paint() {
    const s = SKIES[phase], t = ramp(p, .28, .86);
    s.sky.forEach((c, i) => stage.style.setProperty(`--sky${i + 1}`, mix(c, NIGHT.sky[i], t)));
    stage.style.setProperty('--sunc', s.sun);
    stage.style.setProperty('--sun-y', (s.y + (106 - s.y) * t) + '%');
    stage.style.setProperty('--stars', s.stars + (1 - s.stars) * t);
    ridgePaths.forEach((path, i) => path.setAttribute('fill', mix(s.ridges[i], NIGHT.ridges[i], t)));
  }
  $('#clock-label').textContent = 'Light: ' + phase;
  $('#clock').addEventListener('click', () => { phase = ORDER[(ORDER.indexOf(phase) + 1) % 3]; $('#clock-label').textContent = 'Light: ' + phase; paint(); });

  /* ── hero story, driven by scroll progress p ── */
  const headline = $('#headline'), chaps = $$('.chap'), rails = $$('.hero-rail span');
  const rows = $$('#rows li'), input = $('#thought'), autoSticky = $('#auto-sticky'), answer = $('#answer'), chip = $('#offline-chip');
  const TYPED = 'Confirm the client logo arrives';
  let userTyping = false;
  input.addEventListener('input', () => userTyping = true);
  function story() {
    stage.style.setProperty('--p', p.toFixed(4));
    const h = 1 - ramp(p, .1, .17);
    headline.style.opacity = h; headline.style.transform = `translateY(${(1 - h) * -50}px)`;
    headline.style.pointerEvents = h < .2 ? 'none' : '';
    chaps.forEach(c => { const o = win(p, +c.dataset.a, +c.dataset.b); c.style.opacity = o; c.style.transform = `translateY(${(1 - o) * 30}px)`; });
    if (!userTyping && document.activeElement !== input) {
      const n = Math.round(ramp(p, .2, .31) * TYPED.length);
      input.value = TYPED.slice(0, n);
      input.placeholder = n ? '' : 'Write it down, find it, or ask…';
    }
    autoSticky.classList.toggle('on', p > .33 && p < .64);
    answer.classList.toggle('on', p > .45 && p < .63);
    const row = p < .41 ? 0 : p < .62 ? 1 : 2;
    rows.forEach((r, i) => r.classList.toggle('on', i === row));
    chip.classList.toggle('lit', p > .83);
    const sink = ramp(p, .62, .74);
    stage.style.setProperty('--card-o', (1 - sink).toFixed(3));
    stage.style.setProperty('--card-y', `${sink * 22 - ramp(p, 0, .6) * 4}vh`);
    rails.forEach((r, i) => r.classList.toggle('on', p > [.17, .41, .63, .83][i] && p < [.41, .63, .83, 9][i]));
    paint();
    if (thoughts) thoughts.set(ramp(p, .55, .86));
  }

  /* ── typing a thought yourself drops a sticky into the hills ── */
  $('#capture-form').addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    const stuck = stage.querySelectorAll('.sticky');
    if (stuck.length >= 4) stuck[0].remove();
    const left = stage.querySelectorAll('.sticky').length % 2 === 0;
    const n = document.createElement('div'), cr = $('#cardwrap').getBoundingClientRect(), sr = stage.getBoundingClientRect(), narrow = innerWidth < 900;
    n.className = 'sticky';
    n.style.setProperty('--rot', (left ? -1 : 1) * (3 + Math.random() * 5) + 'deg');
    n.style.setProperty('--fx', (left ? 60 : -60) + 'px');
    n.style.top = (narrow ? cr.top - sr.top - 60 - Math.random() * 30 : cr.top - sr.top + 150 + Math.random() * 60) + 'px';
    n.style[left ? 'left' : 'right'] = narrow ? (8 + Math.random() * 20) + 'px' : `max(16px, calc(50% - ${cr.width / 2 + 200}px + ${Math.random() * 30}px))`;
    n.textContent = text;
    const small = document.createElement('small'); small.textContent = 'SAVED AS A STICKY'; n.append(small);
    stage.append(n);
    $('#saved-msg').textContent = `Saved “${text}” as a sticky in this preview.`;
    input.value = ''; userTyping = false;
  });

  /* ── WebGL: thoughts rise from behind the hills and connect into a constellation ── */
  if (!reduced) thoughts = (() => {
    const canvas = $('#thoughts');
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch (err) { return null; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, .1, 300);
    const group = new THREE.Group(); scene.add(group);
    const tex = color => {
      const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
      const halo = g.createRadialGradient(64, 64, 8, 64, 64, 64); halo.addColorStop(0, color + 'aa'); halo.addColorStop(1, color + '00');
      g.fillStyle = halo; g.fillRect(0, 0, 128, 128);
      g.fillStyle = color; g.beginPath(); if (g.roundRect) g.roundRect(36, 36, 56, 56, 7); else g.rect(36, 36, 56, 56); g.fill();
      g.fillStyle = 'rgba(40,30,10,.32)'; g.fillRect(44, 50, 34, 4); g.fillRect(44, 60, 26, 4);
      return new THREE.CanvasTexture(c);
    };
    const mats = ['#f2d974', '#f3c9a0', '#bfe3c8', '#d9d2f0', '#c7dcf3'].map(c => new THREE.SpriteMaterial({ map: tex(c), transparent: true, depthWrite: false }));
    const hubMat = new THREE.SpriteMaterial({ map: tex('#cfe0ff'), transparent: true, depthWrite: false });
    const portrait = canvas.clientWidth < canvas.clientHeight, sx = portrait ? .55 : 1;
    const nodes = [], edges = [];
    let lastHub = -1;
    [[-20, -4.5], [-10, -1.5], [0, -3.5], [10, -1], [20, -4.5]].forEach(([x, y], h) => {
      nodes.push({ target: new THREE.Vector3(x * sx, y, (Math.random() - .5) * 6), hub: true });
      const hi = nodes.length - 1;
      if (lastHub >= 0) edges.push([lastHub, hi]);
      lastHub = hi;
      const sats = 6 + (h % 3);
      for (let k = 0; k < sats; k++) {
        const a = (k / sats) * Math.PI * 2 + Math.random() * .5, r = 3 + Math.random() * 3.2;
        nodes.push({ target: new THREE.Vector3((x + Math.cos(a) * r) * sx, y + Math.sin(a) * r * .6, (Math.random() - .5) * 8) });
        edges.push([hi, nodes.length - 1]);
      }
    });
    for (let k = 0; k < 9; k++) {
      const a = 1 + Math.floor(Math.random() * (nodes.length - 1)), b = 1 + Math.floor(Math.random() * (nodes.length - 1));
      if (a !== b && !nodes[a].hub && !nodes[b].hub && nodes[a].target.distanceTo(nodes[b].target) < 12) edges.push([a, b]);
    }
    nodes.forEach((n, i) => {
      n.start = new THREE.Vector3(n.target.x * 1.15 + (Math.random() - .5) * 8, -19 - Math.random() * 5, n.target.z);
      n.delay = n.hub ? Math.random() * .12 : .08 + Math.random() * .4;
      n.sprite = new THREE.Sprite((n.hub ? hubMat : mats[i % mats.length]).clone());
      n.sprite.scale.setScalar(n.hub ? 2.6 : 1.5 + Math.random() * .5);
      n.sprite.position.copy(n.start); n.phase = Math.random() * 6;
      group.add(n.sprite);
    });
    const linePos = new Float32Array(edges.length * 6), lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    const lineMat = new THREE.LineBasicMaterial({ color: 0x5b8cff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    group.add(new THREE.LineSegments(lineGeo, lineMat));
    const pulsePos = new Float32Array(edges.length * 3), pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePos, 3));
    const pulseMat = new THREE.PointsMaterial({ color: 0xbcd0ff, size: .55, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    group.add(new THREE.Points(pulseGeo, pulseMat));
    const speeds = edges.map(() => .25 + Math.random() * .35), offs = edges.map(() => Math.random());

    let q = 0, visible = true, mx = 0;
    function size() {
      const w = canvas.clientWidth, h = canvas.clientHeight, aspect = w / h;
      renderer.setSize(w, h, false); camera.aspect = aspect;
      camera.position.set(0, 0, Math.max(40, 27 * sx / (Math.tan(22.5 * Math.PI / 180) * aspect)));
      camera.updateProjectionMatrix();
    }
    size(); addEventListener('resize', size);
    new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(stage);
    const clock = new THREE.Clock();
    (function frame() {
      requestAnimationFrame(frame);
      if (!visible || q <= 0 && !frame.drawn) return;
      frame.drawn = q > 0;
      const t = clock.getElapsedTime();
      mx += (ptr.x - mx) * .05;
      nodes.forEach(n => {
        const k = ease(clamp((q - n.delay) / .5));
        n.sprite.position.lerpVectors(n.start, n.target, k);
        n.sprite.position.y += Math.sin(t * .8 + n.phase) * .25 * k;
        n.sprite.material.opacity = clamp(k * 3);
      });
      edges.forEach(([a, b], i) => {
        const A = nodes[a].sprite.position, B = nodes[b].sprite.position, u = (t * speeds[i] + offs[i]) % 1;
        linePos[i * 6] = A.x; linePos[i * 6 + 1] = A.y; linePos[i * 6 + 2] = A.z; linePos[i * 6 + 3] = B.x; linePos[i * 6 + 4] = B.y; linePos[i * 6 + 5] = B.z;
        pulsePos[i * 3] = A.x + (B.x - A.x) * u; pulsePos[i * 3 + 1] = A.y + (B.y - A.y) * u; pulsePos[i * 3 + 2] = A.z + (B.z - A.z) * u;
      });
      lineGeo.attributes.position.needsUpdate = true; pulseGeo.attributes.position.needsUpdate = true;
      lineMat.opacity = ramp(q, .55, .95) * .75; pulseMat.opacity = ramp(q, .7, 1);
      group.rotation.y = Math.sin(t * .12) * .12 + mx * .14;
      renderer.render(scene, camera);
    })();
    return { set(v) { q = v; } };
  })();

  /* ── cursor depth on the hero layers + soft cursor light ── */
  if (fine && !reduced) {
    let tx = 0, ty = 0, raf = 0;
    const step = () => { ptr.x += (tx - ptr.x) * .08; ptr.y += (ty - ptr.y) * .08; stage.style.setProperty('--mx', ptr.x.toFixed(3)); stage.style.setProperty('--my', ptr.y.toFixed(3)); raf = Math.abs(tx - ptr.x) + Math.abs(ty - ptr.y) > .002 ? requestAnimationFrame(step) : 0; };
    stage.addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; if (!raf) raf = requestAnimationFrame(step); });
    stage.addEventListener('pointerleave', () => { tx = ty = 0; if (!raf) raf = requestAnimationFrame(step); });
    const glow = $('.glow'); let gx = 0, gy = 0, gtx = 0, gty = 0;
    addEventListener('pointermove', e => { gtx = e.clientX; gty = e.clientY; glow.classList.add('on'); }, { passive: true });
    (function g() { gx += (gtx - gx) * .12; gy += (gty - gy) * .12; glow.style.transform = `translate(${gx}px,${gy}px)`; requestAnimationFrame(g); })();
  }

  /* ── scroll: hero progress + header ── */
  const hero = $('.hero'), top = $('#top');
  let queued = false;
  function onScroll() {
    queued = false;
    top.classList.toggle('solid', scrollY > innerHeight * .5);
    if (reduced) return;
    const r = hero.getBoundingClientRect();
    const np = filmProgress(r.top, r.height, innerHeight);
    if (np !== p) { p = np; story(); }
  }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', drawStars);

  /* ── sticky note marquee ── */
  const NOTES = [['Request client logo', 'n-y', 'To do'], ['Build the first draft', 'n-p', 'To do'], ['Review homepage copy', 'n-m', 'In progress'], ['Scope approved', 'n-l', 'Done'], ['Confirm logo delivery', 'n-y', 'Next step'], ['A new idea', 'n-s', 'Capture'], ['Keep what inspires you', 'n-p', 'Research'], ['Make a little progress', 'n-m', 'Next steps'], ['The pieces, together', 'n-l', 'Project notes'], ['A little room to think', 'n-y', 'Capture']];
  const noteHTML = list => list.map(([t, c, k], i) => `<span class="${c}" style="--r:${(i % 3 - 1) * 2.5}deg">${t}<small>${k}</small></span>`).join('');
  $('#row1').innerHTML = noteHTML(NOTES).repeat(2);
  $('#row2').innerHTML = noteHTML([...NOTES].reverse()).repeat(2);

  /* ── tool ring: five tools orbit the cursor; the one on top is selected ── */
  const TOOLS = [['MagnifyingGlass', 'Quick search', 'Find a note, a file, or something you copied.'], ['Clipboard', 'Clipboard', 'Bring something you copied back into your flow.'], ['NotePencil', 'New sticky', 'Catch the thought now. Organize it when you’re ready.'], ['Sparkle', 'Quick chat', 'Think with local AI and the notes you already have.'], ['House', 'The desk', 'Your notes, stacks, and next steps, in one place.']];
  const ringWrap = $('#carousel-wrap'), ringEl = $('#carousel'), ringSvg = $('#ring-lines'), ringLines = [...ringSvg.querySelectorAll('line')], ringGuide = ringSvg.querySelector('ellipse');
  const cards = TOOLS.map(([icon, title], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tool';
    b.innerHTML = `<span class="ic"><img src="/assets/icons/${icon}.svg" alt=""></span><strong>${title}</strong>`;
    b.addEventListener('click', () => goTo(i)); ringEl.append(b); return b;
  });
  let rot = 0, target = 0, front = -1, hold = 0, ringVisible = false, tiltX = 0, tiltY = 0;
  function goTo(i) { const cur = Math.round(-target / 72); let d = ((i - cur) % 5 + 5) % 5; if (d > 2) d -= 5; target = -(cur + d) * 72; hold = performance.now() + 5000; }
  $('#prev').addEventListener('click', () => goTo((front + 4) % 5));
  $('#next').addEventListener('click', () => goTo((front + 1) % 5));
  ringWrap.addEventListener('pointerenter', () => hold = performance.now() + 4000);
  ringWrap.addEventListener('pointermove', e => { const r = ringWrap.getBoundingClientRect(); tiltY = ((e.clientX - r.left) / r.width - .5) * 14; tiltX = ((e.clientY - r.top) / r.height - .5) * -10; });
  ringWrap.addEventListener('pointerleave', () => tiltX = tiltY = 0);
  new IntersectionObserver(([e]) => ringVisible = e.isIntersecting).observe(ringWrap);
  let rtx = 0, rty = 0;
  (function spin() {
    requestAnimationFrame(spin);
    if (!ringVisible && front !== -1) return;
    if (!reduced && performance.now() > hold) target -= .05;
    rot += (target - rot) * (reduced ? 1 : .07);
    rtx += (tiltX - rtx) * .08; rty += (tiltY - rty) * .08;
    ringEl.style.transform = `rotateX(${16 + rtx}deg) rotateY(${rty}deg)`;
    const w = ringWrap.clientWidth, h = ringWrap.clientHeight, cx = w / 2, cy = h / 2;
    const R = Math.min(w * .36, 230), Ry = R * .8;
    ringSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    ringGuide.setAttribute('cx', cx); ringGuide.setAttribute('cy', cy); ringGuide.setAttribute('rx', R); ringGuide.setAttribute('ry', Ry);
    let best = 0, bestF = -1;
    cards.forEach((c, i) => {
      const a = (i * 72 + rot - 90) * Math.PI / 180, x = Math.cos(a) * R, y = Math.sin(a) * Ry, f = (1 - Math.sin(a)) / 2;
      c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(.86 + .14 * f).toFixed(3)})`;
      c.style.opacity = (.5 + .5 * f).toFixed(3);
      const l = ringLines[i]; l.setAttribute('x1', cx); l.setAttribute('y1', cy); l.setAttribute('x2', cx + x); l.setAttribute('y2', cy + y);
      if (f > bestF) { bestF = f; best = i; }
    });
    if (best !== front) {
      front = best;
      cards.forEach((c, i) => c.classList.toggle('front', i === best));
      ringLines.forEach((l, i) => l.classList.toggle('on', i === best));
      $('#tool-title').textContent = TOOLS[best][1]; $('#tool-desc').textContent = TOOLS[best][2];
    }
  })();

  /* ── offline switch ── */
  const sw = $('#switch'), net = $('#net'), state = $('#state');
  function setOffline(on) {
    sw.setAttribute('aria-checked', on); net.classList.toggle('offline', on);
    $$('.node.remote em').forEach(e => e.textContent = on ? e.dataset.off : e.dataset.on);
    state.textContent = on ? 'Offline mode blocks OSAT’s non-local network requests and pauses connected services. Your notes and built-in AI keep working.' : 'Online connections are a choice. If you choose a cloud model, its provider receives your prompt and included context.';
  }
  sw.addEventListener('click', () => setOffline(sw.getAttribute('aria-checked') !== 'true'));

  /* ── WebGL: a little clay robot that watches your cursor ── */
  (() => {
    const canvas = $('#bot');
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch (err) { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, .1, 50);
    camera.position.set(0, .1, 9.5);
    scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x2a1c22, 1.05));
    const key = new THREE.DirectionalLight(0xffd9bd, 1.5); key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0x5b8cff, 1.4); rim.position.set(-4, 2, -3); scene.add(rim);
    const clay = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: .62 });
    const clay2 = new THREE.MeshStandardMaterial({ color: 0xc9c2b4, roughness: .7 });
    const bot = new THREE.Group(); scene.add(bot);
    const head = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 64), clay); head.scale.set(1.3, 1, 1.05); bot.add(head);
    const face = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, Math.PI / 2 - .78, 1.56, Math.PI / 2 - .5, 1), new THREE.MeshStandardMaterial({ color: 0x10131c, roughness: .25, metalness: .2 }));
    face.scale.set(1.3 * 1.012, 1.012, 1.05 * 1.012); bot.add(face);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x8fb4ff });
    const eyes = new THREE.Group(); bot.add(eyes);
    [-.34, .34].forEach(x => { const e = new THREE.Mesh(new THREE.CapsuleGeometry(.085, .16, 8, 16), eyeMat); e.position.set(x, .06, 1.07); eyes.add(e); });
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(.14, .025, 8, 24, Math.PI), eyeMat); mouth.rotation.z = Math.PI; mouth.position.set(0, -.2, 1.07); bot.add(mouth);
    [-1, 1].forEach(s => { const ear = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .2, 32), clay2); ear.rotation.z = Math.PI / 2; ear.position.set(s * 1.3, 0, 0); bot.add(ear); });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .45, 12), clay2); stem.position.y = 1.18; bot.add(stem);
    const tipMat = new THREE.MeshStandardMaterial({ color: 0xff6a2b, emissive: 0xff6a2b, emissiveIntensity: 1 });
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.11, 24, 24), tipMat); tip.position.y = 1.45; bot.add(tip);
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 48), clay); body.scale.set(.85, .55, .7); body.position.y = -1.35; bot.add(body);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.95, .012, 8, 120), new THREE.MeshBasicMaterial({ color: 0x5b8cff, transparent: true, opacity: .5 }));
    ring.rotation.x = 1.25; scene.add(ring);
    const orbiters = ['#f2d974', '#bfe3c8', '#f3c9a0'].map((c, i) => { const n = new THREE.Mesh(new THREE.BoxGeometry(.34, .34, .02), new THREE.MeshStandardMaterial({ color: c, roughness: .8 })); scene.add(n); return { n, o: i * 2.1 }; });
    let tx = 0, ty = 0, rx = 0, rY = 0, vis = false;
    addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); tx = clamp((e.clientX - (r.left + r.width / 2)) / innerWidth * 2, -1, 1); ty = clamp((e.clientY - (r.top + r.height / 2)) / innerHeight * 2, -1, 1); }, { passive: true });
    new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(canvas);
    function size() { const s = canvas.clientWidth; renderer.setSize(s, s, false); }
    size(); addEventListener('resize', size);
    const clock = new THREE.Clock(); let blinkAt = 2;
    (function frame() {
      requestAnimationFrame(frame);
      if (!vis) return;
      const t = clock.getElapsedTime();
      rY += (tx * .7 - rY) * .07; rx += (ty * .4 - rx) * .07;
      bot.rotation.set(rx, rY, -rY * .1);
      bot.position.y = reduced ? 0 : Math.sin(t * 1.3) * .08;
      eyes.position.set(tx * .05, -ty * .03, 0);
      if (t > blinkAt) { const k = t - blinkAt; eyes.scale.y = k < .16 ? Math.abs(Math.cos(k / .16 * Math.PI)) * .9 + .1 : 1; if (k > .16) blinkAt = t + 2.5 + Math.random() * 3; }
      tipMat.emissiveIntensity = .7 + Math.sin(t * 3) * .5;
      ring.rotation.z = t * .2;
      orbiters.forEach(({ n, o }) => { const a = t * .5 + o; n.position.set(Math.cos(a) * 2, Math.sin(a) * .6 + .1, Math.sin(a) * 1.4); n.rotation.set(t, t * .7, 0); });
      renderer.render(scene, camera);
    })();
  })();

  /* ── tilt + pointer light on work cards ── */
  if (fine && !reduced) $$('.card').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--gx', x * 100 + '%'); c.style.setProperty('--gy', y * 100 + '%'); c.style.transform = `rotateX(${(.5 - y) * 8}deg) rotateY(${(x - .5) * 10}deg)`; });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  /* ── demo + brief ── */
  const dlg = $('#demo'), vid = $('#demo-video');
  $('#play').addEventListener('click', () => { dlg.showModal(); vid.play().catch(() => {}); });
  dlg.addEventListener('close', () => vid.pause());
  let step = 0;
  const form = $('#brief-form'), titles = ['What would you like to do?', 'What’s getting in the way?', 'Where can I reach you?'];
  function show() {
    form.querySelectorAll('[data-step]').forEach(d => d.hidden = +d.dataset.step !== step);
    form.querySelectorAll('.steps i').forEach((d, i) => d.classList.toggle('on', i <= step));
    $('#step-title').textContent = titles[step]; $('#step-count').textContent = `Project brief · ${step + 1} of 3`;
    $('#back').hidden = step === 0; $('#next-step').textContent = step === 2 ? 'Send my brief ↗' : 'Continue →';
  }
  const next = $('#next-step'), back = $('#back'), formError = $('#form-error');
  let sending = false;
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
  $('#back').addEventListener('click', () => { step--; show(); $('#step-title').focus(); });

  /* ── sunrise colors for the brief ── */
  const briefEl = $('#brief');
  function dawn(d) {
    briefEl.style.setProperty('--d', d.toFixed(3));
    briefEl.style.setProperty('--d1', mix('#0b0e1a', '#2a3157', d));
    briefEl.style.setProperty('--d2', mix('#121833', '#c98a8a', d));
    briefEl.style.setProperty('--d3', mix('#141a33', '#f4c49c', d));
  }
  dawn(.8);

  /* ── statement words + footer letters ── */
  const words = $('#words');
  [...words.childNodes].forEach(node => {
    if (node.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    node.textContent.split(/\s+/).filter(Boolean).forEach(w => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; frag.append(s); });
    node.replaceWith(frag);
  });
  $('#wordmark').innerHTML = [...'McCreery.ai'].map(c => `<span>${c}</span>`).join('');

  drawStars(); paint(); story(); onScroll();

  /* ───────── motion layer (GSAP + Lenis). Everything above works without it. ───────── */
  const loader = $('#loader');
  if (reduced) { loader.remove(); return; }
  G.registerPlugin(ST);

  let lenis = null;
  {
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    lenis.on('scroll', ST.update);
    G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
    const skew = G.quickTo('#notes-band', 'skewX', { duration: .5, ease: 'power3' });
    lenis.on('scroll', ({ velocity }) => skew(clamp(-velocity * .3, -8, 8)));
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || !lenis) return;
    const el = document.querySelector(a.getAttribute('href')); if (!el) return;
    e.preventDefault(); lenis.scrollTo(el, { offset: -68, duration: 1.6 });
  });

  /* magnetic buttons */
  if (fine) $$('.mag').forEach(b => {
    const xTo = G.quickTo(b, 'x', { duration: .4, ease: 'power3' }), yTo = G.quickTo(b, 'y', { duration: .4, ease: 'power3' });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .25); yTo((e.clientY - r.top - r.height / 2) * .35); });
    b.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });

  /* loader: horizon draws, sun rises, rings ripple, counter runs, horizon opens */
  lenis && lenis.stop(); document.body.classList.add('locked');
  const word = loader.querySelector('.word');
  word.innerHTML = [...'McCreery.ai'].map(c => `<span>${c}</span>`).join('');
  const counter = { n: 0 }, ld = $('#ld-n');
  G.set('.hero h1 .ln > span', { yPercent: 115 });
  G.set('.hl-in', { opacity: 0, y: 24 });
  G.set('#cardwrap', { y: 160, opacity: 0 });
  G.timeline()
    .from('.ld-line', { scaleX: 0, transformOrigin: '50% 50%', duration: .9, ease: 'power3.inOut' })
    .from('.ld-sun', { attr: { cy: 60 }, duration: 1.2, ease: 'power3.out' }, '-=.35')
    .from('.ld-rings circle', { scale: .3, opacity: 0, transformOrigin: '50% 50%', stagger: .12, duration: 1, ease: 'power2.out' }, '-=1')
    .from(word.children, { yPercent: 110, stagger: .03, duration: .6, ease: 'power3.out' }, .3)
    .from('#loader .cap', { opacity: 0, duration: .5 }, .4)
    .to(counter, { n: 100, duration: 2.1, ease: 'power2.inOut', onUpdate: () => { ld.textContent = String(Math.round(counter.n)).padStart(2, '0'); } }, 0)
    .to('#loader .mark, #loader .cap, #loader .count, #loader .word', { opacity: 0, duration: .35 }, '+=.1')
    .to('#loader .top', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '<.1')
    .to('#loader .bot', { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, '<')
    .to('.hero h1 .ln > span', { yPercent: 0, duration: 1.2, stagger: .1, ease: 'expo.out' }, '-=.45')
    .to('.hl-in', { opacity: 1, y: 0, duration: .8, stagger: .08, ease: 'power3.out' }, '-=.9')
    .to('#cardwrap', { y: 0, opacity: 1, duration: 1.3, ease: 'expo.out', clearProps: 'transform,opacity' }, '-=1')
    .add(() => { loader.remove(); document.body.classList.remove('locked'); if (lenis) lenis.start(); ST.refresh(); });

  /* statement: words light up as you read */
  G.fromTo('#words .w', { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '#words', start: 'top 80%', end: 'bottom 45%', scrub: true } });

  /* a day with OSAT: pinned horizontal travel on wide screens */
  const mm = G.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const day = $('#day'), track = $('#day-track'), arc = $('#arc'), sun = $('#arc-sun'), len = arc.getTotalLength();
    day.classList.add('horizontal'); drawStars();
    const dist = () => track.scrollWidth - innerWidth;
    const tween = G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#day-pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
      onUpdate: s => { const pt = arc.getPointAtLength(s.progress * len); sun.setAttribute('cx', pt.x); sun.setAttribute('cy', pt.y); sun.setAttribute('fill', s.progress < .7 ? '#ff6a2b' : '#e8ecff'); } } });
    $$('.panel').forEach((panel, i) => {
      if (!i) return;
      G.from(panel.querySelector('.shot, .pan'), { yPercent: 20, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left 85%', end: 'left 35%', scrub: true } });
      G.from(panel.querySelectorAll('.copy > *'), { x: 90, opacity: 0, stagger: .05, ease: 'power2.out', scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left 80%', end: 'left 30%', scrub: true } });
    });
    $$('.panel .ssun').forEach(s => G.fromTo(s, { y: 40 }, { y: -30, ease: 'none', scrollTrigger: { trigger: s.closest('.panel'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }));
    G.fromTo('#sky-img', { x: 0 }, { x: () => -($('#sky-img').offsetWidth - $('#sky-img').parentElement.offsetWidth), ease: 'none', scrollTrigger: { trigger: '#connections', containerAnimation: tween, start: 'left 60%', end: 'right right', scrub: true, invalidateOnRefresh: true } });
    G.from('#capture .scene', { clipPath: 'inset(20% 10% 20% 10% round 24px)', ease: 'power2.out', scrollTrigger: { trigger: '#day-pin', start: 'top 85%', end: 'top 20%', scrub: true } });
    return () => day.classList.remove('horizontal');
  });
  mm.add('(max-width: 899px)', () => {
    $$('.scene').forEach(s => G.from(s, { clipPath: 'inset(18% 8% 18% 8% round 24px)', ease: 'power2.out', scrollTrigger: { trigger: s, start: 'top 92%', end: 'top 45%', scrub: true } }));
  });

  /* section entrances */
  $$('.statement .tag, .day-head .tag, .h2, .display, .kick p, .svc, .card, .net, .switch, .form-card, .work-title').forEach(el => {
    G.from(el, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  G.from('.net .node', { scale: .4, opacity: 0, stagger: .07, duration: .8, ease: 'back.out(1.6)', clearProps: 'opacity,scale,transform', scrollTrigger: { trigger: '#net', start: 'top 75%', once: true } });
  ST.create({ trigger: '#net', start: 'top 45%', once: true, onEnter: () => setTimeout(() => setOffline(true), 900) });
  G.from('#carousel-wrap', { rotateX: 50, scale: .7, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '#carousel-wrap', start: 'top 85%', once: true } });
  G.from('#bot-stage', { scale: .7, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '#bot-stage', start: 'top 85%', once: true } });

  /* sunrise at the brief, then the wordmark */
  dawn(0);
  ST.create({ trigger: '#brief', start: 'top 80%', end: 'bottom bottom', scrub: true, onUpdate: s => dawn(s.progress) });
  G.from('#wordmark span', { yPercent: 100, stagger: .04, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: 'footer', start: 'top 92%', once: true } });

  addEventListener('load', () => ST.refresh());
})();

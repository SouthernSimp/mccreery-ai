import './styles.css';
import { sendBrief } from './site.js';

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const A = '/assets/desk/';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 720px)');

/* ── what lives on the desktop ── */
const mindmapIcon_ = n => `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="mmg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdc7c"/><stop offset="1" stop-color="#3f8f3a"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#mmg${n})"/><g stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"><path d="M22 24l10 16M42 22L32 40M24 21h16"/></g><g fill="#fff"><circle cx="20" cy="21" r="6"/><circle cx="44" cy="20" r="6"/><circle cx="32" cy="43" r="7"/></g></svg>`;
const contactIcon_ = n => `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="ctg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb08f"/><stop offset="1" stop-color="#e2552a"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#ctg${n})"/><path d="M15 31l33-14-9 31-7-11z" fill="#fff"/><path d="M32 37l16-20" stroke="#e2552a" stroke-width="2.5"/></svg>`;
const aboutIcon_ = n => `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="abg${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a5c"/><stop offset="1" stop-color="#1e1726"/></linearGradient><clipPath id="abc${n}"><rect x="0" y="0" width="64" height="34"/></clipPath></defs><rect width="64" height="64" rx="14" fill="url(#abg${n})"/><circle cx="32" cy="34" r="15" fill="#ff6a2b" clip-path="url(#abc${n})"/><line x1="10" x2="54" y1="34" y2="34" stroke="#f4efe9" stroke-width="3"/></svg>`;
let uid = 0;
const mindmapIcon = { toString: () => mindmapIcon_(++uid) };
const contactIcon = { toString: () => contactIcon_(++uid) };
const aboutIcon = { toString: () => aboutIcon_(++uid) };
const folderIcon = `<svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 8a4 4 0 0 1 4-4h16l5 6h27a4 4 0 0 1 4 4v4H4z" fill="#7cb8f2"/><rect x="4" y="14" width="56" height="36" rx="4" fill="#5aa3ec"/><rect x="4" y="14" width="56" height="3" fill="#8fc6f7"/></svg>`;

const apps = [
  { id: 'orravale', name: 'Orravale', kind: 'Mac app', status: 'In development', icon: `<img src="${A}icon-orravale.webp" alt="">`,
    lede: 'A calm, private layer over your Mac. Notes and boards, chats, meetings, mail and files in one place, with Jarvis you can talk to and AI that runs on the Mac itself.',
    shots: [['orravale-light-desk.webp', 'Home, with what the AI is working on'], ['orravale-dark-today.webp', 'The same home in dark mode'], ['orravale-jarvis-mentions.webp', 'Asking Jarvis about your notes']],
    points: ['AI stays on your Mac unless you choose a cloud model', 'Hold right Shift and talk to Jarvis', 'One calm set of rules on every screen: one main action, nothing lost, no red badges', 'Grew out of OSAT'],
    cta: ['Ask about early access', 'contact'] },
  { id: 'capsule', name: 'Capsule', kind: 'Mac app', status: 'In development', icon: `<img src="${A}icon-capsule.webp" alt="">`,
    lede: 'A menu-bar launcher for the Mac with no subscription. One place for the things I kept installing separate apps for.',
    points: ['Search apps, files, menus, snippets and the calculator with ⌥Space', 'Clipboard history, window layouts and the ring', 'Ask AI on Tab, using Ollama or LM Studio on your Mac, or your own API key', 'Now includes ScrollFix and Pointer Portal', 'Updates itself, checked against its own signature'],
    cta: ['Ask about Capsule', 'contact'] },
  { id: 'pointer', name: 'Pointer Portal', kind: 'Mac utility', status: 'Now part of Capsule', icon: `<img src="${A}icon-pointer-portal.png" alt="">`,
    lede: 'One key sends your cursor to the next screen, so you never drag the mouse across three monitors again.',
    points: ['Started as its own little app', 'Lives inside Capsule now, on Hyper D'], cta: ['See Capsule', 'capsule'] },
  { id: 'scrollfix', name: 'ScrollFix', kind: 'Mac utility', status: 'Now part of Capsule', icon: `<img src="${A}icon-scrollfix.webp" alt="">`,
    lede: 'Keep natural scrolling on the trackpad while the mouse wheel goes the way you expect. The Mac makes you pick one; ScrollFix gives you both.',
    points: ['Reverses only the wheel, the trackpad stays natural', 'Smooth glide, speed and side-button controls', 'Per-app and per-game rules', 'Lives inside Capsule now'], cta: ['See Capsule', 'capsule'] },
  { id: 'mindmap', name: 'Mindmap', kind: 'Web app', status: 'Side project', icon: mindmapIcon,
    lede: 'A mind-mapping app built in React, where ideas become nodes you can drag, link and restyle.',
    points: ['Drag, link and theme nodes', 'Built with React Flow and Framer Motion'], cta: ['Get in touch', 'contact'] },
];
const work = [
  { id: 'jackalope', name: 'Jackalope Welding', kind: 'Website', status: 'Client work', icon: `<img src="${A}logo-jackalope.webp" alt="">`, dark: true,
    lede: 'A new website for a welding and fabrication shop, built around moody shop photography and a 3D gallery concept for showing their work.',
    hero: ['jackalope-shop.webp', 'Shop lighting study for the redesign'],
    points: ['Full site redesign', '3D gallery concept for finished pieces'], cta: ['Start something similar', 'contact'] },
  { id: 'zelli', name: 'Zelli Handbags', kind: 'Product showcase', status: 'Client work', icon: `<img src="${A}zelli-bag.webp" alt="" style="object-fit:cover">`,
    lede: 'Product imagery and a showcase for a crocodile leather handbag line: studio shots, interior renders, short films and an interactive 3D bag viewer.',
    shots: [['zelli-bag.webp', 'The duffle, three-quarter view'], ['zelli-interior.webp', 'Interior render']],
    points: ['Studio product shots', 'Interior renders and showcase video edits', 'Interactive 3D bag viewer'], cta: ['Start something similar', 'contact'] },
];
const all = [...apps, ...work];
const byId = id => all.find(p => p.id === id);

/* ── window content ── */
function projectBody(p) {
  const shots = p.shots ? `<figure class="gallery"><div class="g-main"><img src="${A}${p.shots[0][0]}" alt="${esc(p.shots[0][1])}" loading="lazy"></div><figcaption>${esc(p.shots[0][1])}</figcaption>${p.shots.length > 1 ? `<div class="g-thumbs">${p.shots.map((s, i) => `<button class="${i ? '' : 'on'}" data-shot="${i}" aria-label="${esc(s[1])}"><img src="${A}${s[0]}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</figure>` : '';
  const hero = p.hero ? `<figure class="gallery"><div class="g-main"><img src="${A}${p.hero[0]}" alt="${esc(p.hero[1])}" loading="lazy"></div><figcaption>${esc(p.hero[1])}</figcaption></figure>` : '';
  return `<div class="proj${p.shots || p.hero ? ' has-media' : ''}">
    <div class="proj-text">
      <div class="proj-head"><span class="app-ic${p.dark ? ' dark' : ''}">${p.icon}</span><div><span class="meta">${esc(p.kind)} · ${esc(p.status)}</span><h2>${esc(p.name)}</h2></div></div>
      <p class="lede">${esc(p.lede)}</p>
      <ul class="points">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <button class="btn" data-open="${p.cta[1]}">${esc(p.cta[0])}</button>
    </div>${shots || hero}</div>`;
}
const grid = list => `<div class="finder-grid">${list.map(p => `<button class="f-item" data-open="${p.id}"><span class="app-ic${p.dark ? ' dark' : ''}">${p.icon}</span><b>${esc(p.name)}</b><small>${esc(p.status)}</small></button>`).join('')}</div>`;

const pages = {
  about: { title: 'About Nate', w: 560, body: () => `<div class="about">
    <span class="app-ic big">${aboutIcon}</span>
    <h2>Hi, I'm Nate.</h2>
    <p class="lede">I build calm Mac apps with AI that stays on your computer, and websites and automations for small businesses. I'm based in Fort Worth, Texas.</p>
    <p class="t-desk">This site works like a Mac. Open anything from the dock or the folders, drag windows around by the top bar, and close them with the red button.</p><p class="t-phone">This site works like a phone. Tap any icon to open it, and tap Done to go back.</p>
    <div class="row"><button class="btn" data-open="apps">My apps</button><button class="btn alt" data-open="work">Client work</button><button class="btn alt" data-open="contact">Start a project</button></div>
  </div>` },
  apps: { title: 'Apps', w: 620, body: () => `<div class="finder"><p class="f-path">Things I've built for my own Mac, and now yours.</p>${grid(apps)}</div>` },
  work: { title: 'Client work', w: 560, body: () => `<div class="finder"><p class="f-path">Websites and media for small businesses.</p>${grid(work)}</div>` },
  contact: { title: 'Start a project', w: 520, body: () => `<form class="brief" novalidate>
    <span class="app-ic">${contactIcon}</span>
    <h2>What would you like to make easier?</h2>
    <p class="lede">Tell me a little and I'll write back.</p>
    <label>Your name<input name="name" autocomplete="name" required></label>
    <label>Email<input name="email" type="email" autocomplete="email" required></label>
    <label>What would you like to make easier?<textarea name="outcome" rows="3" required></textarea></label>
    <label>What's getting in the way right now?<textarea name="friction" rows="2" required></textarea></label>
    <p class="form-msg" role="status"></p>
    <button class="btn" type="submit">Send</button>
  </form>` },
};
all.forEach(p => pages[p.id] = { title: p.name, w: p.shots || p.hero ? 920 : 560, body: () => projectBody(p) });

/* ── window manager ── */
const layer = $('#windows'), desk = $('#desktop');
const open = new Map();
let z = 10, cascade = 0;

function focusWin(id) {
  const w = open.get(id); if (!w) return;
  w.style.zIndex = ++z;
  open.forEach((el, k) => el.classList.toggle('front', k === id));
  $('#mb-title').textContent = pages[id].title;
  markDock();
}

function openWin(id) {
  if (!pages[id]) return;
  if (open.has(id)) { const w = open.get(id); w.classList.remove('min'); focusWin(id); return; }
  const pg = pages[id], w = document.createElement('section');
  w.className = 'win'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', pg.title); w.dataset.id = id;
  w.innerHTML = `<div class="bar"><span class="lights"><button class="l-close" aria-label="Close ${esc(pg.title)}"></button><button class="l-min" aria-label="Minimize"></button><button class="l-zoom" aria-label="Zoom"></button></span><span class="w-title">${esc(pg.title)}</span><button class="w-back" aria-label="Close">Done</button></div><div class="w-body">${pg.body()}</div>`;
  layer.appendChild(w);
  if (!phone.matches) {
    const W = desk.clientWidth, H = desk.clientHeight, ww = Math.min(pg.w, W - 40);
    w.style.width = ww + 'px';
    const left = Math.round((W - ww) / 2 + (cascade - 2) * 28), top = Math.round(Math.max(16, H * .06) + cascade * 26);
    w.style.left = Math.max(16, Math.min(W - ww - 16, left)) + 'px';
    const t = Math.min(top, Math.max(16, H - 420));
    w.style.top = t + 'px'; w.style.maxHeight = (H - t - 96) + 'px';
    cascade = (cascade + 1) % 5;
  }
  open.set(id, w); focusWin(id); wire(w, id);
  $('.l-close', w).focus({ preventScroll: true });
}

function closeWin(id) {
  const w = open.get(id); if (!w) return;
  w.classList.add('closing'); open.delete(id);
  setTimeout(() => w.remove(), reduced ? 0 : 160);
  const top = [...open.entries()].filter(([, el]) => !el.classList.contains('min')).sort((a, b) => b[1].style.zIndex - a[1].style.zIndex)[0];
  if (top) focusWin(top[0]); else { $('#mb-title').textContent = 'Nate McCreery'; markDock(); }
}

function wire(w, id) {
  w.addEventListener('pointerdown', () => focusWin(id));
  $('.l-close', w).onclick = e => { e.stopPropagation(); closeWin(id); };
  $('.w-back', w).onclick = () => closeWin(id);
  $('.l-min', w).onclick = e => { e.stopPropagation(); w.classList.add('min'); markDock(); };
  $('.l-zoom', w).onclick = e => { e.stopPropagation(); w.classList.toggle('max'); };
  const bar = $('.bar', w); let sx = null, sy, ox, oy;
  bar.addEventListener('dblclick', e => { if (!e.target.closest('button')) w.classList.toggle('max'); });
  bar.addEventListener('pointerdown', e => {
    if (phone.matches || e.target.closest('button') || w.classList.contains('max')) return;
    sx = e.clientX; sy = e.clientY; ox = w.offsetLeft; oy = w.offsetTop; bar.setPointerCapture(e.pointerId); w.classList.add('drag');
  });
  bar.addEventListener('pointermove', e => {
    if (sx === null) return;
    const W = desk.clientWidth, H = desk.clientHeight;
    w.style.left = Math.max(80 - w.offsetWidth, Math.min(W - 80, ox + e.clientX - sx)) + 'px';
    const t = Math.max(0, Math.min(H - 44, oy + e.clientY - sy));
    w.style.top = t + 'px'; w.style.maxHeight = Math.max(200, H - t - 96) + 'px';
  });
  const end = () => { sx = null; w.classList.remove('drag'); };
  bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
  w.querySelectorAll('[data-shot]').forEach(b => b.onclick = () => {
    const p = byId(id), s = p.shots[+b.dataset.shot], img = $('.g-main img', w);
    img.src = A + s[0]; img.alt = s[1]; $('figcaption', w).textContent = s[1];
    w.querySelectorAll('[data-shot]').forEach(x => x.classList.toggle('on', x === b));
  });
  const form = $('form.brief', w);
  if (form) form.onsubmit = async e => {
    e.preventDefault();
    const msg = $('.form-msg', form), btn = $('button[type=submit]', form);
    if (!form.checkValidity()) { msg.textContent = 'Please fill in every field with a working email.'; msg.className = 'form-msg err'; form.reportValidity(); return; }
    const d = Object.fromEntries(new FormData(form));
    btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = ''; msg.className = 'form-msg';
    try {
      const reply = await sendBrief(d);
      form.innerHTML = `<span class="app-ic">${contactIcon}</span><h2>Thanks, ${esc(d.name.split(' ')[0])}.</h2><p class="lede">${esc(reply || 'Got it.')} I'll write back to ${esc(d.email)} soon.</p><button class="btn alt" type="button" data-open="apps">Look around while you wait</button>`;
    } catch (err) {
      msg.textContent = err.message || 'That could not be sent. Please try again.'; msg.className = 'form-msg err';
      btn.disabled = false; btn.textContent = 'Send';
    }
  };
}

/* anything with data-open opens that window */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-open]'); if (!t) return;
  e.preventDefault(); openWin(t.dataset.open);
});
document.addEventListener('keydown', e => {
  const front = [...open.entries()].find(([, el]) => el.classList.contains('front'));
  if (!front) return;
  if (e.key === 'Escape' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'w')) { e.preventDefault(); closeWin(front[0]); }
});

/* ── desktop icons and dock ── */
$('#desk-icons').innerHTML =
  `<button class="d-icon" data-open="apps"><span class="d-art">${folderIcon}</span><span>Apps</span></button>` +
  `<button class="d-icon" data-open="work"><span class="d-art">${folderIcon}</span><span>Client work</span></button>` +
  `<button class="d-icon" data-open="contact"><span class="d-art d-app">${contactIcon}</span><span>Start a project</span></button>` +
  all.map(p => `<button class="d-icon phone-only" data-open="${p.id}"><span class="d-art d-app${p.dark ? ' dark' : ''}">${p.icon}</span><span>${esc(p.name)}</span></button>`).join('');

const dockItems = [{ id: 'about', name: 'About Nate', icon: aboutIcon }, ...apps, ...work.map(p => ({ ...p })), 'sep', { id: 'contact', name: 'Start a project', icon: contactIcon }];
const dock = $('#dock');
dock.innerHTML = dockItems.map(p => p === 'sep' ? '<span class="sep" aria-hidden="true"></span>' :
  `<button class="dk${p.kind ? ' dk-proj' : ''}" data-open="${p.id}" aria-label="${esc(p.name)}"><span class="tip">${esc(p.name)}</span><span class="app-ic${p.dark ? ' dark' : ''}">${p.icon}</span><i class="run"></i></button>`).join('');
function markDock() {
  dock.querySelectorAll('.dk').forEach(b => b.classList.toggle('on', open.has(b.dataset.open)));
  document.body.classList.toggle('sheet-open', [...open.values()].some(w => !w.classList.contains('min')));
}

/* dock magnification, the way the Mac does it */
const dks = [...dock.querySelectorAll('.dk')];
if (!reduced) {
  dock.addEventListener('pointermove', e => {
    if (phone.matches || e.pointerType === 'touch') return;
    dks.forEach(b => { const r = b.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)); b.style.setProperty('--m', 1 + .55 * Math.max(0, 1 - d / 150) ** 1.6); });
  });
  dock.addEventListener('pointerleave', () => dks.forEach(b => b.style.setProperty('--m', 1)));
}

/* wallpaper drifts a little with the cursor */
const wp = $('#wallpaper');
if (!reduced) addEventListener('pointermove', e => {
  wp.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3));
  wp.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3));
});

/* clock in Fort Worth time */
const clock = $('#clock');
const tick = () => { try { clock.textContent = new Date().toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'America/Chicago' }).replace(',', ''); } catch { clock.textContent = ''; } };
tick(); setInterval(tick, 20000);

/* boot, then open the welcome window */
const boot = $('#boot');
let seen = false; try { seen = sessionStorage.getItem('booted') === '1'; sessionStorage.setItem('booted', '1'); } catch { /* storage off */ }
const start = () => { boot.classList.add('gone'); document.body.classList.add('ready'); setTimeout(() => boot.remove(), 600); openWin(location.hash.slice(1) in pages ? location.hash.slice(1) : 'about'); };
if (reduced || seen) start();
else { requestAnimationFrame(() => $('#boot-fill').style.width = '100%'); setTimeout(start, 1300); }
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h in pages) openWin(h); });

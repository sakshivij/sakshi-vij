{
const C = {mustard: '#e5b437', teal: '#8fbfc6', coral: '#d94b3b', blush: '#f0b7a6'};
const esc = t => String(t).replace(/[&<>"']/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[m]));
const chips = a => `<div class="chips">${a.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>`;
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const fmtDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'});
const POSTS = (window.POSTS || []).slice().sort((a, b) => b.date.localeCompare(a.date));
const PROJECTS = window.PROJECTS || [];
const DRAFTS = window.DRAFTS || [];
const COMPANIES = Object.fromEntries((window.COMPANIES || []).map(c => [c.id, c]));
const TALKS = window.TALKS || [];
const company = id => {
  const c = COMPANIES[id];
  return `<p class="big1">${esc(c.summary)}</p><p class="yr">What I built here</p><ul class="plain">${c.projects.map(p => `<li><b>${esc(p.t)}</b><span>${esc(p.d)}</span></li>`).join('')}</ul>${chips(c.stack)}`;
};

// ---------- stops ----------
// L = position on a wide screen (1000 × 600), P = on a tall screen (600 × 1000).
const stops = [
  {id: 'about', label: 'Start here', sub: 'about me', c: C.coral, cink: '#fff', L: [90, 330], P: [100, 230],
   kicker: 'Start here', title: "Hi, I'm Sakshi", lead: 'Backend engineer with 6+ years building reliable cloud services in Python and Java.',
   body: () => `<p>I like owning features end to end: system and API design, data modeling, testing, deployment, monitoring and on-call support. Most of my work is in distributed systems: microservices, durable workflows with Temporal, event-driven processing with Kafka, and caching with Redis, all on AWS.</p><p>I also work across the stack with React and TypeScript when a feature needs it, and recently I've been working with AI/LLM integrations.</p>${chips(['Python', 'Java', 'AWS', 'Distributed systems', 'Microservices'])}`},
  {id: 'igdtuw', label: 'IGDTUW', sub: '2017', c: C.teal, L: [240, 330], P: [300, 230],
   kicker: '2017 – 2020 · New Delhi', title: 'MCA at IGDTUW', lead: 'Master of Computer Applications, Indira Gandhi Delhi Technical University for Women.',
   body: () => `<p>Where the line starts. Alongside the degree I published my first paper, tutored computer science and was a Microsoft Learn Student Ambassador.</p>`},
  {id: 'blackstone', label: 'Blackstone COE', sub: '2020', c: C.mustard, L: [400, 330], P: [500, 230],
   kicker: '2020 – 2024 · Gurugram', title: 'Blackstone COE', lead: 'Software Developer, then Senior Software Developer.',
   body: () => company('blackstone')},
  {id: 'galytix', label: 'Galytix', sub: '2024', c: C.coral, cink: '#fff', L: [560, 330], P: [500, 390],
   kicker: '2024 · Gurugram', title: 'Galytix', lead: 'Senior Backend Developer.',
   body: () => company('galytix')},
  {id: 'juniper', label: 'Juniper Square', sub: 'now', c: C.blush, L: [720, 330], P: [300, 390],
   kicker: '2025 – now · Remote', title: 'Juniper Square', lead: 'Software Engineer 2.',
   body: () => company('juniper')},

  {id: 'projects', label: 'Projects', sub: `${PROJECTS.length} builds`, hub: true, c: C.mustard, L: [480, 130], P: [100, 560],
   kicker: 'Projects', title: 'Things I\'ve built', lead: 'Side projects, tools and studies. Tap one for details.', body: () => projectList('All')},
  {id: 'ideas', label: 'Ideas', sub: 'on my list', c: C.mustard, L: [760, 130], P: [300, 560],
   kicker: 'Not built yet', title: "Ideas I'm exploring", lead: 'Happy to talk about any of them.',
   body: () => `<ul class="plain"><li><b>Formulas instead of hardcoded features</b><span>Let people describe calculations as simple formulas and have AI run them.</span></li><li><b>An exam revision platform</b><span>Notes and practice for students, cheap to run and easy to scale.</span></li><li><b>A listings site that runs itself</b><span>New listings pulled in automatically, with newsletters built in.</span></li></ul>`},
  {id: 'blog', label: 'Blog', sub: `${POSTS.length} post${POSTS.length === 1 ? '' : 's'}`, hub: true, c: C.teal, L: [320, 530], P: [500, 560],
   kicker: 'Writing', title: 'Blog', lead: 'Things I measured, built or got curious about.', body: () => postList()},
  {id: 'recognition', label: 'Recognition', sub: '3 highlights', c: C.blush, L: [500, 530], P: [100, 720],
   kicker: 'Beyond the day job', title: 'Recognition', lead: '',
   body: () => `<ul class="plain"><li class="hl"><img class="lg" src="assets/logos/juniper.png" alt="" width="28" height="28" loading="lazy"><div><b>1st place, internal hackathon</b><span>Juniper Square · AI tool to automate client data onboarding</span></div></li><li class="hl"><img class="lg" src="assets/logos/springer.png" alt="" width="28" height="28" loading="lazy"><div><b>Published paper</b><span>Springer, 2018 · Test path optimisation with the Firefly algorithm · <a href="https://link.springer.com/chapter/10.1007/978-981-13-0761-4_69">Read the paper</a></span></div></li><li class="hl"><img class="lg" src="assets/logos/microsoft.png" alt="" width="28" height="28" loading="lazy"><div><b>Microsoft Learn Student Ambassador</b><span>Microsoft, 2020</span></div></li></ul>`},
  {id: 'community', label: 'Community', sub: 'mentoring', c: C.blush, L: [680, 530], P: [300, 720],
   kicker: 'Beyond the day job', title: 'Community', lead: '',
   body: () => `<ul class="plain"><li class="hl"><img class="lg" src="assets/logos/pyladies.png" alt="" width="28" height="28" loading="lazy"><div><b>Co-organiser, PyLadies Delhi</b><span>Meetups for women who code in Python</span></div></li><li class="hl"><span class="lg lgi">CC</span><div><b>Java mentor, Coding Coach</b><span>2019 – 2021</span></div></li><li class="hl"><img class="lg" src="assets/logos/chegg.png" alt="" width="28" height="28" loading="lazy"><div><b>CS tutor, Chegg</b><span>200+ students worldwide, 2018 – 2020</span></div></li></ul>`},

  {id: 'talks', label: 'Talks', sub: `${TALKS.length} talk${TALKS.length === 1 ? '' : 's'}`, hub: true, c: C.teal, L: [860, 530], P: [500, 720],
   kicker: 'Speaking', title: 'Talks', lead: 'Where I\'ve spoken, with links to the event and slides.',
   body: () => `<div class="rows">${TALKS.map(t => `<div class="row static">${t.logo ? `<img class="lg" src="assets/logos/${esc(t.logo)}.png" alt="" width="28" height="28">` : ''}<span class="rt"><b>${esc(t.title)}</b><span>${esc(t.event)} · ${esc(fmtDate(t.date))} · ${esc(t.place)}</span><em>${esc(t.about)}</em><span class="tl">${t.link ? `<a href="${esc(t.link)}">Event page</a>` : ''}${t.slides ? `<a href="${esc(t.slides)}">Slides</a>` : ''}</span></span></div>`).join('')}</div>`},

  {id: 'contact', label: 'Contact', sub: 'X marks the spot', c: C.coral, cink: '#fff', x: true, L: [905, 330], P: [100, 390],
   kicker: 'You found it', title: "Let's talk.", lead: "Backend systems, distributed workflows, tokenizers, or a tech question you're stuck on.",
   body: () => `<a class="mail2" href="mailto:sakshivij12@gmail.com">sakshivij12@gmail.com</a><div class="cardlinks"><button class="btn fill" type="button" id="copyMail">Copy email</button><a class="btn" href="https://www.linkedin.com/in/sakshi-vij-b77058126">LinkedIn</a><a class="btn" href="https://github.com/sakshivij">GitHub</a></div><p class="muted" style="margin-top:18px">Based in Delhi NCR. I usually reply within a couple of days.</p>`}
];
const byId = Object.fromEntries(stops.map(s => [s.id, s]));
const order = ['about', 'igdtuw', 'blackstone', 'galytix', 'juniper', 'projects', 'ideas', 'blog', 'talks', 'recognition', 'community', 'contact'];

// ---------- lists that grow ----------
const FILTERS = ['All', ...new Set(PROJECTS.flatMap(p => p.tags))];
function projectList(filter) {
  const items = PROJECTS.filter(p => filter === 'All' || p.tags.includes(filter));
  return `<div class="filters" role="group" aria-label="Filter projects">${FILTERS.map(f => `<button type="button" class="filt" data-filter="${esc(f)}" aria-pressed="${f === filter}">${esc(f)}</button>`).join('')}</div>
    <div class="rows">${items.map(p => `<button type="button" class="row" data-project="${esc(p.id)}">
      <span class="rt"><b>${esc(p.title)}</b><span>${esc(p.kind)}${p.year ? ' · ' + esc(p.year) : ''}</span></span>
      <span class="ra" aria-hidden="true">→</span></button>`).join('')}</div>`;
}
function projectDetail(p) {
  return `<p class="big1">${esc(p.summary)}</p>
    <dl class="facts"><div><dt>Type</dt><dd>${esc(p.kind)}</dd></div>${p.year ? `<div><dt>Year</dt><dd>${esc(p.year)}</dd></div>` : ''}</dl>
    ${chips(p.stack)}
    <div class="cardlinks">${p.link ? `<a class="btn fill" href="${esc(p.link)}">View on GitHub</a>` : ''}</div>`;
}
function postList() {
  const byYear = {};
  POSTS.forEach(p => (byYear[p.date.slice(0, 4)] ||= []).push(p));
  return Object.keys(byYear).sort().reverse().map(y => `<p class="yr">${y}</p><div class="rows">${byYear[y].map(p => `<a class="row" href="blog/${esc(p.slug)}.html">
      <span class="rt"><b>${esc(p.title)}</b><span>${esc(fmtDate(p.date))} · ${p.mins} min read</span><em>${esc(p.summary)}</em></span>
      <span class="ra" aria-hidden="true">→</span></a>`).join('')}</div>`).join('')
    + (DRAFTS.length ? `<p class="yr">Coming up</p><ul class="plain soon">${DRAFTS.map(d => `<li><b>${esc(d)}</b></li>`).join('')}</ul>` : '')
    + `<div class="cardlinks"><a class="btn" href="blog/index.html">Open the blog</a></div>`;
}

// ---------- lines ----------
const career = ['about', 'igdtuw', 'blackstone', 'galytix', 'juniper'];
const careerCol = [C.teal, C.mustard, C.coral, C.blush];
const routes = {
  L: {buses: [['M', 640, 330, 'V', 210, 'H', 480, 'V', 130], ['M', 640, 210, 'H', 760, 'V', 130], ['M', 480, 330, 'V', 450, 'H', 320, 'V', 530], ['M', 480, 450, 'H', 860, 'V', 530], ['M', 680, 450, 'V', 530], ['M', 500, 450, 'V', 530]],
      trail: 'M 720 330 C 780 290, 840 380, 905 330', tags: [[650, 200, 'side routes'], [490, 470, 'writing & beyond']]},
  P: {buses: [['M', 400, 390, 'V', 480, 'H', 100, 'V', 720], ['M', 100, 560, 'H', 500], ['M', 100, 720, 'H', 500]],
      trail: 'M 300 390 C 240 340, 160 440, 100 390', tags: [[150, 470, 'side routes']]}
};

const stage = document.getElementById('stage');
const svg = document.getElementById('lines');
const nodesEl = document.getElementById('nodes');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let seen = new Set();
try { seen = new Set(JSON.parse(localStorage.getItem('sv-map-seen') || '[]')); } catch (e) {}
const progress = () => {
  const n = order.filter(id => seen.has(id)).length;
  document.getElementById('progBar').style.width = `${n / order.length * 100}%`;
  document.getElementById('progTxt').textContent = `${n} of ${order.length} explored`;
};

let geo = null;
const render = () => {
  const W = stage.clientWidth, H = stage.clientHeight;
  const tall = W / H < 0.95, K = tall ? 'P' : 'L';
  const [VW, VH] = tall ? [600, 1000] : [1000, 600];
  const s = Math.min(W / VW, H / VH), ox = (W - VW * s) / 2, oy = (H - VH * s) / 2;
  geo = {K, s, ox, oy};
  const r = routes[K];
  const pts = career.map(id => byId[id][K]);
  const seg = pts.slice(0, -1).map((p, i) => `<path class="seg" d="M ${p[0]} ${p[1]} L ${pts[i + 1][0]} ${pts[i + 1][1]}" stroke="${careerCol[i]}" filter="url(#brush)"/>`).join('');
  const buses = r.buses.map(b => `<path class="bus" d="${b.join(' ')}"/>`).join('');
  const tags = r.tags.map(([x, y, t]) => `<text class="tag" x="${x}" y="${y}">${t}</text>`).join('');
  const last = pts[pts.length - 1], prev = pts[pts.length - 2];
  const train = still ? '' : `<g><rect x="-13" y="-7" width="26" height="14" rx="7" fill="var(--ink)"/><rect x="2" y="-3.5" width="7" height="7" rx="1.5" fill="#e5b437"/><animateMotion dur="3.4s" repeatCount="indefinite" path="M ${prev[0]} ${prev[1]} L ${last[0]} ${last[1]}" rotate="auto"/></g>`;
  const packets = still ? '' : r.buses.slice(0, 3).map((b, i) => `<rect x="-4" y="-4" width="8" height="8" fill="${[C.mustard, C.coral, C.teal][i]}"><animateMotion dur="${3 + i}s" repeatCount="indefinite" path="${b.join(' ')}"/></rect>`).join('');
  svg.setAttribute('viewBox', `0 0 ${VW} ${VH}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.innerHTML = `<defs><filter id="brush" filterUnits="userSpaceOnUse" x="-20" y="-20" width="${VW + 40}" height="${VH + 40}"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></defs>${buses}<path class="trail" d="${r.trail}"/>${seg}${train}${packets}${tags}`;

  const d = Math.max(32, Math.min(50, 46 * s));
  nodesEl.innerHTML = stops.map(st => `<button class="node${K === 'L' && st.L[1] < 200 ? ' up' : ''}${st.x ? ' x' : ''}${st.hub ? ' hub' : ''}${seen.has(st.id) ? ' seen' : ''}" type="button" data-id="${st.id}" style="--c:${st.c};--d:${(st.x ? d * 1.35 : d).toFixed(0)}px" aria-label="${esc(st.label)}, ${esc(st.sub)}">
      <span class="dot">${st.x ? '✕' : st.hub ? ({blog: POSTS.length, projects: PROJECTS.length, talks: TALKS.length}[st.id]) : seen.has(st.id) ? '✓' : ''}</span><span class="lbl"><b>${esc(st.label)}</b><small>${esc(st.sub)}</small></span></button>`).join('');
  nodesEl.querySelectorAll('.node').forEach(n => {
    const st = byId[n.dataset.id], dot = n.querySelector('.dot');
    n.style.left = `${Math.max(4, Math.min(W - n.offsetWidth - 4, ox + st[K][0] * s - n.offsetWidth / 2))}px`;
    n.style.top = `${oy + st[K][1] * s - dot.offsetTop - dot.offsetHeight / 2}px`;
  });
  const cur = panel.hidden ? null : order[current];
  if (cur) { const n = nodesEl.querySelector(`[data-id="${cur}"]`); if (n) n.classList.add('active'); }
};

// ---------- panel ----------
const panel = document.getElementById('panel');
const pBody = document.getElementById('pBody');
const pBack = document.getElementById('pBack');
let current = 0, view = null, lastFocus = null;

const setHead = (kicker, title, lead, c, cink) => {
  panel.style.setProperty('--c', c);
  panel.style.setProperty('--cink', cink || '#1e1621');
  document.getElementById('pKicker').textContent = kicker;
  document.getElementById('pTitle').textContent = title;
  const l = document.getElementById('pLead'); l.textContent = lead || ''; l.hidden = !lead;
};
const openStop = id => {
  const i = order.indexOf(id); if (i < 0) return;
  current = i; view = {type: 'stop', id};
  const st = byId[id];
  setHead(st.kicker, st.title, st.lead, st.c, st.cink);
  pBody.innerHTML = st.body();
  pBack.hidden = true;
  document.getElementById('pPos').textContent = `${i + 1} / ${order.length}`;
  document.getElementById('prevBtn').disabled = i === 0;
  document.getElementById('nextBtn').textContent = i === order.length - 1 ? 'Back to start' : 'Next stop →';
  show();
  seen.add(id);
  try { localStorage.setItem('sv-map-seen', JSON.stringify([...seen])); } catch (e) {}
  progress(); render();
  pBody.scrollTop = 0;
};
const openProject = pid => {
  const p = PROJECTS.find(x => x.id === pid); if (!p) return;
  view = {type: 'project', id: pid};
  setHead(`Projects · ${p.kind}`, p.title, '', C.mustard);
  pBody.innerHTML = projectDetail(p);
  pBack.hidden = false; pBody.scrollTop = 0;
  pBack.focus();
};
const show = () => {
  if (panel.hidden) { lastFocus = document.activeElement; panel.hidden = false; document.body.classList.add('panel-open'); }
  document.getElementById('pClose').focus();
};
const close = () => {
  panel.hidden = true; document.body.classList.remove('panel-open'); render();
  const n = nodesEl.querySelector(`[data-id="${order[current]}"]`);
  (lastFocus && document.contains(lastFocus) ? lastFocus : n)?.focus();
};

nodesEl.addEventListener('click', e => { const b = e.target.closest('.node'); if (b) openStop(b.dataset.id); });
document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openStop(a.dataset.open); }));
pBody.addEventListener('click', async e => {
  const f = e.target.closest('[data-filter]');
  if (f) { pBody.innerHTML = projectList(f.dataset.filter); pBody.querySelector(`[data-filter="${CSS.escape(f.dataset.filter)}"]`)?.focus(); return; }
  const pr = e.target.closest('[data-project]');
  if (pr) { openProject(pr.dataset.project); return; }
  const cm = e.target.closest('#copyMail');
  if (cm) { try { await navigator.clipboard.writeText('sakshivij12@gmail.com'); cm.textContent = 'Copied'; } catch (err) { cm.textContent = 'Select the email above'; } }
});
pBack.addEventListener('click', () => openStop('projects'));
document.getElementById('pClose').addEventListener('click', close);
document.getElementById('prevBtn').addEventListener('click', () => openStop(order[Math.max(0, current - 1)]));
document.getElementById('nextBtn').addEventListener('click', () => openStop(order[current === order.length - 1 ? 0 : current + 1]));
document.addEventListener('keydown', e => {
  if (panel.hidden) return;
  if (e.key === 'Escape') close();
});

// First visit: offer the simpler, scrolling version.
const ask = document.getElementById('ask');
let asked = false;
try { asked = localStorage.getItem('sv-map-asked') === '1'; } catch (e) {}
if (ask && !asked) {
  ask.hidden = false;
  document.getElementById('askMap').focus();
  const remember = () => { try { localStorage.setItem('sv-map-asked', '1'); } catch (e) {} };
  document.getElementById('askMap').addEventListener('click', () => { remember(); ask.hidden = true; });
  document.getElementById('askSimple').addEventListener('click', remember);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !ask.hidden) { remember(); ask.hidden = true; } });
}

const stageObs = new ResizeObserver(render);
stageObs.observe(stage);
progress();
}

{
const NS = 'http://www.w3.org/2000/svg';
const PAINT = ['#8fbfc6', '#e5b437', '#d94b3b', '#f0b7a6'];

// Seeded random so the painting looks the same on every visit.
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const between = (a, b) => a + (b - a) * rnd();

const roughFilter = id => `
  <filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="3" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G"/>
  </filter>`;

// One brush stroke: a gently bent line with round ends.
const stroke = (x1, y1, x2, y2, w, color, op = .92, filter = 'rough') => {
  const mx = (x1 + x2) / 2 + between(-30, 30), my = (y1 + y2) / 2 + between(-30, 30);
  return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${color}" stroke-width="${w.toFixed(1)}" stroke-linecap="round" fill="none" opacity="${op}" filter="url(#${filter})"/>`;
};
const specks = (n, x0, y0, x1, y1, colors) => Array.from({length: n}, () =>
  `<circle cx="${between(x0, x1).toFixed(1)}" cy="${between(y0, y1).toFixed(1)}" r="${between(1.2, 4.5).toFixed(1)}" fill="${colors[Math.floor(rnd() * colors.length)]}" opacity="${between(.5, .9).toFixed(2)}"/>`).join('');

// ---------- hero: career line with a moving train ----------
const map = document.getElementById('map');
if (map) {
  const stops = [
    {y: '2017', n: 'IGDTUW', d: 'MCA'},
    {y: '2020', n: 'Blackstone COE', d: 'Developer → Senior'},
    {y: '2024', n: 'Galytix', d: 'Senior Backend'},
    {y: '2025', n: 'Juniper Square', d: 'Now'}
  ];
  const seg = ['#8fbfc6', '#e5b437', '#d94b3b'];   // one colour per stretch of the line
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = () => {
    const W = map.clientWidth, H = map.clientHeight, v = W < 520;
    if (!W || !H) return;
    let pts, ends, lab;
    if (!v) {
      const L = 12, R = W - 12, y = H * .45;
      pts = stops.map((p, i) => [L + (R - L) * (.06 + .88 * i / (stops.length - 1)), y]);
      ends = [[L, y], [R, y]];
      lab = (p, [x, yy], i) => {
        const a = i === 0 ? 'start' : i === stops.length - 1 ? 'end' : 'middle';
        const xx = i === 0 ? x - 16 : i === stops.length - 1 ? x + 16 : x;
        return `<text x="${xx}" y="${yy - 34}" text-anchor="${a}" fill="var(--coral)" font-weight="800" font-size="16">${p.y}</text>
          <text x="${xx}" y="${yy + 48}" text-anchor="${a}" fill="var(--ink)" font-weight="800" font-size="19">${p.n}</text>
          <text x="${xx}" y="${yy + 72}" text-anchor="${a}" fill="var(--muted)" font-size="15">${p.d}</text>`;
      };
    } else {
      const x = 26, T = 18, B = H - 18;
      pts = stops.map((p, i) => [x, T + (B - T) * (.06 + .88 * i / (stops.length - 1))]);
      ends = [[x, T], [x, B]];
      lab = (p, [xx, yy]) => `<text x="${xx + 32}" y="${yy - 12}" fill="var(--coral)" font-weight="800" font-size="14">${p.y}</text>
        <text x="${xx + 32}" y="${yy + 9}" fill="var(--ink)" font-weight="800" font-size="17">${p.n}</text>
        <text x="${xx + 32}" y="${yy + 29}" fill="var(--muted)" font-size="14">${p.d}</text>`;
    }
    const line = (a, b, c, w) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    const last = pts[pts.length - 1], prev = pts[pts.length - 2];
    const train = still ? '' : `<g><rect x="-15" y="-8" width="30" height="16" rx="8" fill="var(--ink)"/><rect x="2" y="-4" width="8" height="8" rx="2" fill="#e5b437"/><animateMotion dur="3.2s" repeatCount="indefinite" path="M ${prev[0]} ${prev[1]} L ${last[0]} ${last[1]}" rotate="auto"/></g>`;
    map.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">
      ${line(ends[0], ends[1], 'var(--surface)', 24)}
      ${line(ends[0], pts[0], seg[0], 10)}
      ${pts.slice(0, -1).map((q, i) => line(q, pts[i + 1], seg[i], 10)).join('')}
      ${line(last, ends[1], '#f0b7a6', 10)}
      ${train}
      ${pts.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="${i === pts.length - 1 ? 16 : 13}" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/>${i === pts.length - 1 ? `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="var(--coral)"/>` : ''}`).join('')}
      ${stops.map((p, i) => lab(p, pts[i], i)).join('')}
    </svg>`;
  };
  const mapObs = new ResizeObserver(draw);
  mapObs.observe(map);
}

// ---------- work: one tab per company ----------
const coTabs = document.getElementById('coTabs');
const coPanel = document.getElementById('coPanel');
if (coTabs && coPanel && window.COMPANIES) {
  const esc = t => String(t).replace(/[&<>"']/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[m]));
  const cos = window.COMPANIES;
  const showCo = i => {
    const c = cos[i];
    [...coTabs.children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    coPanel.innerHTML = `<div class="meta"><div class="when">${esc(c.when)}</div><h3>${esc(c.name)}</h3><div class="t">${esc(c.role)} · ${esc(c.where)}</div><p>${esc(c.summary)}</p><div class="chips">${c.stack.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div></div>
      <div class="builds">${c.projects.map(p => `<div class="build"><b>${esc(p.t)}</b><p>${esc(p.d)}</p></div>`).join('')}</div>`;
  };
  coTabs.innerHTML = cos.map((c, i) => `<button class="tab" role="tab" type="button" id="tab-${c.id}" aria-controls="coPanel">${esc(c.name)} <small>${esc(c.when)}</small></button>`).join('');
  [...coTabs.children].forEach((b, i) => b.addEventListener('click', () => showCo(i)));
  coTabs.addEventListener('keydown', e => {
    const tabs = [...coTabs.children], i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length; showCo(n); tabs[n].focus(); }
  });
  showCo(0);
}

// ---------- projects, writing and talks from content.js ----------
{
  const esc = t => String(t).replace(/[&<>"']/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[m]));
  const fmt = d => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'});
  const cols = ['#e5b437', '#8fbfc6', '#d94b3b', '#f0b7a6'];
  const grid = document.getElementById('pGrid'), fbar = document.getElementById('pFilters');
  const projects = window.PROJECTS || [];
  if (grid && fbar) {
    const filters = ['All', ...new Set(projects.flatMap(p => p.tags))];
    const draw = f => {
      fbar.innerHTML = filters.map(x => `<button type="button" class="filt" data-f="${esc(x)}" aria-pressed="${x === f}">${esc(x)}</button>`).join('');
      grid.innerHTML = projects.filter(p => f === 'All' || p.tags.includes(f)).map((p, i) => `<article class="pc" style="--c:${cols[i % 4]}">
        <span class="m">${esc(p.kind)}${p.year ? ' · ' + esc(p.year) : ''}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
        <div class="chips">${p.stack.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>
        ${p.link ? `<a class="gh" href="${esc(p.link)}">View on GitHub →</a>` : ''}</article>`).join('');
    };
    fbar.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { draw(b.dataset.f); fbar.querySelector(`[data-f="${CSS.escape(b.dataset.f)}"]`)?.focus(); } });
    draw('All');
  }
  const wp = document.getElementById('wPosts');
  if (wp) {
    const posts = (window.POSTS || []).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);
    wp.innerHTML = posts.map(p => `<a class="wpost" href="blog/${esc(p.slug)}.html"><span class="d">${esc(fmt(p.date))} · ${p.mins} min read</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="go">Read the post</div></a>`).join('')
      + ((window.POSTS || []).length > 2 ? `<p style="margin-top:12px"><a href="blog/index.html">All posts →</a></p>` : '');
    document.getElementById('wDrafts').innerHTML = (window.DRAFTS || []).map(d => `<div><span>Coming up</span><b>${esc(d)}</b></div>`).join('');
  }
  const wt = document.getElementById('wTalks');
  if (wt) wt.innerHTML = (window.TALKS || []).map(t => `<div class="talk">${t.logo ? `<img class="lg tl-logo" src="assets/logos/${esc(t.logo)}.png" alt="" width="36" height="36">` : ''}<span class="d">${esc(fmt(t.date))} · ${esc(t.place)}</span><h3>${esc(t.title)}</h3><p>${esc(t.event)}. ${esc(t.about)}</p>
      <div class="links">${t.slides ? `<a class="btn fill" href="${esc(t.slides)}">Slides</a>` : ''}${t.link ? `<a class="btn" href="${esc(t.link)}">Event page</a>` : ''}</div></div>`).join('');
}

// ---------- about: paint swatches ----------
const paint = document.getElementById('paint');
if (paint) {
  seed = 23;
  let s = '';
  const rows = [[60, '#8fbfc6'], [120, '#e5b437'], [180, '#d94b3b'], [240, '#f0b7a6'], [295, 'var(--ink)']];
  rows.forEach(([y, c], i) => { s += stroke(between(20, 60), y, between(320, 385), y + between(-25, 25), i === 4 ? 26 : between(46, 60), c, .93); });
  s += stroke(70, 30, 140, 320, 14, 'var(--ink)', .9);
  s += specks(36, 10, 10, 395, 335, PAINT);
  paint.innerHTML = `<svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>${roughFilter('rough2')}</defs>${s.replaceAll('url(#rough)', 'url(#rough2)')}</svg>`;
}

// ---------- token tax bars ----------
const bars = document.getElementById('bars');
if (bars) {
  const data = [
    ['Hindi', 7.4, 1.6], ['Urdu', 6.3, 1.7], ['Bengali', 9.6, 1.7], ['Gujarati', 12.2, 1.8],
    ['Marathi', 7.8, 1.8], ['Telugu', 13.0, 1.9], ['Malayalam', 15.1, 2.0], ['Tamil', 15.4, 2.0],
    ['Kannada', 13.6, 2.0], ['Punjabi', 7.8, 2.6]
  ];
  const max = Math.max(...data.map(d => d[1]));
  const row = (cls, v) => `<div class="r"><div class="bar ${cls}" style="width:${(v / max * 100).toFixed(1)}%"></div><span class="v">${v.toFixed(1)}×</span></div>`;
  bars.innerHTML = data.map(([l, a, b]) => `<span class="l">${l}</span><div class="b">${row('old', a)}${row('new', b)}</div>`).join('');
}

// ---------- community ----------
const comm = document.getElementById('comm');
if (comm) {
  const items = [
    ['Co-organiser, PyLadies Delhi and PyLadies India', 'Meetups for women who code in Python'],
    ['Java mentor, Coding Coach', '2019 – 2021, one-to-one mentoring'],
    ['Computer science tutor, Chegg', '2018 – 2020, core CS for 200+ students worldwide'],
    ['Mentor, WooTech', 'Guided learners through building an e-commerce app'],
    ['Volunteer, Women Who Code Delhi', 'Organised open-source community events'],
    ['Volunteer, Rise All Foundation', '2017 – 2018, supporting students through education']
  ];
  comm.innerHTML = items.map(([a, b]) => `<div class="ci"><b>${a}</b><span>${b}</span></div>`).join('');
}

// ---------- contact splash ----------
const splash = document.getElementById('splash');
if (splash) {
  seed = 41;
  let s = '';
  for (let i = 0; i < 11; i++) {
    const x = between(120, 260), y = between(200, 400);
    s += stroke(x, y, x + between(180, 290), y - between(110, 220), between(30, 58), PAINT[i % 4], between(.8, .95), 'rough3');
  }
  s += specks(34, 100, 40, 560, 400, PAINT);
  splash.innerHTML = `<defs>${roughFilter('rough3')}</defs>${s}`;
}

// ---------- page rail ----------
const rail = document.getElementById('rail');
const pages = [...document.querySelectorAll('.page[id]')];
if (rail && pages.length) {
  rail.innerHTML = pages.map(p => `<a href="#${p.id}" aria-label="${p.dataset.label}" title="${p.dataset.label}"></a>`).join('');
  const dots = [...rail.children];
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const i = pages.indexOf(e.target);
      dots.forEach((d, j) => j === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
    });
  }, {threshold: .55});
  pages.forEach(p => io.observe(p));
}

// ---------- copy email ----------
const btn = document.getElementById('copyBtn');
if (btn) btn.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('sakshivij12@gmail.com'); btn.textContent = 'Copied'; }
  catch (e) { btn.textContent = 'Select the email above'; }
  setTimeout(() => { btn.textContent = 'Copy email'; }, 2200);
});
}

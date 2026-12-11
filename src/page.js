import './site.css';
import { SITE, SERVICES, WORK, PROJECTS, PROCESS, PARTNERS, WAYS } from './data.js';
import SIZES from './work-sizes.json';
import ALTS from './work-alt.json';
import { showcase, mountShowcase } from './showcase.js';
import { vexcase, mountVex, filmReel, mountFilms } from './vexcase.js';
import { contactRow, contactItems } from './contact.js';
import { fitThumbs } from './fit.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const page = document.body.dataset.page;

/* header, mobile menu, footer */
const links = [['work', 'Work'], ['case-studies', 'Case studies'], ['services', 'Services'], ['about', 'About'], ['contact', 'Contact']];
const navA = links.map(([k, t]) => `<a href="${k}.html"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('');
document.body.insertAdjacentHTML('afterbegin', `
<div class="grid-ov" aria-hidden="true"><div>${'<span></span>'.repeat(12)}</div></div>
<header class="hdr"><div class="wrap">
  <a class="logo" href="index.html" aria-label="${esc(SITE.name)}, home">harishashmi<i></i></a>
  <nav class="nav" aria-label="Main">${navA}</nav>
  <div class="hr">
    ${SITE.phone ? `<a class="hcall" href="tel:${SITE.tel}" aria-label="Call ${esc(SITE.phone)}"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>${esc(SITE.phone)}</span></a>` : ''}
    <button class="spec" type="button" aria-pressed="false"><i></i>Spec view</button>
    <a class="btn" href="contact.html">Start a project</a>
    <button class="burger" type="button" aria-label="Menu" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M3 7h14M3 13h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  </div>
</div></header>
<nav class="mnav" aria-label="Mobile">${navA}<a href="index.html">The 3D studio</a><a class="btn" href="contact.html">Start a project</a>${contactRow('mini')}</nav>`);

/* night sky behind every page: twinkling stars that drift with scroll */
(() => {
  const c = document.createElement('canvas'); c.id = 'sky'; c.setAttribute('aria-hidden', 'true'); document.body.prepend(c);
  const g = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, D, stars = [];
  const make = () => { D = Math.min(devicePixelRatio, 2); W = c.width = innerWidth * D; H = c.height = innerHeight * D;
    stars = Array.from({ length: Math.round((innerWidth * innerHeight) / 2600) }, () => ({ x: Math.random() * W, y: Math.random() * H, z: 0.2 + Math.random() ** 3 * 1.6, p: Math.random() * 6.28, s: 0.5 + Math.random() * 2 })); };
  make(); addEventListener('resize', make);
  const draw = (t) => {
    g.clearRect(0, 0, W, H); const sy = scrollY * D;
    for (const s of stars) {
      const y = (((s.y - sy * s.z * 0.15) % H) + H) % H, a = (0.35 + 0.65 * Math.abs(Math.sin(t * 0.0006 * s.s + s.p))) * Math.min(1, s.z);
      const r = s.z * D * 0.9;
      if (s.z > 1.2) { const gr = g.createRadialGradient(s.x, y, 0, s.x, y, r * 6); gr.addColorStop(0, `rgba(220,226,240,${a * 0.5})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(s.x - r * 6, y - r * 6, r * 12, r * 12); }
      g.fillStyle = `rgba(235,238,245,${a})`; g.beginPath(); g.arc(s.x, y, r, 0, 6.283); g.fill();
    }
    if (!still) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw); if (still) addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
})();

const yr = new Date().getFullYear();
const social = [['LinkedIn', SITE.linkedin], ['Instagram', SITE.instagram]].filter((x) => x[1]);
document.body.insertAdjacentHTML('beforeend', `
<footer class="ftr"><div class="wrap">
  <div class="fcols">
    <div><a class="logo" href="index.html">harishashmi<i></i></a><p class="tag">Graphic design and video editing for brands, agencies and corporate teams.</p></div>
    <div><h4>Services</h4><ul>${SERVICES.map((s) => `<li><a href="services.html#${s.id}">${esc(s.title)}</a></li>`).join('')}</ul></div>
    <div><h4>Studio</h4><ul><li><a href="index.html">3D studio</a></li><li><a href="work.html">Work</a></li><li><a href="case-studies.html">Case studies</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><h4>Find me</h4><ul>${contactItems().map((x) => `<li class="ct"><a href="${esc(x.href)}"${x.ext ? ' target="_blank" rel="noopener"' : ''}><small>${x.label}</small>${esc(x.value).replace('@', '@<wbr>')}</a></li>`).join('')}${social.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${t}</a></li>`).join('')}${SITE.location ? `<li>${esc(SITE.location)}</li>` : ''}<li><a href="contact.html">Send a message</a></li></ul></div>
  </div>
  <p class="copy">© ${yr} ${esc(SITE.name)}. All rights reserved.</p>
</div></footer>`);

const burger = $('.burger');
burger.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); });

/* spec view: outline headings and media with their live sizes */
const spec = $('.spec');
function measure() { document.querySelectorAll('[data-spec]').forEach((el) => { const r = el.getBoundingClientRect(); el.dataset.size = `${Math.round(r.width)} × ${Math.round(r.height)}`; }); }
spec.addEventListener('click', () => {
  const on = document.body.classList.toggle('specon'); spec.setAttribute('aria-pressed', on); if (on) measure();
  try { localStorage.setItem('hh-spec', on ? '1' : ''); } catch {}
});
addEventListener('resize', () => document.body.classList.contains('specon') && measure());
try { if (localStorage.getItem('hh-spec')) spec.click(); } catch {}

const pad = (n) => String(n).padStart(2, '0');

/* who I work with: agencies and corporate teams */
document.querySelectorAll('[data-partners]').forEach((el) => {
  el.innerHTML = `<div class="pgrid">${PARTNERS.map((p) => `<article class="pcol rv"><p class="kick">${esc(p.title)}</p><h3>${esc(p.head)}</h3><p>${esc(p.lead)}</p>
    <ul class="ticks">${p.points.map(([t, b]) => `<li><span><b>${esc(t)}</b><span>${esc(b)}</span></span></li>`).join('')}</ul>
    <a class="btn${p.id === 'brands' ? ' line' : ''}" href="contact.html?who=${p.id}">${p.id === 'agencies' ? 'Talk about a partnership' : 'Talk about your team’s needs'}</a></article>`).join('')}</div>
  <div class="ways rv"><span class="label">Ways to work together</span><ol>${WAYS.map((w) => `<li><b>${esc(w.title)}</b><span>${esc(w.body)}</span></li>`).join('')}</ol></div>`;
});

/* case studies index */
const casesEl = $('#cases');
if (casesEl) {
  const list = PROJECTS.filter((p) => p.caseStudy);
  casesEl.innerHTML = list.map((p, i) => { const w = WORK.find((x) => x.id === p.id), svc = SERVICES.find((x) => x.id === p.service);
    return `<a class="case rv in" href="${esc(w.link)}"><div class="cov"><img src="${esc(w.coverL)}" alt="${esc(p.title)}" loading="${i < 2 ? 'eager' : 'lazy'}"></div>
    <div class="ctext"><span class="num">${pad(i + 1)} · ${esc(svc.title)}</span><h2>${esc(p.title)}</h2><p class="cl">${esc(p.client)}</p>
    <dl><div><dt>The challenge</dt><dd>${esc(p.short?.challenge || p.challenge)}</dd></div><div><dt>The result</dt><dd>${esc(p.short?.result || p.result)}</dd></div></dl>
    <span class="more">Read the case study →</span></div></a>`; }).join('')
    + `<div class="soon rv in"><p class="kick">Coming soon</p><h3>More case studies are on the way.</h3><p>New stories from video, websites and recent campaigns are being written up. Want to see something specific?</p><a class="btn line" href="contact.html">Ask for recent work</a></div>`;
}

/* work: grouped by service, in service order */
const card = (w, big) => `<a class="wk rv in${big ? ' wide' : ''}" href="${esc(w.link)}"><div class="cov"><img src="${esc(w.cover)}" alt="${esc(w.title)}" loading="lazy"><span class="go" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M5 11 11 5M6 5h5v5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></span></div>
  <div class="wm"><h3>${esc(w.title)}</h3><p>${esc(w.client)}</p></div><p>${esc(w.summary)}</p></a>`;
const soon = (s) => `<div class="soon rv in"><p class="kick">In the studio</p><h3>${esc(s.title)} case studies are being prepared.</h3><p>Ask me for recent work and I’ll send it over, or tell me what you need.</p><a class="btn line" href="contact.html?service=${esc(s.id)}">Ask about ${esc(s.title.toLowerCase())}</a></div>`;
const vexP = PROJECTS.find((p) => p.story === 'vex' && p.vex?.films);
const filmsBlock = () => `<div class="wfilms lx rv in"><div class="wfhead"><p class="kick">Films · VEX IQ Robotics Competition, India Regionals 2026–27</p><p>${esc(vexP.vex.films.text)}</p></div>
  ${filmReel(vexP)}<p class="lx-hint">Sound on. Tap a film to play it; the others pause. <a href="project.html?p=${vexP.id}#lx-films">See them in the case study →</a></p></div>`;
const works = $('#works');
if (works) {
  $('#filters').innerHTML = SERVICES.map((s, i) => `<a href="#w-${s.id}">${pad(i + 1)} ${esc(s.title)}</a>`).join('');
  works.innerHTML = SERVICES.map((s, i) => { const list = WORK.filter((w) => w.service === s.id);
    return `<section class="wgroup" id="w-${s.id}"><header class="ghead rv"><span class="num">${pad(i + 1)} / ${pad(SERVICES.length)}</span><h2>${esc(s.title)}</h2><p>${esc(s.short)}</p><a class="more" href="services.html#${s.id}">How I work on this →</a></header>
      ${s.id === 'video' && vexP ? filmsBlock() : ''}<div class="works">${list.length ? list.map((w, j) => card(w, j === 0 && list.length !== 2)).join('') : s.id === 'video' && vexP ? '' : soon(s)}</div></section>`; }).join('');
  mountFilms(works);
}

/* services list */
const svcEl = $('#svcs');
if (svcEl) svcEl.innerHTML = SERVICES.map((s, i) => `<article class="svc rv" id="${s.id}"><div><h2>${esc(s.title)}</h2><span class="num">0${i + 1} / 0${SERVICES.length}${WORK.some((w) => w.service === s.id) ? ` · ${WORK.filter((w) => w.service === s.id).length} projects` : ''}</span></div>
  <div><p class="prob"><b>The problem.</b> ${esc(s.problem)}</p><p><b>The solution.</b> ${esc(s.body)}</p><ul class="chips">${s.deliver.map((d) => `<li>${esc(d)}</li>`).join('')}</ul><p class="for">Good for: ${esc(s.for)}</p>${s.id === 'video' && vexP ? `<div class="rel">${vexP.vex.films.items.slice(0, 3).map(([id, t]) => `<a href="work.html#w-video"><img src="work/${vexP.folder}/${id}-p.jpg" alt="" loading="lazy"><span>${esc(t)} · VEX IQ</span></a>`).join('')}</div>` : ''}${WORK.some((w) => w.service === s.id) ? `<div class="rel">${WORK.filter((w) => w.service === s.id).map((w) => `<a href="${esc(w.link)}"><img src="${esc(w.cover)}" alt="" loading="lazy"><span>${esc(w.title)}</span></a>`).join('')}</div>` : ''}</div></article>`).join('');

/* project case study */
const proj = $('#proj');
if (proj) {
  const p = PROJECTS.find((x) => x.id === new URLSearchParams(location.search).get('p')) || PROJECTS[0];
  const svc = SERVICES.find((s) => s.id === p.service), size = Object.fromEntries((SIZES[p.folder] || []).map((x) => [x.n, x]));
  const alt = ALTS[p.folder] || {};
  document.title = `${p.title} — Haris Hashmi`;
  if (p.story === 'vex') {
    proj.classList.add('lx'); proj.innerHTML = vexcase(p, svc, size); mountVex(proj, p);
  } else if (p.showcase) {
    const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Nunito+Sans:wght@400;600&display=swap'; document.head.append(f);
    proj.classList.add('gx'); proj.innerHTML = showcase(p, svc); mountShowcase(proj, p);
  } else {
  const all = [];
  const ar = (id) => { const z = size[id]; return z ? z.w / z.h : 16 / 9; };
  const img = (id, sizes, attrs = '', eager = false) => { const z = size[id] || { w: 16, h: 9 }, b = `work/${p.folder}/${id}`; all.push(b + '.webp');
    return `<figure${attrs}><img src="${b}${p.one ? '' : '-s'}.webp"${p.one ? '' : ` srcset="${b}-s.webp 900w, ${b}.webp 1800w" sizes="${sizes}"`} width="${z.w}" height="${z.h}" alt="${esc(alt[id] || p.title)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} data-i="${all.length - 1}"></figure>`; };
  const glow = (id) => `<img class="amb" src="work/${p.folder}/${id}${p.one ? '' : '-s'}.webp" alt="" aria-hidden="true" loading="lazy">`;
  // justified rows: each row's images share one height; widths follow their aspect ratios
  const autoRows = (ids, max = 3.4) => { const rows = []; let row = [], sum = 0;
    for (const id of ids) { const a = ar(id); if (row.length && (sum + a > max || row.length === 3)) { rows.push(row); row = []; sum = 0; } row.push(id); sum += a; }
    if (row.length) rows.push(row); return rows; };
  // one big image: as wide as the screen allows without getting taller than the view
  const feature = (id) => `<div class="vfeat rv" style="--ar:${ar(id).toFixed(3)}">${glow(id)}${img(id, '(max-width: 1600px) 100vw, 1600px', ' class="vfig"')}</div>`;
  const row = (r) => { const tot = r.reduce((s, id) => s + ar(id), 0);
    if (r.length === 1) return ar(r[0]) >= 1.3 ? feature(r[0]) : `<div class="jrow rv" style="max-width:calc(80vh * ${ar(r[0]).toFixed(3)});margin-inline:auto">${img(r[0], '(max-width: 1300px) 100vw, 1240px', ' class="vfig"')}</div>`;
    return `<div class="jrow multi rv">${r.map((id) => img(id, `(max-width: 700px) 100vw, ${Math.round(1240 * ar(id) / tot)}px`, ` class="vfig" style="flex:${ar(id).toFixed(3)} 1 0"`)).join('')}</div>`; };
  // a run of similar images (billboards, posts, characters) becomes a sideways reel
  const reel = (ids, caps) => `<div class="vreel rv${caps ? ' capt' : ''}"><div class="vtrack" tabindex="0" aria-label="Gallery, scroll sideways">${ids.map((id, k) => { const f = img(id, '(max-width: 700px) 86vw, 900px', ` class="vfig" style="--ar:${ar(id).toFixed(3)}"`); return caps ? f.replace('</figure>', `<figcaption><b>${esc(caps[k][0])}</b><span>${esc(caps[k][1])}</span></figcaption></figure>`) : f; }).join('')}</div>
    <div class="vctl"><span class="vcount"><b>1</b> / ${ids.length}</span><button type="button" class="vprev" aria-label="Previous">←</button><button type="button" class="vnext" aria-label="Next">→</button></div></div>`;
  const similar = (ids) => { const a = ids.map(ar); return Math.max(...a) / Math.min(...a) < 1.7; };
  const gallery = (b) => {
    if (b.rows) return `<div class="jgal">${b.rows.map(row).join('')}</div>`;
    const ids = b.images;
    if (b.layout === 'full') return ids.map((id) => row([id])).join('');
    if (ids.length >= 5 && similar(ids)) return reel(ids);
    if (ids.length >= 2 && ar(ids[0]) >= 1.3) return feature(ids[0]) + `<div class="jgal">${autoRows(ids.slice(1), b.max).map(row).join('')}</div>`;
    return `<div class="jgal">${autoRows(ids, b.max).map(row).join('')}</div>`;
  };
  const light = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; };
  const block = (b) => {
    if (b.palette) return `<div class="vpal rv">${b.palette.map((c) => `<div style="--c:${esc(c.hex)}"${light(c.hex) ? ' class="lt"' : ''}><b>${esc(c.name || '')}</b><span>${esc(c.hex.toUpperCase())}</span>${c.rgb ? `<span>RGB ${esc(c.rgb)}</span>` : ''}${c.cmyk ? `<span>CMYK ${esc(c.cmyk)}</span>` : ''}</div>`).join('')}</div>`;
    if (b.fonts) return `<div class="vfonts rv">${b.fonts.map((f) => `<div><span class="kick">${esc(f.role)}</span>${f.css ? `<p class="vfs" style="font-family:${esc(f.css)}">${esc(f.sample || p.client)}</p><b>${esc(f.name)}</b>` : `<p class="vfs">${esc(f.name)}</p>`}${f.note ? `<span>${esc(f.note)}</span>` : ''}</div>`).join('')}</div>`;
    if (b.quote) return `<blockquote class="vq rv"><p>${esc(b.quote)}</p>${b.by ? `<cite>${esc(b.by)}</cite>` : ''}</blockquote>`;
    if (b.facts) return `<dl class="facts rv">${b.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
    if (b.flow) return `<ol class="flow">${b.flow.map(([t, d]) => `<li><b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}</li>`).join('')}</ol>`;
    if (b.steps) return `<ol class="psteps rv">${b.steps.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>`;
    if (b.cards) { const ids = b.cards.map((c) => c[2]).filter(Boolean);
      if (ids.length >= 6 && ids.length === b.cards.length && ids.every((id) => ar(id) > 1.5)) return reel(ids, b.cards);
      return `<div class="vcards${ids.length && ids.every((id) => ar(id) > 1.5) ? ' wide' : ''}">${b.cards.map(([t, d, id]) => `<div class="vcard rv">${id ? img(id, '(max-width: 700px) 100vw, 600px') : ''}<b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>`; }
    if (b.rows || b.images) return gallery(b);
    return '';
  };
  const chapterBlocks = (c) => c.blocks || (c.rows || c.images ? [{ images: c.images, rows: c.rows, layout: c.layout }] : []);
  const list = PROJECTS.filter((x) => x.service === p.service), i = PROJECTS.indexOf(p), next = PROJECTS[(i + 1) % PROJECTS.length];
  const nw = WORK.find((w) => w.id === next.id);
  const hw = ar(p.hero) >= 1.3;
  proj.classList.add('vx');
  proj.innerHTML = `
  <section class="vhero${hw ? ' wide' : ' tall'}"><div class="wrap vhgrid">
    <div class="vhtext">
      <nav class="crumb" aria-label="Breadcrumb"><a href="${p.caseStudy ? 'case-studies.html">Case studies' : 'work.html">Work'}</a><span>/</span><a href="work.html#w-${svc.id}">${esc(svc.title)}</a></nav>
      <p class="kick rv">${esc(p.client)} · ${esc(svc.title)}</p>
      <h1 class="rv">${esc(p.title)}</h1>
      <p class="vlead rv">${esc(p.summary)}</p>
    </div>
    <div class="vhimg rv" style="--ar:${ar(p.hero).toFixed(3)}">${glow(p.hero)}${img(p.hero, hw ? '(max-width: 1600px) 100vw, 1600px' : '(max-width: 900px) 100vw, 50vw', ' class="vfig"', true)}</div>
  </div></section>
  <section class="sec vbrief"><div class="wrap">
    <div class="vcir">
      <div class="rv"><span class="label">The challenge</span><p>${esc(p.challenge)}</p></div>
      <div class="rv"><span class="label">The idea</span><p>${esc(p.idea)}</p></div>
      <div class="rv"><span class="label">The result</span><p>${esc(p.result)}</p></div>
    </div>
    <dl class="pmeta rv"><div><dt>Client</dt><dd>${esc(p.client)}</dd></div><div><dt>Scope</dt><dd>${esc(p.type)}</dd></div><div><dt>Delivered</dt><dd>${p.deliver.map(esc).join(' · ')}</dd></div></dl>
  </div></section>
  ${p.chapters.length > 2 ? `<nav class="vdots" aria-label="Chapters">${p.chapters.map((c, k) => `<a href="#ch${k + 1}"><span>${esc(c.title)}</span></a>`).join('')}</nav>` : ''}
  ${p.chapters.map((c, k) => `<section class="chap vch" id="ch${k + 1}"><div class="wrap">
    <header class="rv"><span class="num">${pad(k + 1)}</span><h2>${esc(c.title)}</h2>${c.text ? `<p>${esc(c.text)}</p>` : ''}</header>
    ${chapterBlocks(c).map(block).join('')}
  </div></section>`).join('')}
  <section class="vnext"><a href="${nw.link}" class="vnlink"><img class="amb" src="${nw.cover}" alt="" aria-hidden="true" loading="lazy"><div class="wrap"><span class="label">Next project</span><h2>${esc(next.title)}</h2><span class="btn">Open it →</span></div><img class="vncov" src="${nw.coverL}" alt="" loading="lazy"></a></section>
  <section class="sec pnext"><div class="wrap">
    ${list.length > 1 ? `<span class="label">More ${esc(svc.title.toLowerCase())}</span><div class="mini3">${list.filter((x) => x !== p).map((x) => { const w = WORK.find((y) => y.id === x.id); return `<a href="${w.link}"><img src="${w.cover}" alt="" loading="lazy"><span>${esc(w.title)}</span></a>`; }).join('')}</div>` : ''}
    ${contactRow()}
    <div class="row"><a class="btn" href="contact.html?service=${svc.id}">Start a project like this</a><a class="btn line" href="${p.caseStudy ? 'case-studies.html">All case studies' : 'work.html">All work'}</a></div>
  </div></section>`;
  // reels: arrows, counter, drag with the mouse
  proj.querySelectorAll('.vreel').forEach((r) => { const t = r.querySelector('.vtrack'), figs = [...t.children], cnt = r.querySelector('.vcount b');
    const cur = () => { const mid = t.scrollLeft + t.clientWidth / 2; let k = 0, d = 1e9; figs.forEach((f, j) => { const c = f.offsetLeft + f.offsetWidth / 2, e = Math.abs(c - mid); if (e < d) { d = e; k = j; } }); return k; };
    const go = (k) => { const f = figs[Math.max(0, Math.min(figs.length - 1, k))]; t.scrollTo({ left: f.offsetLeft - (t.clientWidth - f.offsetWidth) / 2, behavior: 'smooth' }); };
    r.querySelector('.vprev').onclick = () => go(cur() - 1); r.querySelector('.vnext').onclick = () => go(cur() + 1);
    t.addEventListener('scroll', () => { cnt.textContent = cur() + 1; }, { passive: true });
    let down = null, moved = false;
    t.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, s: t.scrollLeft }; moved = false; t.classList.add('drag'); });
    addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 5) moved = true; t.scrollLeft = down.s - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = null; t.classList.remove('drag'); if (moved) go(cur()); });
    t.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  });
  // chapter dots: show where you are
  const dots = [...proj.querySelectorAll('.vdots a')];
  if (dots.length) { const secs = dots.map((a) => $(a.getAttribute('href')));
    const upd = () => { const y = innerHeight * 0.4; let k = -1; secs.forEach((s, j) => { if (s.getBoundingClientRect().top < y) k = j; });
      dots.forEach((a, j) => a.classList.toggle('on', j === k)); proj.querySelector('.vdots').classList.toggle('show', k >= 0 && secs.at(-1).getBoundingClientRect().bottom > innerHeight * 0.5); };
    addEventListener('scroll', upd, { passive: true }); upd(); }
  // lightbox
  const lb = $('#lb'), li = $('#lb img'); let at = 0;
  const show = (k) => { at = (k + all.length) % all.length; li.src = all[at]; };
  proj.addEventListener('click', (e) => { const t = e.target.closest('img[data-i]'); if (!t) return; show(+t.dataset.i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lbx').focus(); });
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  $('.lbx').onclick = close; $('.lbp').onclick = () => show(at - 1); $('.lbn').onclick = () => show(at + 1);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  addEventListener('keydown', (e) => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
}
}

/* process */
document.querySelectorAll('.steps[data-fill]').forEach((el) => { el.innerHTML = PROCESS.map((p) => `<li class="rv"><b>${esc(p.title)}</b><span>${esc(p.body)}</span></li>`).join(''); });

/* about photo */
const ctd = $('#ctdirect'); if (ctd) ctd.innerHTML = contactRow('big');
const ph = $('.photo'); if (ph && SITE.photo) ph.innerHTML = `<img src="${esc(SITE.photo)}" alt="${esc(SITE.name)}">`;

/* contact form */
const form = $('#form');
if (form) {
  $('#need').innerHTML = SERVICES.map((s) => `<label><input type="checkbox" name="need" value="${esc(s.title)}" data-id="${s.id}"><span>${esc(s.title)}</span></label>`).join('');
  const q = new URLSearchParams(location.search);
  if (q.get('brief')) $('#fm').value = q.get('brief');
  const pre = form.querySelector(`[data-id="${CSS.escape(q.get('service') || '')}"]`); if (pre) pre.checked = true;
  const who = { agencies: 'An agency', brands: 'A corporate team' }[q.get('who')]; const wr = who && form.querySelector(`[name=who][value="${who}"]`); if (wr) wr.checked = true;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = $('#msg'), n = $('#fn').value.trim(), em = $('#fe').value.trim();
    msg.classList.add('on');
    if (!n || !/^\S+@\S+\.\S+$/.test(em)) { msg.textContent = 'Please add your name and a valid email so I can reply.'; (n ? $('#fe') : $('#fn')).focus(); return; }
    const needs = [...form.querySelectorAll('[name=need]:checked')].map((x) => x.value).join(', ') || 'Not sure yet';
    const text = `Name: ${n}\nEmail: ${em}\nCompany: ${$('#fc').value}\nI am: ${form.querySelector('[name=who]:checked')?.value || ''}\nNeeds: ${needs}\nBudget: ${$('#fb').value}\nTimeline: ${$('#ft').value}\n\n${$('#fm').value}`;
    if (SITE.email) {
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Project enquiry from ' + n)}&body=${encodeURIComponent(text)}`;
      msg.innerHTML = `Your email app should open with the message ready. If it doesn’t, copy it and send it to <b>${esc(SITE.email)}</b>.<div class="copyrow"><button class="btn line" type="button" id="cp">Copy message</button></div>`;
    } else {
      msg.innerHTML = `Email isn’t connected on this site yet, so nothing was sent. Copy your message below and send it to me directly.<div class="copyrow"><button class="btn line" type="button" id="cp">Copy message</button><a class="btn" href="${esc(SITE.behance)}" target="_blank" rel="noopener">Open Behance</a></div>`;
    }
    $('#cp').addEventListener('click', async (ev) => { try { await navigator.clipboard.writeText(text); ev.target.textContent = 'Copied'; } catch { ev.target.textContent = 'Copy failed: select the text above'; } });
  });
}

/* reveal on scroll */
const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.1 });
document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el));

// let every thumbnail show its design whole if a crop would cut it
fitThumbs();

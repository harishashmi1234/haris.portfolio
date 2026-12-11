// Story layout for the VEX IQ "Level Up" event-branding case study (p.story === 'vex' in data.js).
// Copy sits in data.js (p.vex); this file only lays it out and wires the interactions:
// design-vs-event pairs, a scroll-lit level ladder, master-visual routes, a dark/light switch, an envelope
// that unpacks as you scroll, a tabbed collateral set, phone-framed films and the photos from the day.
import { contactRow } from './contact.js';
// line art (inlined so it can draw itself on) and the master-visual parts (tiny SVGs, inlined as data URIs)
const LINE = Object.fromEntries(Object.entries(import.meta.glob('./vexart/line/*.svg', { query: '?raw', import: 'default', eager: true })).map(([k, v]) => [k.split('/').pop().replace('.svg', ''), v.replace(/<\?xml[^>]*>/, '')]));
const MV = Object.fromEntries(Object.entries(import.meta.glob('./vexart/mv/*.svg', { query: '?url', import: 'default', eager: true })).map(([k, v]) => [k.split('/').pop().replace('.svg', ''), v]));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// The phone-framed film reel, also shown in Video & Motion on the Work page.
export function filmReel(p) {
  const V = p.vex, base = `work/${p.folder}/`;
  return `<div class="lx-reel" tabindex="0" aria-label="Films, scroll sideways">${V.films.items.map(([id, t, d, len]) => `<figure class="lx-film rv"><div class="lx-phone"><video src="${base}${id}.mp4" poster="${base}${id}-p.jpg" preload="none" playsinline controls></video><button type="button" class="lx-play" aria-label="Play ${esc(t)}"><i></i></button></div><figcaption><b>${esc(t)}</b><span>${esc(d)}</span><small>${esc(len)}</small></figcaption></figure>`).join('')}</div>`;
}

// films: one plays at a time
export function mountFilms(root) {
  const vids = [...root.querySelectorAll('.lx-film video')];
  root.querySelectorAll('.lx-film').forEach((f) => { const v = f.querySelector('video'), b = f.querySelector('.lx-play');
    b.addEventListener('click', () => { vids.forEach((o) => { if (o !== v) o.pause(); }); v.play(); });
    v.addEventListener('play', () => { f.classList.add('on'); vids.forEach((o) => { if (o !== v) o.pause(); }); });
    v.addEventListener('pause', () => f.classList.remove('on')); });
}

export function vexcase(p, svc, size) {
  const V = p.vex, base = `work/${p.folder}/`;
  const dim = (id) => size[id] || { w: 16, h: 9 };
  const pic = (id, cls = '', sizes = '(max-width: 900px) 100vw, 900px', alt = '') => { const z = dim(id);
    return `<img class="${cls}" src="${base}${id}.webp" width="${z.w}" height="${z.h}" alt="${esc(alt || V.alt[id] || p.title)}" loading="lazy" data-big="${base}${id}.webp">`; };
  const fig = (id, cap, cls = '', sizes) => `<figure class="lx-fig ${cls}" style="--ar:${(dim(id).w / dim(id).h).toFixed(3)}">${pic(id, '', sizes, V.alt[id] || cap)}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  const head = (n, kick, h, t) => `<header class="lx-head rv"><span class="lx-n">${n}</span><p class="kick">${esc(kick)}</p><h2>${esc(h)}</h2>${t ? `<p>${esc(t)}</p>` : ''}</header>`;
  // the chevron stack as drawn in the backdrop: bent shoulders, each one wider, deep orange fading to peach
  const CHV = [['249,23 338,80 365,133 249,77 134,133 161,80', '#f68a1e'], ['249,95 355,160 385,222 249,150 113,222 145,160', '#f89a40'], ['249,178 372,252 406,328 249,236 93,328 126,252', '#f9ad62'], ['249,268 412,375 463,472 249,368 37,472 86,375', '#fbc48e']];
  const chev = (n, cls = '') => { const c = CHV.slice(0, n), h = [140, 230, 335, 480][n - 1]; return `<svg class="lx-chev ${cls}" viewBox="30 16 440 ${h - 10}" aria-hidden="true">${c.map(([p, f], i) => `<polygon style="--i:${n - 1 - i};--c:${f}" points="${p}"/>`).join('')}</svg>`; };

  const who = V.catalogue.tabs.find(([t]) => t.startsWith('Who')), id0 = V.catalogue.tabs.filter((x) => x !== who);
  const ids = who[1].filter(([id]) => id.startsWith('id'));
  return `
  <section class="lx-hero">
    <video class="lx-bg" src="${base}loop.mp4" poster="${base}loop-p.jpg" muted loop playsinline autoplay aria-hidden="true"></video>
    <div class="wrap lx-hgrid">
      <div>
        <nav class="crumb" aria-label="Breadcrumb"><a href="case-studies.html">Case studies</a><span>/</span><a href="work.html#w-${svc.id}">${esc(svc.title)}</a></nav>
        <p class="kick rv">${esc(V.kicker)}</p>
        <h1 class="rv">Level <em>Up</em></h1>
        <p class="lx-role rv">${esc(V.role)}</p>
        <p class="lx-lead rv">${esc(V.lead)}</p>
        <div class="row rv"><a class="btn" href="#lx-bd">See how it was built ↓</a><a class="btn line" href="#lx-films">Watch the films</a></div>
      </div>
      ${chev(4, 'big rv')}
    </div>
    <div class="wrap lx-cities">${V.cities.map(([r, c, d, h]) => `<div class="rv"><b>${esc(r)}</b><span>${esc(c)} · ${esc(d)}</span><small>${esc(h)}</small></div>`).join('')}</div>
  </section>

  <section class="lx-brief"><div class="wrap">
    <dl class="lx-bgrid">${V.brief.map(([k, v]) => `<div class="rv"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <div class="lx-nums">${V.numbers.map(([n, t]) => `<div class="rv"><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</div>
  </div></section>

  <section class="sec lx-bd" id="lx-bd"><div class="wrap">
    ${head('01', 'The master visual', V.breakdown.title, V.breakdown.text)}
    <div class="lx-bdgrid">
      <div class="lx-build rv" role="img" aria-label="${esc(V.alt.mv)}, built up layer by layer">${V.breakdown.layers.map((x, i) => `<i class="lx-ly l${i}" style="background-image:url(${base}mvl.webp);background-position:0 ${i * 20}%"></i>`).join('')}${pic('mv', 'lx-final', '', V.alt.mv)}<button type="button" class="lx-replay" aria-label="Replay the build">↻ Replay</button></div>
      <ol class="lx-layers rv">${V.breakdown.layers.map(([t, d], i) => `<li data-i="${i}" tabindex="0" role="button" aria-label="Show the build up to: ${esc(t)}"><span>0${i + 1}</span><b>${esc(t)}</b><small>${esc(d)}</small></li>`).join('')}</ol>
    </div>
    <div class="lx-parts">
      <figure class="lx-part big rv">${chev(4, "part")}<figcaption>Chevron stack</figcaption></figure>
      <figure class="lx-part big rv"><img src="${base}lk3.webp" alt="Season lockup, India Regionals" loading="lazy"><figcaption>Season lockup</figcaption></figure>
      ${V.breakdown.parts.map(([k, t]) => MV[k] ? `<figure class="lx-part rv"><img src="${MV[k]}" alt="${esc(t)}" loading="lazy"><figcaption>${esc(t)}</figcaption></figure>` : '').join('')}
    </div>
    <p class="lx-note rv">${esc(V.breakdown.note)}</p>
    <div class="lx-kgrid">${fig('lk1', 'Lockup · India', 'navy rv')}${fig('lk3', 'Lockup · India Regionals', 'navy rv')}</div>
    <div class="lx-pal rv">${V.breakdown.palette.map(([n, h, f]) => `<div style="--c:${h};flex:${f}"${['#FFFFFF', '#08CAC4', '#FF8906'].includes(h) ? ' class="lt"' : ''}><b>${esc(n)}</b><span>${h}</span></div>`).join('')}</div>
  </div></section>

  <section class="sec lx-films dark" id="lx-films"><div class="wrap">
    ${head('02', 'The films', V.films.title, V.films.text)}
  </div>
    ${filmReel(p)}
    <p class="wrap lx-hint">Sound on. Tap a film to play it; the others pause. Swipe or scroll sideways for more.</p>
  </section>

  <section class="sec lx-pairs" id="lx-pairs"><div class="wrap">
    ${head('03', 'Design to venue', V.pairs.title, V.pairs.text)}
    <div class="lx-plist">${V.pairs.items.map(([d, ph, t, c], i) => { const z = dim(ph), ar = (z.w / z.h).toFixed(3);
      return `<article class="lx-pair rv${z.h > z.w ? ' tall' : ''}">
        <figure class="lx-pd" style="--ar:${ar}"><span class="lx-tag">Design</span>${pic(d, '', '600px', (V.alt[d] || t) + ', design file')}</figure>
        <figure class="lx-pp" style="--ar:${ar}"><span class="lx-tag on">At the event</span>${pic(ph, '', '600px', t + ' at the West regional, Pune')}</figure>
        <div class="lx-pt"><span>0${i + 1}</span><b>${esc(t)}</b><p>${esc(c)}</p></div>
      </article>`; }).join('')}</div>
  </div></section>

  <section class="sec lx-der"><div class="wrap">
    ${head('04', 'Line art', V.derive.title, V.derive.text)}
    <div class="lx-dlist">${V.derive.items.map(([k, ph, t, c]) => `<article class="lx-dv rv">
      <figure class="lx-dph"><span class="lx-tag">At the event</span>${pic(ph, '', '', t + ', photographed at the West regional')}</figure>
      <figure class="lx-dart" aria-label="${esc(t)}, line art"><span class="lx-tag on">Line art</span>${LINE[k] || ''}</figure>
      <div class="lx-dt"><b>${esc(t)}</b><p>${esc(c)}</p></div>
    </article>`).join('')}</div>
    <p class="lx-note rv">${esc(V.derive.note)}</p>
  </div></section>

  <section class="sec lx-moods"><div class="wrap">
    ${head('05', 'Backdrop and photobooth', V.moods.title, V.moods.text)}
    <div class="lx-switch rv" role="group" aria-label="Show the dark or the light version"><button type="button" aria-pressed="false" data-m="d">Dark version</button><button type="button" aria-pressed="true" data-m="l">Light version</button></div>
    <div class="lx-mgrid" data-m="l">
      <figure class="lx-mood lx-bgv rv"><span class="lx-tag">Dark · animated</span><div class="lx-vwrap"><video src="${base}${V.moods.loop[0]}.mp4" muted loop playsinline autoplay preload="metadata" aria-label="${esc(V.moods.loop[1])}"></video></div><figcaption><b>${esc(V.moods.loop[1])}</b> ${esc(V.moods.loop[2])}</figcaption></figure>
      ${V.moods.pairs.map(([d, l, t, ph, pc]) => `<div class="lx-mrow"><figure class="lx-mood rv"><span class="lx-tag">Design</span><div class="lx-mstack" style="--ar:${(dim(l).w / dim(l).h).toFixed(3)}">${pic(d, 'd')}${pic(l, 'l')}</div><figcaption>${esc(t)}</figcaption></figure><figure class="lx-mood lx-mph rv"><span class="lx-tag on">At the event</span><div class="lx-mstack" style="--ar:${(dim(l).w / dim(l).h).toFixed(3)}">${pic(ph, 'on')}</div><figcaption>${esc(pc)}</figcaption></figure></div>`).join('')}
    </div>
  </div></section>

  <section class="lx-env" id="lx-env"><div class="lx-sticky"><div class="wrap lx-egrid">
    <div class="lx-etext">
      ${head('06', 'The envelope', V.envelope.title, V.envelope.text)}
      <ul class="lx-elist">${V.envelope.items.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul>
    </div>
    <div class="lx-estage">
      <div class="lx-item badge">${pic('badge')}</div>
      <div class="lx-item stk">${pic('stk')}</div>
      <div class="lx-item b1">${pic('band')}</div>
      <div class="lx-item b2">${pic('bandd')}</div>
      <div class="lx-envl"><div class="lx-flip">${pic('env', 'f')}${pic('envb', 'b')}</div></div>
    </div>
  </div></div></section>
  <section class="sec lx-mock"><div class="wrap lx-mkgrid">
    <figure class="lx-fig rv"><span class="lx-tag">Design</span>${pic('env', '', '', 'Envelope front, design file')}${pic('envb', '', '', 'Envelope back, design file')}</figure>
    <figure class="lx-fig rv"><span class="lx-tag on">Mockup</span>${pic('mkenv')}<figcaption>The envelope, front and back, on uncoated stock.</figcaption></figure>
  </div></section>

  <section class="sec lx-people"><div class="wrap">
    ${head('07', 'Who’s who', 'A card for every role.', 'Six roles on one layout: the role name in big type, and a different colour for each role.')}
    <div class="lx-fan rv">${ids.map(([id, c], i) => `<div class="lx-card" style="--i:${i - (ids.length - 1) / 2}">${pic(id, '', '', c + ' ID card')}</div>`).join('')}</div>
    <div class="lx-mkgrid lx-idrow">
      <figure class="lx-fig rv"><span class="lx-tag">Design</span>${pic('id3', '', '', 'Judge ID card, design file')}<figcaption>Judge card, design file.</figcaption></figure>
      <figure class="lx-fig rv"><span class="lx-tag on">Mockup</span>${pic('mkid')}<figcaption>Judge and Competition Manager cards, in their sleeves on navy lanyards.</figcaption></figure>
    </div>
  </div></section>

  <section class="sec lx-cat"><div class="wrap">
    ${head('08', 'The full set', V.catalogue.title, V.catalogue.text)}
    <div class="lx-tabs lx-ctabs rv" role="tablist">${id0.map(([t, l], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-i="${i}">${esc(t)} <small>${l.length}</small></button>`).join('')}</div>
    ${id0.map(([t, l], i) => `<div class="lx-cpanel" role="tabpanel" aria-label="${esc(t)}"${i ? ' hidden' : ''}>${l.map(([id, c]) => fig(id, c, '')).join('')}</div>`).join('')}
  </div></section>

  <section class="sec lx-real"><div class="wrap">
    ${head('09', 'On the day', V.real.title, V.real.text)}
    <div class="lx-mason">${V.real.photos.map(([id, c]) => fig(id, c, 'rv')).join('')}</div>
  </div></section>

  <section class="sec lx-end"><div class="wrap">
    ${chev(3, 'end rv')}
    <h2 class="rv">${esc(V.end.title)}</h2>
    <p class="rv">${esc(V.end.text)}</p>
    ${contactRow('rv')}
    <div class="row rv"><a class="btn line" href="contact.html?service=${svc.id}">Send a brief</a><a class="btn line" href="case-studies.html">All case studies</a></div>
  </div></section>`;
}

export function mountVex(root, p) {
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) $$('.lx-bg, .lx-bgv video').forEach((v) => { v.removeAttribute('autoplay'); v.controls = true; });

  // master visual builds itself, layer by layer, then settles on the real file
  const bd = $('.lx-build'), lys = $$('.lx-ly'), lis = $$('.lx-layers li'); let tm = [];
  const step = (k) => { lys.forEach((l, i) => l.classList.toggle('on', i <= k)); bd.classList.toggle('done', k >= lys.length);
    lis.forEach((li, i) => { li.classList.toggle('on', i === k); li.classList.toggle('past', i < k || k >= lys.length); }); };
  const play = () => { tm.forEach(clearTimeout); tm = []; step(-1); for (let k = 0; k <= lys.length; k++) tm.push(setTimeout(() => step(k), 350 + k * 950)); };
  if (still) step(lys.length); else new IntersectionObserver((es, o) => es.forEach((x) => { if (x.isIntersecting) { play(); o.disconnect(); } }), { threshold: 0.45 }).observe(bd);
  $('.lx-replay').addEventListener('click', play);
  lis.forEach((li) => { const go = () => { tm.forEach(clearTimeout); step(+li.dataset.i); }; li.addEventListener('click', go); li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });

  // the envelope: contents slide out, then it turns over to show the back
  const env = $('.lx-env');
  const onScroll = () => {
    env.style.setProperty('--p', still ? 1 : prog(env).toFixed(3));
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  // line art draws itself on as each pair scrolls into view (driven from script: CSS attribute selectors on SVG are case-sensitive and minifiers lowercase them)
  const strokes = (f) => [...f.querySelectorAll('svg *')].filter((e) => e.getAttribute('pathLength'));
  if (!still) $$('.lx-dart').forEach((f) => strokes(f).forEach((e) => { e.style.strokeDasharray = '1'; e.style.strokeDashoffset = '1'; }));
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (!x.isIntersecting) return; io.unobserve(x.target); x.target.classList.add('drawn');
    if (still) return;
    strokes(x.target).forEach((e, i) => e.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1600, delay: Math.min(i * 18, 700), easing: 'cubic-bezier(.5,.1,.2,1)', fill: 'forwards' })); }), { threshold: 0.35 });
  $$('.lx-dart').forEach((f) => io.observe(f));

  // dark / light
  const mg = $('.lx-mgrid');
  $$('.lx-switch button').forEach((b) => b.addEventListener('click', () => { $$('.lx-switch button').forEach((x) => x.setAttribute('aria-pressed', x === b)); mg.dataset.m = b.dataset.m; }));

  // ID cards spread when they come into view
  new IntersectionObserver((es, o) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('open'); o.disconnect(); } }), { threshold: 0.5 }).observe($('.lx-fan'));

  // catalogue groups
  const ct = $$('.lx-ctabs button'), cp = $$('.lx-cpanel');
  ct.forEach((b) => b.addEventListener('click', () => { ct.forEach((x) => x.setAttribute('aria-selected', x === b)); cp.forEach((x, j) => (x.hidden = j !== +b.dataset.i)); }));

  mountFilms(root);

  // lightbox for every still
  const lb = document.querySelector('#lb'), li = lb?.querySelector('img'); if (!lb) return;
  const all = () => $$('img[data-big]').filter((m) => !m.closest('.lx-envl, .lx-item, .lx-rstage, .lx-mstack, .lx-build') && m.offsetParent); let at = 0, set = [];
  const show = (k) => { at = (k + set.length) % set.length; li.src = set[at].dataset.big; li.alt = set[at].alt; };
  $$('img[data-big]').filter((m) => !m.closest('.lx-envl, .lx-item, .lx-rstage, .lx-mstack, .lx-build')).forEach((m) => { m.style.cursor = 'zoom-in'; m.addEventListener('click', () => { set = all(); show(set.indexOf(m)); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lbx').focus(); }); });
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  lb.querySelector('.lbx').onclick = close; lb.querySelector('.lbp').onclick = () => show(at - 1); lb.querySelector('.lbn').onclick = () => show(at + 1);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  addEventListener('keydown', (e) => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
}

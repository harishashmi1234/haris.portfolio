import { contactRow } from './contact.js';
// Showcase layout for website case studies (p.showcase in data.js).
// Live-feeling browser and phone frames built from full-page captures:
// hover to scroll a page, a scroll-driven tour of the home page, a wireframe/final slider.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function showcase(p, svc) {
  const S = p.showcase, base = `work/${p.folder}/`;
  const pg = (k) => S.pages[k];
  // how far (in % of the image) a 16:10 window has to travel to reach the page's end
  const travel = (k, ratio = 0.625) => { const x = pg(k); return Math.max(0, (1 - ratio * x.w / x.h) * 100).toFixed(2); };
  const host = p.live.replace(/^https?:\/\/(www\.)?|\/$/g, '');
  const bar = (path = '') => `<div class="bwbar"><i></i><i></i><i></i><span>${esc(host)}${path ? '/' + esc(path) : ''}</span></div>`;
  const browser = (k, cls = '', extra = '') => { const x = pg(k);
    return `<div class="bw ${cls}" style="--s:${travel(k)};--d:${Math.round(x.h / 260)}s" ${extra}>${bar(x.path)}<div class="vp"><img src="${base}full/${k}.webp" alt="${esc(x.title)} page, full length" loading="lazy" width="${x.w}" height="${x.h}"></div></div>`; };
  const phone = (k, cls = '') => { const x = pg(k);
    return `<div class="ph ${cls}" style="--s:${Math.max(0, (1 - 2.05 * x.w / x.h) * 100).toFixed(2)};--d:${Math.round(x.h / 300)}s"><div class="vp"><img src="${base}full/${k}.webp" alt="${esc(x.title)} on a phone" loading="lazy" width="${x.w}" height="${x.h}"></div></div>`; };
  const tourK = S.tour.page, tx = pg(tourK);

  return `
  <section class="gx-hero"><div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="case-studies.html">Case studies</a><span>/</span><a href="work.html#w-${svc.id}">${esc(svc.title)}</a></nav>
    <p class="kick rv">${esc(S.kicker)}</p>
    <h1 class="rv">${esc(S.headline)}</h1>
    <p class="gx-lead rv">${esc(S.lead)}</p>
    <div class="row rv"><a class="btn" href="${esc(p.live)}" target="_blank" rel="noopener">Visit ${esc(host)} ↗</a><a class="btn line" href="#gx-tour">Take the tour ↓</a></div>
  </div>
  <div class="gx-stage rv">
    ${browser(S.hero.desktop, 'auto big')}
    ${phone(S.hero.phone, 'auto float')}
  </div></section>

  <section class="gx-nums"><div class="wrap">${S.numbers.map(([n, t]) => `<div class="rv"><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</div></section>

  <section class="gx-tour" id="gx-tour" style="--n:${S.tour.stops.length}">
    <div class="gx-sticky"><div class="wrap gx-tgrid">
      <div class="gx-ttext">
        <p class="kick">The home page, top to bottom</p>
        <h2>${esc(S.tour.title)}</h2>
        <ol class="gx-stops">${S.tour.stops.map(([y, t, d], i) => `<li data-i="${i}"><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
        <div class="gx-prog"><i></i></div>
      </div>
      <div class="bw tour" data-h="${tx.h}" data-w="${tx.w}" data-stops="${S.tour.stops.map(([y]) => y).join(',')}" data-full="${S.tour.full}">${bar()}<div class="vp"><img src="${base}full/${tourK}.webp" alt="${esc(tx.title)} page" width="${tx.w}" height="${tx.h}"></div></div>
    </div></div>
  </section>

  <section class="sec gx-wf"><div class="wrap">
    <header class="rv"><p class="kick">Wireframe to final</p><h2>${esc(S.wire.title)}</h2><p>${esc(S.wire.text)}</p></header>
    <div class="gx-tabs rv" role="tablist">${S.wire.items.map(([k, t], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-k="${k}">${esc(t)}</button>`).join('')}</div>
    <div class="gx-cmp rv" style="--x:50%">
      ${bar()}
      <div class="gx-cvp"><img class="fin" src="${base}wf/${S.wire.items[0][0]}-rl.webp" alt="Final design"><img class="wire" src="${base}wf/${S.wire.items[0][0]}-wf.webp" alt="Wireframe"></div>
      <span class="gx-lbl l">Wireframe</span><span class="gx-lbl r">Final</span>
      <input type="range" min="0" max="100" value="50" aria-label="Drag to compare wireframe and final design">
      <span class="gx-knob" aria-hidden="true"></span>
    </div>
  </div></section>

  <section class="sec gx-progs"><div class="wrap">
    <header class="rv"><p class="kick">One template, every programme</p><h2>${esc(S.programmes.title)}</h2><p>${esc(S.programmes.text)}</p></header>
  </div>
    <div class="gx-rail" tabindex="0" aria-label="Programme pages, scroll sideways">${S.programmes.pages.map((k) => `<figure class="gx-card">${browser(k, 'hover', `data-k="${k}"`)}<figcaption><b>${esc(pg(k).title)}</b><span>${esc(pg(k).note || '')}</span></figcaption></figure>`).join('')}</div>
    <p class="wrap gx-hint">${matchMedia("(hover: hover)").matches ? "Hover a page to scroll it · click" : "Tap a page"} to open it full length</p>
  </section>

  <section class="sec gx-phones dark"><div class="wrap gx-pgrid">
    <header class="rv"><p class="kick">On a phone</p><h2>${esc(S.mobile.title)}</h2><p>${esc(S.mobile.text)}</p></header>
    <div class="gx-pset">${S.mobile.pages.map((k, i) => phone(k, 'auto' + (i ? ' lag' : ''))).join('')}</div>
  </div></section>

  <section class="sec gx-more"><div class="wrap">
    <header class="rv"><p class="kick">And the rest of the site</p><h2>${esc(S.more.title)}</h2></header>
    <div class="gx-grid">${S.more.pages.map((k) => `<figure class="gx-card rv">${browser(k, 'hover', `data-k="${k}"`)}<figcaption><b>${esc(pg(k).title)}</b><span>${esc(pg(k).note || '')}</span></figcaption></figure>`).join('')}</div>
  </div></section>

  <section class="sec gx-sys"><div class="wrap">
    <header class="rv"><p class="kick">Design system</p><h2>${esc(S.system.title)}</h2><p>${esc(S.system.text)}</p></header>
    <div class="gx-pal rv">${S.system.palette.map(([n, h, r]) => `<div style="--c:${esc(h)};flex:${r}"><b>${esc(n)}</b><span>${esc(h)}</span></div>`).join('')}</div>
    <div class="gx-type rv">${S.system.type.map(([role, name, css, sample]) => `<div><span class="kick">${esc(role)} · ${esc(name)}</span><p style="font-family:${esc(css)}">${esc(sample)}</p><span class="gx-abc" style="font-family:${esc(css)}">Aa Bb Cc 0123456789</span></div>`).join('')}</div>
  </div></section>

  <section class="sec gx-end"><div class="wrap">
    <h2 class="rv">See it live.</h2>
    <p class="rv">${esc(S.end)}</p>
    ${contactRow('rv')}
    <div class="row rv"><a class="btn" href="${esc(p.live)}" target="_blank" rel="noopener">Visit ${esc(host)} ↗</a><a class="btn line" href="contact.html?service=${svc.id}">Start a website with me</a><a class="btn line" href="case-studies.html">All case studies</a></div>
  </div></section>
  <div class="gx-view" hidden><button class="gx-x" type="button" aria-label="Close">×</button><div class="gx-vbox"><div class="bwbar"><i></i><i></i><i></i><span></span></div><div class="gx-vscroll"><img alt=""></div></div></div>`;
}

export function mountShowcase(root, p) {
  const S = p.showcase, base = `work/${p.folder}/`, host = p.live.replace(/^https?:\/\/(www\.)?|\/$/g, '');
  const $ = (s) => root.querySelector(s);

  // scroll-driven tour: the page in the window follows the reader's scroll, holding at each section
  const tour = $('.gx-tour'), tw = $('.bw.tour'), timg = tw.querySelector('img'), items = [...root.querySelectorAll('.gx-stops li')], bar = $('.gx-prog i');
  const full = +tw.dataset.full, stops = tw.dataset.stops.split(',').map(Number);
  const sm = (t) => t * t * (3 - 2 * t);
  let last = -1;
  const onScroll = () => {
    const r = tour.getBoundingClientRect(), span = r.height - innerHeight;
    const pr = Math.min(1, Math.max(0, -r.top / span));
    const vpH = tw.querySelector('.vp').clientHeight, imH = timg.clientHeight; if (!imH) return;
    const maxY = imH - vpH, u = pr * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(u)), f = u - k;
    const e = sm(Math.min(1, Math.max(0, (f - 0.35) / 0.5)));
    const ya = Math.min(maxY, stops[k] / full * imH), yb = Math.min(maxY, stops[k + 1] / full * imH);
    timg.style.transform = `translate3d(0,${-(ya + (yb - ya) * e)}px,0)`;
    bar.style.transform = `scaleY(${pr})`;
    const on = Math.round(u);
    if (on !== last) { last = on; items.forEach((li, i) => li.classList.toggle('on', i === on)); const li = items[on]; li?.parentElement.scrollTo({ top: li.offsetTop - li.parentElement.clientHeight / 2 + li.clientHeight / 2, behavior: 'smooth' }); }
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); timg.addEventListener('load', onScroll); onScroll();
  items.forEach((li, i) => li.addEventListener('click', () => { const r = tour.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * (i / (items.length - 1)) + 2, behavior: 'smooth' }); }));

  // wireframe / final slider
  const cmp = $('.gx-cmp'), range = cmp.querySelector('input');
  range.addEventListener('input', () => cmp.style.setProperty('--x', range.value + '%'));
  root.querySelectorAll('.gx-tabs button').forEach((b) => b.addEventListener('click', () => {
    root.querySelectorAll('.gx-tabs button').forEach((x) => x.setAttribute('aria-selected', x === b));
    cmp.querySelector('.fin').src = `${base}wf/${b.dataset.k}-rl.webp`; cmp.querySelector('.wire').src = `${base}wf/${b.dataset.k}-wf.webp`;
    range.value = 50; cmp.style.setProperty('--x', '50%');
  }));
  // a gentle sweep the first time it comes into view, so people see it moves
  new IntersectionObserver((es, o) => es.forEach((x) => { if (!x.isIntersecting) return; o.disconnect(); const t0 = performance.now();
    const go = (t) => { const k = Math.min(1, (t - t0) / 1800), v = 50 + Math.sin(k * Math.PI * 2) * 28 * (1 - k); range.value = v; cmp.style.setProperty('--x', v + '%'); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }), { threshold: 0.6 }).observe(cmp);

  // full-length page viewer
  const view = $('.gx-view'), vimg = view.querySelector('img'), vsc = view.querySelector('.gx-vscroll');
  const open = (k) => { const x = S.pages[k]; vimg.src = `${base}full/${k}.webp`; vimg.alt = `${x.title} page, full length`; view.querySelector('.bwbar span').textContent = host + (x.path ? '/' + x.path : ''); vsc.scrollTop = 0; view.hidden = false; document.body.style.overflow = 'hidden'; view.querySelector('.gx-x').focus(); };
  const close = () => { view.hidden = true; document.body.style.overflow = ''; };
  root.querySelectorAll('.bw.hover').forEach((b) => { b.tabIndex = 0; b.setAttribute('role', 'button'); b.setAttribute('aria-label', `Open the ${S.pages[b.dataset.k].title} page full length`);
    b.addEventListener('click', () => open(b.dataset.k)); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(b.dataset.k); } }); });
  view.querySelector('.gx-x').onclick = close; view.addEventListener('click', (e) => { if (e.target === view) close(); });
  addEventListener('keydown', (e) => { if (!view.hidden && e.key === 'Escape') close(); });
}

import { SITE, SERVICES, WORK, PROJECTS, PROCESS, STORY } from './data.js';
import { contactRow } from './contact.js';
import { fitThumbs } from './fit.js';
import { Sound, Voice } from './audio.js';
import { initGL } from './scene.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = Math.min(innerWidth, innerHeight) < 700;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const sound = new Sound(), voice = new Voice(sound);
sound.muted = store.get('hh-muted', false);

/* ── nodes ─────────────────────────────────────────────────────── */
const NODES = [
  { id: 'me', title: SITE.name, shape: 'core', pos: [0, 0, 0], big: true },
  ...SERVICES.map((s, i) => ({ id: s.id, title: s.title, shape: s.shape, svc: s,
    pos: [[-7, 3.6, -2], [6.4, 2.2, 1.5], [-5.2, -3.4, 2.6], [4.2, -4.6, -1.8], [8.6, -0.6, -6]][i] })),
  { id: 'work', title: 'Work', shape: 'frames', pos: [2.2, 6.4, -4] },
  { id: 'process', title: 'Process', shape: 'dodeca', pos: [-9.5, -0.8, -5.5] },
  { id: 'contact', title: 'Start a project', shape: 'tetra', pos: [-0.8, -7, -3.5] },
];
const TALL = { work: [2.6, 10, -2], social: [-3, 7.6, -1], video: [3, 5.2, 1], process: [-3.4, 2.8, -2], me: [0, 0, 0],
  logos: [3.4, -4, -2], corporate: [-3, -6.2, 1], web: [3, -8.4, -1], contact: [-2.6, -10.6, -2] };
const tall = () => innerWidth / innerHeight < 0.8;
if (tall()) for (const n of NODES) if (TALL[n.id]) n.pos = TALL[n.id];
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
const ORDER = ['me', ...SERVICES.map((s) => s.id), 'work', 'process', 'contact'];

/* ── panel content ─────────────────────────────────────────────── */
const thumb = (w) => `background-image:url('${esc(w.cover)}')`;
const miniList = (list) => `<ul class="mini">${list.map((w) => `<li><a href="${esc(w.link || 'work.html')}"><span class="th" style="${thumb(w)}"></span><span><b>${esc(w.title)}</b><span>${esc(w.cat)}${w.client ? ' · ' + esc(w.client) : ''}</span></span></a></li>`).join('')}</ul>`;
const sampleNote = (list) => (list.some((w) => w.sample) ? '<p class="note">Sample slots until the real case studies are added.</p>' : '');

// work first: big covers (and, for video, the film posters) at the top of a panel
const vexP = PROJECTS.find((p) => p.story === 'vex' && p.vex?.films);
const films = () => (vexP ? vexP.vex.films.items.slice(0, 4).map(([id, t]) => ({ title: t, cat: 'Film · VEX IQ', cover: `work/${vexP.folder}/${id}-p.jpg`, link: 'work.html#w-video', film: true })) : []);
const gallery = (list, max = 6) => list.length ? `<div class="pgal${list.every((w) => w.film) ? ' films' : ''}">${list.slice(0, max).map((w, i) => `<a class="pg${i === 0 && !w.film ? ' big' : ''}${w.film ? ' film' : ''}" href="${esc(w.link || 'work.html')}"><img src="${esc(w.coverL && i === 0 ? w.coverL : w.cover)}" alt="" loading="lazy">${w.film ? '<i class="pplay" aria-hidden="true"></i>' : ''}<span><b>${esc(w.title)}</b><small>${esc(w.client || w.cat)}</small></span></a>`).join('')}</div>` : '';

function panelHTML(id, brief) {
  const n = byId[id];
  const pre = brief ? `<p class="kick">Your brief</p><p>“${esc(brief)}”</p>` : '';
  const send = brief ? `<a class="btn" href="contact.html?service=${esc(id)}&brief=${encodeURIComponent(brief)}">Send this brief</a>` : `<a class="btn" href="contact.html${n.svc ? '?service=' + esc(id) : ''}">Start a project</a>`;
  if (n.svc) {
    const s = n.svc, rel = WORK.filter((w) => w.service === s.id), show = s.id === 'video' ? films() : rel;
    return `${pre}<p class="kick">${brief ? 'Sounds like' : 'Service'}</p><h2>${esc(s.title)}</h2>${show.length ? gallery(show) : ''}<h3>The problem</h3><p>${esc(s.problem)}</p><h3>The solution</h3><p>${esc(s.body)}</p>
      <h3>What you get</h3><ul class="chips">${s.deliver.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
      <h3>Good for</h3><p>${esc(s.for)}</p>
      ${rel.length > 6 ? `<h3>More work</h3>${miniList(rel.slice(6))}` : ''}${sampleNote(rel)}
      <div class="acts">${send}<a class="btn sec" href="services.html#${esc(s.id)}">Service details</a></div>`;
  }
  if (id === 'me') return `${pre}<p class="kick">${brief ? 'I can help with that' : 'About'}</p><h2>${esc(SITE.name)}</h2>${gallery(WORK, 4)}<p>I’m a graphic designer and video editor in Mumbai. I solve brand problems with design and video: social media and campaigns, video and motion, logos and branding, corporate branding, and websites and dashboards. Agencies bring me in as an extra pair of hands when the pitch is due, and corporate teams keep me close to make sure everything looks and sounds like their brand.</p>
      <ul class="chips"><li>Graphic designer</li><li>Video editor</li><li>Motion designer</li></ul>
      <div class="acts">${send}<a class="btn sec" href="about.html">More about me</a></div>`;
  if (id === 'work') return `${pre}<p class="kick">Work</p><h2>Selected work</h2>${gallery(WORK, 6)}${films().length ? gallery(films(), 4) : ''}<p>Event branding, corporate branding, campaigns and identities for Get Set Learn, BMC Software, Raymond Realty, Ramky Estates and more.</p>${WORK.length > 6 ? `<h3>More work</h3>${miniList(WORK.slice(6))}` : ''}${sampleNote(WORK)}
      <div class="acts"><a class="btn" href="work.html">See all work</a><a class="btn sec" href="case-studies.html">Case studies</a></div>`;
  if (id === 'process') return `${pre}<p class="kick">Process</p><h2>How I work</h2><p>From a fuzzy problem to a creative solution that ships.</p>
      <ol class="steps">${PROCESS.map((p) => `<li><span><b>${esc(p.title)}</b><span>${esc(p.body)}</span></span></li>`).join('')}</ol>
      <div class="acts">${send}</div>`;
  return `${pre}<p class="kick">Contact</p><h2>Let’s build something people remember.</h2><p>Tell me where your brand is and where you want it to be. I’ll reply with how I’d approach it.</p>
      ${contactRow('mini')}
      <div class="acts">${send}<a class="btn sec" href="services.html#agencies">How I work with teams</a></div>`;
}

/* ── explore tree + progress ───────────────────────────────────── */
const visited = new Set(store.get('hh-visited', []));
function buildTree() {
  const row = (id, sub) => `<li class="${sub ? 'sub' : ''}"><button type="button" data-node="${id}">${esc(byId[id].title)}</button></li>`;
  $('#tree').innerHTML = row('me') + `<li><button type="button" data-node="${SERVICES[0].id}">Services</button></li>`
    + SERVICES.map((s) => row(s.id, true)).join('') + row('work') + row('process') + row('contact');
}
function drawProgress() {
  $('#progress').innerHTML = ORDER.map((id) => `<i class="${visited.has(id) ? 'on' : ''}"></i>`).join('') + `<span>${visited.size} of ${ORDER.length} explored</span>`;
  document.querySelectorAll('.lbl[data-node]').forEach((l) => l.classList.toggle('seen', visited.has(l.dataset.node)));
}
buildTree(); drawProgress();

/* ── UI state ──────────────────────────────────────────────────── */
const body = document.body, panel = $('#panel'), explore = $('#explore');
let current = null, gl = null;

function openPanel(id, brief) {
  if (current !== id) sound.open([523.25, 587.33, 659.25, 783.99, 880][ORDER.indexOf(id) % 5]);
  current = id; visited.add(id); store.set('hh-visited', [...visited]); drawProgress();
  $('#panelBody').innerHTML = panelHTML(id, brief); fitThumbs($('#panelBody'));
  panel.hidden = false; panel.scrollTop = 0; body.classList.add('panel-on');
  document.querySelectorAll('[data-node]').forEach((b) => b.classList.toggle('on', b.dataset.node === id));
  history.replaceState(null, '', '#' + id);
  gl?.flyTo(id);
}
function closePanel(silent) {
  if (current && !silent) sound.close();
  current = null; panel.hidden = true; body.classList.remove('panel-on');
  document.querySelectorAll('[data-node].on').forEach((b) => b.classList.remove('on'));
  history.replaceState(null, '', location.pathname);
  if (!silent) gl?.home();
}
function toggleExplore(open = explore.hidden) { explore.hidden = !open; $('#exploreBtn').setAttribute('aria-expanded', open); if (open) sound.touch(660); }

$('#back').addEventListener('click', () => { stopTour(); closePanel(); });
$('#exploreBtn').addEventListener('click', () => toggleExplore());
$('#tree').addEventListener('click', (e) => { const b = e.target.closest('[data-node]'); if (!b) return; stopTour(); toggleExplore(false); openPanel(b.dataset.node); });
$('#tourLink').addEventListener('click', () => { toggleExplore(false); startTour(); });
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (body.classList.contains('story-on')) endStory(); else if (!explore.hidden) toggleExplore(false); else if (current) { stopTour(); closePanel(); }
});

/* sound toggle; the ambient bed starts on the first gesture */
const sndBtn = $('#soundBtn');
const drawSnd = () => { sndBtn.setAttribute('aria-pressed', String(!sound.muted)); sndBtn.setAttribute('aria-label', sound.muted ? 'Sound off' : 'Sound on'); };
sndBtn.addEventListener('click', () => {
  sound.setMuted(!sound.muted); voice.setMuted(sound.muted); store.set('hh-muted', sound.muted); drawSnd();
  // a clip just fades; only the browser's fallback voice has to be stopped
  if (sound.muted && 'speechSynthesis' in window && speechSynthesis.speaking) voice.stop();
});
drawSnd();
// start on the first real gesture; phones only count a tap's end (touchend / click), not pointerdown
const wake = () => { if (sound.muted) return; sound.start(); sound.unlock(); };
['pointerdown', 'touchend', 'click', 'keydown'].forEach((ev) => addEventListener(ev, wake, { passive: true }));
// phones suspend audio when the tab is hidden; wake it on return (the next tap also does)
document.addEventListener('visibilitychange', () => { if (!document.hidden) sound.unlock(); });

/* tour */
let tourT = 0, tourI = 0;
function startTour() {
  stopTour(); tourI = 0; $('#tourBtn').textContent = 'Stop the tour';
  const step = () => { if (tourI >= ORDER.length) { stopTour(); return; } openPanel(ORDER[tourI++]); tourT = setTimeout(step, 6500); };
  tourT = -1; step();
}
function stopTour() { if (!tourT) return; clearTimeout(tourT); tourT = 0; $('#tourBtn').textContent = 'Show me around'; }
$('#tourBtn').addEventListener('click', () => (tourT ? stopTour() : startTour()));

/* brief box */
$('#brief').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#briefIn').value.trim(); if (!q) { $('#briefIn').focus(); return; }
  const t = ' ' + q.toLowerCase() + ' ';
  let best = null, score = 0;
  for (const s of SERVICES) { const n = s.keys.filter((k) => t.includes(k)).length; if (n > score) { score = n; best = s.id; } }
  if (!best && /(work|portfolio|example|case)/.test(t)) best = 'work';
  if (!best && /(price|cost|quote|hire|budget|contact|call)/.test(t)) best = 'contact';
  stopTour(); sound.spark(); openPanel(best || 'me', q); $('#briefIn').value = ''; $('#briefIn').blur();
});

/* ── captions ──────────────────────────────────────────────────── */
const cap = $('#caption');
// one short phrase at a time, switched as the voice reaches its first word
function phrases(text, max) {
  if (text.length <= max) return [text];
  const cut = (list, re) => list.flatMap((p) => (p.length > max ? p.split(re).filter(Boolean) : [p]));
  let r = cut([text], /(?<=[.!?])\s+/); r = cut(r, /(?<=…)\s+/); r = cut(r, /(?<=[,;:—])\s+/);
  r = r.flatMap((p) => { if (p.length <= max) return [p]; const k = p.lastIndexOf(' ', Math.ceil(p.length / 2) + 4); return k > 0 ? [p.slice(0, k), p.slice(k + 1)] : [p]; });
  return r.reduce((acc, p) => { const last = acc[acc.length - 1]; if (last && last.length + 1 + p.length <= max) acc[acc.length - 1] = last + ' ' + p; else acc.push(p); return acc; }, []);
}
let capParts = [], capStarts = [], capOn = -1;
function setPhrase(i) {
  if (i === capOn || !capParts[i]) return; capOn = i;
  cap.textContent = capParts[i]; cap.classList.remove('out', 'next'); void cap.offsetWidth; cap.classList.add('next');
}
function showCaption(text) {
  capParts = phrases(text, innerWidth < 700 ? 34 : 42); capStarts = []; let w = 0;
  for (const p of capParts) { capStarts.push(w); w += p.split(/\s+/).filter(Boolean).length; }
  capOn = -1; setPhrase(0);
}
voice.onWord = (i) => { let k = 0; while (k + 1 < capStarts.length && i >= capStarts[k + 1]) k++; setPhrase(k); gl?.pulse(0.28); };
voice.onLevel = (x) => gl?.setLevel(x);

/* ── the story ─────────────────────────────────────────────────── */
let storyRun = 0;
function hideIntro() { $('#intro').classList.add('gone'); body.classList.remove('intro-on'); seen.set(); }

async function playStory() {
  const run = ++storyRun;
  hideIntro(); closePanel(true); toggleExplore(false);
  body.classList.add('story-on'); $('#story').hidden = false; cap.innerHTML = '';
  sound.start(); voice.prefetch(STORY.map((s) => s.voice));
  gl?.reset();
  await wait(900);
  for (const line of STORY) {
    if (run !== storyRun) return;
    showCaption(line.text);
    gl?.beat(line.beat);
    await voice.say(line.text, line.voice);
    if (run !== storyRun) return;
    await wait(line.beat === 'reveal' ? 900 : 450);
    cap.classList.add('out');
    await wait(350);
  }
  if (run === storyRun) endStory(true);
}
function endStory(natural) {
  storyRun++; voice.stop();
  $('#story').hidden = true; body.classList.remove('story-on');
  gl?.setFinal(!natural);
  sound.settle();
  if (natural && innerWidth > 760) setTimeout(() => $('#briefIn').focus({ preventScroll: true }), 600);
}
$('#enter').addEventListener('click', () => { sound.setMuted(false); voice.firstUrl = STORY[0].voice; voice.prime(); voice.setMuted(false); store.set('hh-muted', false); drawSnd(); playStory(); });
$('#skip').addEventListener('click', () => { if (!sound.muted) sound.start(); hideIntro(); gl?.setFinal(true); sound.settle(); });
$('#stopStory').addEventListener('click', () => endStory(false));
$('#introBtn').addEventListener('click', () => { closePanel(true); toggleExplore(false); stopTour(); $('#intro').classList.remove('gone'); body.classList.add('intro-on'); gl?.reset(); gl?.beat('gate'); });

/* ── 3D ────────────────────────────────────────────────────────── */
function initGLScene() {
  return initGL({ NODES, byId, sound, tall, still, small, body,
    isStory: () => body.classList.contains('story-on'), getCurrent: () => current,
    onPick: (id) => { stopTour(); openPanel(id); }, onEmpty: () => closePanel(), onDown: () => stopTour() });
}

gl = initGLScene();
if (!gl) {
  $('#exNote').textContent = 'This browser can’t draw the 3D studio, so here it is as a list.';
  hideIntro(); explore.hidden = false; $('#dock').style.display = 'none';
}

/* start: deep link, back from another page this visit, or the intro gate */
// the intro is remembered only for this visit (tab), so opening the link again shows it again
const seen = { get: () => { try { return sessionStorage.getItem('hh-intro') === '1'; } catch { return false; } }, set: () => { try { sessionStorage.setItem('hh-intro', '1'); } catch {} } };
try { localStorage.removeItem('hh-intro'); } catch {}
const start = location.hash.slice(1);
if (start && byId[start]) { hideIntro(); gl?.setFinal(true); setTimeout(() => openPanel(start), 200); }
else if (seen.get() || !gl) { hideIntro(); gl?.setFinal(true); }
else { body.classList.add('intro-on'); gl.reset(); gl.beat('gate'); }

/* ?soundcheck: a small panel that shows what this device allows, for tracking down silent phones */
if (new URLSearchParams(location.search).has('soundcheck')) {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:auto 12px 12px 12px;z-index:99;background:#111;color:#eee;border:1px solid #444;border-radius:12px;padding:14px;font:13px/1.5 system-ui;max-height:70vh;overflow:auto';
  box.innerHTML = '<b>Sound check</b><div id="scLog" style="margin:8px 0;white-space:pre-wrap"></div><button id="scA" style="margin-right:8px;padding:10px 14px">1. Test tone (Web Audio)</button><button id="scB" style="padding:10px 14px">2. Voice clip (media player)</button>';
  document.body.appendChild(box);
  const log = (t) => { box.querySelector('#scLog').textContent += t + '\n'; };
  log('Browser: ' + navigator.userAgent.replace(/^Mozilla\/5\.0 /, ''));
  log('Sound button: ' + (sound.muted ? 'OFF (muted)' : 'on'));
  box.querySelector('#scA').onclick = async () => {
    try {
      const C = window.AudioContext || window.webkitAudioContext, c = new C(); await c.resume();
      const o = c.createOscillator(), g = c.createGain(); g.gain.value = 0.2; o.frequency.value = 660; o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 0.8);
      log('Web Audio: ' + c.state + ', ' + c.sampleRate + ' Hz. Did you hear a beep?');
    } catch (e) { log('Web Audio failed: ' + e.message); }
  };
  box.querySelector('#scB').onclick = () => {
    const a = new Audio(STORY[0].voice);
    a.play().then(() => log('Media player: playing "Hi, I’m Haris". Did you hear it?')).catch((e) => log('Media player blocked: ' + e.name + ' ' + e.message));
  };
}

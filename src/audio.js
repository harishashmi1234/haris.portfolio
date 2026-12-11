// Generative sound for the studio: an ambient pad, chimes, whooshes and a voice player
// whose loudness drives the visuals. Everything is synthesised live with Web Audio, so it is free and tiny.

const SCALE = [440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66]; // A minor pentatonic, bright register

export class Sound {
  ctx = null; master = null; verb = null; bed = null; noise = null; vbus = null;
  muted = false; level = 0.8; plucks = 0; settled = false; ducked = false; dropT = 0;

  get available() { return 'AudioContext' in window || 'webkitAudioContext' in window; }
  get running() { return !!this.ctx && this.ctx.state === 'running' && !this.muted; }

  start() {
    if (this.ctx || !this.available) { this.ctx?.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext, t = (this.ctx = new C()), now = t.currentTime;
    this.master = t.createGain();
    this.master.gain.setValueAtTime(0, now);
    this.master.gain.linearRampToValueAtTime(this.muted ? 0 : this.level, now + 4);
    const comp = t.createDynamicsCompressor();
    this.master.connect(comp).connect(t.destination);
    // the voice has its own bus, so the sound button fades it without stopping the story
    this.vbus = t.createGain(); this.vbus.gain.value = this.muted ? 0 : 1; this.vbus.connect(t.destination);

    // white noise for whooshes and risers
    this.noise = t.createBuffer(1, t.sampleRate * 2, t.sampleRate);
    const nd = this.noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

    // a long, dark reverb tail made from decaying noise
    const ir = t.createBuffer(2, t.sampleRate * 4, t.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
    this.verb = t.createConvolver(); this.verb.buffer = ir;
    const wet = t.createGain(); wet.gain.value = 0.55; this.verb.connect(wet).connect(this.master);

    // the bed: low drones through a slowly breathing low-pass filter
    this.bed = t.createGain(); this.bed.gain.value = 0.32;
    const lp = t.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 0.7;
    const lfo = t.createOscillator(), lfoAmt = t.createGain(); lfo.frequency.value = 0.045; lfoAmt.gain.value = 260;
    lfo.connect(lfoAmt).connect(lp.frequency); lfo.start();
    lp.connect(this.bed).connect(this.master); this.bed.connect(this.verb);
    [[55, 'sine', 0.5], [82.41, 'triangle', 0.16], [110.3, 'sine', 0.22], [164.2, 'sine', 0.06]].forEach(([f, type, g], i) => {
      const o = t.createOscillator(), a = t.createGain(); o.type = type; o.frequency.value = f; o.detune.value = (i % 2 ? 1 : -1) * 6; a.gain.value = g; o.connect(a).connect(lp); o.start();
    });
    // a shimmering chord above it, each voice swelling at its own slow rate
    const hp = t.createBiquadFilter(); hp.type = 'lowpass'; hp.frequency.value = 1500; hp.Q.value = 0.3; hp.connect(this.bed);
    [[220, 0.05, 0.023], [329.63, 0.04, 0.031], [440, 0.032, 0.017], [523.25, 0.016, 0.041], [659.25, 0.018, 0.027]].forEach(([f, g, rate], i) => {
      const v = t.createGain(); v.gain.value = g * 0.6;
      const m = t.createOscillator(), mg = t.createGain(); m.frequency.value = rate; mg.gain.value = g * 0.5; m.connect(mg).connect(v.gain); m.start(now + i * 3.7);
      [-4, 4].forEach((cents) => { const o = t.createOscillator(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = cents; o.connect(v); o.start(); });
      v.connect(hp);
    });
    if (this.settled) this.bed.gain.value = 0.2;
    this.drops();
  }

  // a single soft note now and then, deep in the reverb
  drops() {
    clearTimeout(this.dropT);
    this.dropT = setTimeout(() => {
      if (this.running && !this.ducked) {
        const t = this.ctx, n = t.currentTime, o = t.createOscillator(), g = t.createGain();
        o.type = 'triangle'; o.frequency.value = SCALE[Math.floor(Math.random() * 5)] / 2;
        g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(0.022, n + 0.35); g.gain.exponentialRampToValueAtTime(1e-4, n + 5);
        o.connect(g).connect(this.verb); o.start(n); o.stop(n + 5.1);
      }
      this.drops();
    }, 9000 + Math.random() * 9000);
  }

  tone(f, peak, att, dec, type = 'sine', send = 0.5, delay = 0) {
    if (!this.running) return;
    const t = this.ctx, s = t.currentTime + delay, o = t.createOscillator(), env = t.createGain(), dry = t.createGain(), wet = t.createGain();
    o.type = type; o.frequency.value = f;
    env.gain.setValueAtTime(0, s); env.gain.linearRampToValueAtTime(peak, s + att); env.gain.exponentialRampToValueAtTime(1e-4, s + att + dec);
    dry.gain.value = 1 - send * 0.5; wet.gain.value = send;
    o.connect(env); env.connect(dry).connect(this.master); env.connect(wet).connect(this.verb);
    o.start(s); o.stop(s + att + dec + 0.05);
  }

  // a star lighting up: the next note up the scale
  ignite(k = 1) {
    if (!this.running) return;
    const f = SCALE[this.plucks++ % SCALE.length] * (this.plucks > SCALE.length ? 0.5 : 1);
    this.tone(f, 0.06 * k, 0.01, 2.2, 'sine', 0.6);
    this.tone(f * 2, 0.012 * k, 0.005, 1.2, 'sine', 0.7);
  }
  // two high glints
  spark() { [1318.5, 1760].forEach((f, i) => this.tone(f, 0.05, 0.01, 3, 'sine', 0.7, i * 0.26)); }
  // bell-like open, used when a panel opens
  open(f = 523.25) { const k = this.ducked ? 0.6 : 1; this.tone(f, 0.042 * k, 0.006, 3.2, 'sine', 0.5); this.tone(f * 2, 0.011 * k, 0.004, 1.5, 'sine', 0.6); this.tone(f * 2.76, 0.004 * k, 0.002, 0.6, 'sine', 0.8); this.tone(f * 1.5, 0.018 * k, 0.3, 3.6, 'triangle', 0.7, 0.14); }
  close() { this.tone(220, 0.016, 0.15, 2.4, 'triangle', 0.65); this.tone(164.81, 0.02, 0.25, 3.2, 'triangle', 0.65, 0.2); }
  touch(f = 880) { const n = performance.now(); if (n - (this._lt || 0) < 90) return; this._lt = n; this.tone(f * 2, 0.007, 0.004, 0.9, 'sine', 0.75); }

  // filtered noise sweeping up then down: camera moves
  whoosh(d = 5) {
    if (!this.running) return;
    const t = this.ctx, n = t.currentTime, src = t.createBufferSource(), bp = t.createBiquadFilter(), g = t.createGain();
    src.buffer = this.noise; src.loop = true;
    bp.type = 'bandpass'; bp.Q.value = 1.4; bp.frequency.setValueAtTime(220, n); bp.frequency.exponentialRampToValueAtTime(1800, n + d * 0.6); bp.frequency.exponentialRampToValueAtTime(320, n + d);
    g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(0.09, n + d * 0.5); g.gain.linearRampToValueAtTime(0, n + d);
    src.connect(bp).connect(g).connect(this.master); src.start(n); src.stop(n + d + 0.1);
  }

  // a riser that resolves into a chord: the head forming, the studio revealing
  gather(d = 4) {
    if (!this.running) return;
    const t = this.ctx, n = t.currentTime, end = n + d, src = t.createBufferSource(), bp = t.createBiquadFilter(), g = t.createGain();
    src.buffer = this.noise; src.loop = true;
    bp.type = 'bandpass'; bp.Q.value = 2.2; bp.frequency.setValueAtTime(140, n); bp.frequency.exponentialRampToValueAtTime(2400, end);
    g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(0.06 * this.level, end - 0.3); g.gain.linearRampToValueAtTime(0, end + 0.05);
    src.connect(bp).connect(g); g.connect(this.master); g.connect(this.verb); src.start(n); src.stop(end + 0.1);
    [110, 164.81, 220, 329.63].forEach((f, i) => this.tone(f, 0.03, 0.08, 4.5, i ? 'sine' : 'triangle', 0.7, d - 0.05 + i * 0.05));
  }

  duck(on) { this.ducked = on; this.ramp(this.bed?.gain, on ? 0.14 : this.settled ? 0.2 : 0.32, 0.6); }
  settle() { this.settled = true; this.ramp(this.bed?.gain, 0.2, 4); }
  // Phones: wake the context on a real tap, and keep a silent <audio> playing so an iPhone on
  // silent mode treats the site as media playback instead of muting Web Audio.
  unlock() {
    if (!this.ctx || this.muted) return;
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    if (!this.keep) {
      const n = 4000, b = new Uint8Array(44 + n), d = new DataView(b.buffer), s = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0));
      s(0, 'RIFF'); d.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
      d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); s(36, 'data'); d.setUint32(40, n, true); b.fill(128, 44);
      this.keep = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); this.keep.loop = true; this.keep.setAttribute('playsinline', '');
    }
    if (this.keep.paused) this.keep.play().catch(() => {});
  }

  setMuted(m) {
    this.muted = m;
    if (!m) { this.start(); this.unlock(); } // creates the context on first use, resumes it if the browser suspended it
    else this.keep?.pause();
    this.ramp(this.master?.gain, m ? 0 : this.level, 0.5); this.ramp(this.vbus?.gain, m ? 0 : 1, 0.25);
  }
  ramp(p, v, d) { if (!p || !this.ctx) return; const n = this.ctx.currentTime; p.cancelScheduledValues(n); p.setValueAtTime(p.value, n); p.linearRampToValueAtTime(v, n + d); }
}

// Plays one voice clip through an analyser. Calls onLevel(0..1) every frame and onWord(i) as words are reached.
// If the clip can't load, it falls back to the browser's built-in voice so the story still speaks.
export class Voice {
  constructor(sound) { this.sound = sound; this.cache = new Map(); this.onLevel = null; this.onWord = null; this.stopFn = null; }

  load(url) {
    if (!this.cache.has(url)) this.cache.set(url, fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => this.sound.ctx.decodeAudioData(b)));
    return this.cache.get(url);
  }
  prefetch(urls) { if (this.sound.ctx) urls.forEach((u) => this.load(u).catch(() => {})); }

  stop() { this.stopFn?.(); this.stopFn = null; this.onLevel?.(0); }

  // One shared <audio> element speaks every line. It is unlocked by the tap on "Step in", and plays
  // through the phone's normal media output, which some Android phones keep even when Web Audio is silent.
  // Web Audio only listens: the same clip runs silently into an analyser to drive the visuals.
  prime() {
    if (!this.el) { this.el = new Audio(); this.el.preload = 'auto'; this.el.setAttribute('playsinline', ''); }
    const el = this.el; if (el.dataset.primed) return; el.dataset.primed = '1';
    el.muted = true; el.src = this.firstUrl || ''; if (el.src) el.play().then(() => { el.pause(); el.muted = this.sound.muted; }).catch(() => { el.muted = this.sound.muted; });
  }
  setMuted(m) { if (this.el) this.el.muted = m; }

  // resolves when the line has finished
  async say(text, url) {
    this.stop();
    const words = text.split(/\s+/);
    const snd = this.sound;
    if (url) {
      this.prime();
      const el = this.el;
      el.muted = snd.muted; el.src = url; el.currentTime = 0;
      const ok = await el.play().then(() => true).catch(() => false);
      if (ok) {
        // optional silent analysis for the visuals
        let an = null, src = null, data = null;
        if (snd.ctx && snd.ctx.state === 'running') {
          try {
            const buf = await Promise.race([this.load(url), new Promise((_, no) => setTimeout(no, 400))]);
            const t = snd.ctx, z = t.createGain(); z.gain.value = 0; an = t.createAnalyser(); an.fftSize = 512; data = new Uint8Array(an.fftSize);
            src = t.createBufferSource(); src.buffer = buf; src.connect(an); an.connect(z); z.connect(t.destination);
            src.start(0, Math.min(el.currentTime, buf.duration - 0.01));
          } catch { an = null; }
        }
        snd.duck(true);
        return await new Promise((done) => {
          let wi = 0, raf = 0, ended = false, starts = null;
          const timing = () => { const dur = isFinite(el.duration) && el.duration > 0 ? el.duration : words.length * 0.33;
            const weights = words.map((w) => 1.2 + w.replace(/[^\w’']/g, '').length), total = weights.reduce((x, y) => x + y, 0);
            let acc = 0; starts = weights.map((w) => { const s = (acc / total) * (dur - 0.35); acc += w; return s; }); };
          const tick = () => {
            if (!starts) timing();
            let lv;
            if (an) { an.getByteTimeDomainData(data); let sum = 0; for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; sum += v * v; } lv = Math.sqrt(sum / data.length) * 5; }
            else lv = el.paused ? 0 : 0.3 + Math.random() * 0.35;
            this.onLevel?.(Math.min(1, lv));
            while (wi < starts.length && el.currentTime >= starts[wi]) this.onWord?.(wi++);
            if (!ended) raf = requestAnimationFrame(tick);
          };
          const finish = () => { if (ended) return; ended = true; cancelAnimationFrame(raf); el.onended = el.onerror = null; try { src?.stop(); } catch {}
            this.onLevel?.(0); snd.duck(false); this.stopFn = null; while (wi < words.length) this.onWord?.(wi++); done(); };
          el.onended = el.onerror = finish;
          this.stopFn = () => { el.pause(); finish(); };
          tick();
        });
      }
    }
    return this.speak(text, words);
  }

  // browser voice, or silent timed captions when sound is off
  speak(text, words) {
    return new Promise((done) => {
      let wi = 0, sim = 0, ended = false;
      const finish = () => { if (ended) return; ended = true; clearInterval(sim); this.onLevel?.(0); while (wi < words.length) this.onWord?.(wi++); this.stopFn = null; done(); };
      const simulate = (ms) => { sim = setInterval(() => { this.onLevel?.(0.25 + Math.random() * 0.45); if (wi < words.length) this.onWord?.(wi++); else finish(); }, ms); };
      this.stopFn = () => { try { speechSynthesis.cancel(); } catch {} finish(); };
      const synth = 'speechSynthesis' in window ? speechSynthesis : null;
      if (!synth || this.sound.muted) { simulate(330); return; }
      const u = new SpeechSynthesisUtterance(text); u.rate = 0.95; u.pitch = 0.9;
      const v = synth.getVoices().find((x) => /en[-_]GB/i.test(x.lang) && /male|george|ryan|daniel/i.test(x.name)) || synth.getVoices().find((x) => /^en/i.test(x.lang));
      if (v) u.voice = v;
      let bounded = false;
      u.onboundary = (e) => { if (e.name && e.name !== 'word') return; bounded = true; this.onLevel?.(0.35 + Math.random() * 0.4); if (wi < words.length) this.onWord?.(wi++); };
      u.onstart = () => setTimeout(() => { if (!bounded && !ended) simulate(300); }, 400);
      u.onend = u.onerror = finish;
      synth.speak(u);
    });
  }
}

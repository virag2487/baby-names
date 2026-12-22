// =========================================================
// Animal sounds and the background tune, made in code (no recordings, nothing to download).
// Each recipe is built from two parts: voice() for calls and hiss() for
// clicks, crunches and splashes. Times are in seconds, pitches in Hz.
// =========================================================
const zooSound = (() => {
  let ctx = null, last = null, noise = null;

  function kit(c, out, wait) {
    if (!noise || noise.sampleRate !== c.sampleRate) {
      noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const t0 = c.currentTime + 0.02 + wait;
    const glide = (param, at, dur, pts) => pts.forEach((v, i) => {
      const t = t0 + at + (pts.length > 1 ? (dur * i) / (pts.length - 1) : 0);
      i ? param.exponentialRampToValueAtTime(v, t) : param.setValueAtTime(v, t);
    });
    const shape = (at, dur, g, attack) => {
      const e = c.createGain(), a = Math.min(attack, dur / 2);
      e.gain.setValueAtTime(0, t0 + at);
      e.gain.linearRampToValueAtTime(g, t0 + at + a);
      e.gain.setValueAtTime(g, t0 + at + Math.max(a, dur * 0.55));
      e.gain.linearRampToValueAtTime(0, t0 + at + dur);
      e.connect(out);
      return e;
    };
    const wobble = (param, at, dur, rate, depth) => {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = rate; g.gain.value = depth;
      o.connect(g); g.connect(param);
      o.start(t0 + at); o.stop(t0 + at + dur);
    };
    // form: the mouth shape, a list of [pitch(es), narrowness, loudness]
    const voice = (at, dur, pts, { type = "sawtooth", g = 0.5, vib, trem, form, attack = 0.03 } = {}) => {
      const o = c.createOscillator(), env = shape(at, dur, g, attack);
      let into = env;
      o.type = type;
      glide(o.frequency, at, dur, pts);
      if (vib) wobble(o.frequency, at, dur, vib[0], vib[1]);
      if (trem) { const t = c.createGain(); t.gain.value = 1 - trem[1] / 2; wobble(t.gain, at, dur, trem[0], trem[1] / 2); t.connect(env); into = t; }
      if (form) form.forEach(([f, q, lvl]) => {
        const b = c.createBiquadFilter(), v = c.createGain();
        b.type = "bandpass"; b.Q.value = q; v.gain.value = lvl;
        glide(b.frequency, at, dur, [].concat(f));
        o.connect(b); b.connect(v); v.connect(into);
      }); else o.connect(into);
      o.start(t0 + at); o.stop(t0 + at + dur);
    };
    const hiss = (at, dur, pts, { type = "bandpass", q = 1, g = 0.5, trem, attack = 0.004 } = {}) => {
      const s = c.createBufferSource(), b = c.createBiquadFilter(), env = shape(at, dur, g, attack);
      let into = env;
      s.buffer = noise; s.loop = true;
      b.type = type; b.Q.value = q;
      glide(b.frequency, at, dur, pts);
      if (trem) { const t = c.createGain(); t.gain.value = 1 - trem[1] / 2; wobble(t.gain, at, dur, trem[0], trem[1] / 2); t.connect(env); into = t; }
      s.connect(b); b.connect(into);
      s.start(t0 + at, Math.random()); s.stop(t0 + at + dur);
    };
    return { voice, hiss };
  }

  const RECIPES = {
    ram: ({ voice }) => voice(0, 0.85, [300, 345, 330, 290], { trem: [8.5, 0.75], vib: [8.5, 10], form: [[[500, 850, 800], 4, 1.4], [1700, 6, 0.8], [2700, 7, 0.4]] }),
    bull: ({ voice }) => voice(0, 1.25, [115, 150, 158, 118], { attack: 0.14, vib: [4, 2], form: [[[230, 420, 480, 280], 3, 2], [[600, 900, 950, 650], 5, 0.7]] }),
    monkey: ({ voice }) => { [0, 0.22, 0.44].forEach((t, i) => voice(t, 0.17, [380 + i * 60, 620 + i * 90, 430 + i * 60], { type: "triangle", g: 0.6 })); voice(0.68, 0.24, [700, 1050, 760], { form: [[1100, 3, 1.5], [2300, 5, 0.6]] }); },
    monkeyswing: ({ voice }) => voice(0, 0.95, [480, 760, 1250, 1180, 620], { type: "triangle", vib: [7, 22], g: 0.5 }),
    crab: ({ hiss }) => [0, 0.09, 0.34, 0.43].forEach((t, i) => { hiss(t, 0.035, [i % 2 ? 2600 : 4200], { q: 5, g: 1 }); hiss(t, 0.012, [6500], { type: "highpass", g: 0.6 }); }),
    lion: ({ voice, hiss }) => { voice(0, 1.3, [95, 150, 135, 75], { attack: 0.12, trem: [27, 0.6], form: [[[350, 750, 650, 300], 2, 1.7], [[900, 1300, 1000], 3, 0.8]] }); hiss(0, 1.3, [350, 900, 700, 250], { q: 0.8, g: 0.35, trem: [27, 0.7], attack: 0.15 }); },
    peacock: ({ voice }) => { [523, 659].forEach((f) => voice(0, 0.13, [f], { type: "triangle", g: 0.4 })); [784, 988, 1175].forEach((f) => voice(0.17, 0.7, [f], { type: "triangle", g: 0.3, vib: [6, 5] })); },
    flamingo: ({ voice }) => [0, 0.27].forEach((t) => voice(t, 0.2, [300, 345, 285], { form: [[950, 5, 1.8], [1900, 6, 0.9]] })),
    scorpion: ({ voice, hiss }) => { hiss(0, 0.5, [5200, 6200], { q: 2, g: 0.5, trem: [26, 1] }); voice(0.5, 0.42, [330, 230], { type: "triangle", g: 0.7, attack: 0.02 }); },
    horse: ({ voice }) => voice(0, 1.25, [620, 1080, 980, 760, 420], { trem: [12, 0.7], vib: [12, 70], form: [[[1000, 1500, 1200, 800], 2.5, 1.6], [2600, 5, 0.7]] }),
    crocodile: ({ voice, hiss }) => [0, 0.32].forEach((t) => { hiss(t, 0.09, [2400, 500], { q: 1.2, g: 1 }); voice(t, 0.13, [190, 70], { type: "sine", g: 0.9, attack: 0.004 }); }),
    elephant: ({ voice }) => { voice(0, 1.05, [340, 560, 640, 600, 430], { attack: 0.05, trem: [34, 0.35], vib: [7, 12], form: [[[800, 1300, 1400, 900], 2, 1.6], [2400, 4, 0.9]] }); },
    fish: ({ voice }) => [0, 0.17, 0.3, 0.52].forEach((t, i) => voice(t, 0.1, [260 + i * 70, 760 + i * 110], { type: "sine", g: 0.7, attack: 0.008 })),
    owl: ({ voice }) => { voice(0, 0.24, [330, 365, 340], { type: "sine", g: 0.7, attack: 0.06 }); voice(0.36, 0.55, [345, 372, 325], { type: "sine", g: 0.7, attack: 0.08, vib: [5, 4] }); },
    turtle: ({ voice }) => { voice(0, 0.07, [240, 620], { type: "sine", g: 0.7, attack: 0.005 }); voice(0.2, 0.16, [520], { type: "triangle", g: 0.5 }); voice(0.38, 0.12, [440], { type: "triangle", g: 0.5 }); voice(0.52, 0.34, [660, 700], { type: "triangle", g: 0.5 }); },
    butterfly: ({ voice, hiss }) => { hiss(0, 0.8, [1400, 2000, 1500], { q: 1.5, g: 0.35, trem: [17, 1], attack: 0.1 }); [1568, 2093, 2637].forEach((f, i) => voice(0.12 + i * 0.13, 0.3, [f], { type: "sine", g: 0.16 })); },
    giraffe: ({ hiss }) => [0, 0.24, 0.48].forEach((t) => { hiss(t, 0.09, [1500, 900], { q: 1.6, g: 0.8 }); hiss(t + 0.05, 0.05, [2800], { q: 3, g: 0.5 }); }),
    panda: ({ voice, hiss }) => [0, 0.34].forEach((t) => { hiss(t, 0.06, [2100, 1200], { q: 2, g: 0.6 }); voice(t + 0.05, 0.22, [230, 265, 215], { form: [[[350, 800, 320], 3, 1.8], [1200, 5, 0.4]] }); }),
    penguin: ({ voice }) => voice(0, 0.8, [360, 430, 410, 340], { trem: [21, 0.95], form: [[900, 3, 1.5], [1900, 5, 0.8]] }),
    bunny: ({ voice }) => voice(0, 0.65, [170, 560, 430, 520], { type: "triangle", vib: [16, 45], g: 0.6, attack: 0.006 }),
    koala: ({ voice }) => voice(0, 0.75, [420, 560, 520, 380], { type: "triangle", vib: [5, 7], g: 0.5, attack: 0.12 }),
    tiger: ({ voice, hiss }) => { voice(0, 1, [125, 165, 100], { attack: 0.08, trem: [22, 0.85], form: [[[450, 800, 420], 2, 1.7], [1400, 4, 0.6]] }); hiss(0, 1, [600, 1100, 500], { q: 0.9, g: 0.3, trem: [22, 0.9], attack: 0.1 }); },
    zebra: ({ voice }) => { voice(0, 0.34, [480, 880, 900], { form: [[[500, 450], 3, 1], [2300, 4, 1.3]] }); voice(0.36, 0.5, [820, 640, 330], { form: [[[900, 850, 700], 3, 1.6], [1300, 4, 0.8]] }); },
    fox: ({ voice }) => [0, 0.24].forEach((t) => voice(t, 0.15, [620, 1120, 640], { attack: 0.01, form: [[1200, 2, 1.5], [2600, 4, 0.7]] })),
    hippo: ({ voice, hiss }) => { voice(0, 0.12, [260, 90], { type: "sine", g: 0.8, attack: 0.005 }); hiss(0.05, 0.75, [2600, 1500, 500], { q: 0.7, g: 0.7, attack: 0.03 }); [0.45, 0.58, 0.7].forEach((t, i) => voice(t, 0.08, [320 + i * 90, 720 + i * 90], { type: "sine", g: 0.35 })); },
    parrot: ({ voice }) => [0, 0.42].forEach((t) => { voice(t, 0.13, [900, 1250], { trem: [45, 0.5], form: [[1700, 3, 1.5], [3000, 5, 0.8]] }); voice(t + 0.15, 0.2, [1300, 1050, 760], { trem: [45, 0.4], form: [[[1900, 1100], 3, 1.5], [2900, 5, 0.7]] }); }),
    bee: ({ voice }) => voice(0, 0.95, [190, 235, 205, 225], { vib: [7, 9], trem: [30, 0.3], attack: 0.1, form: [[700, 1.5, 1.2], [1900, 3, 0.6]] }),
  };

  // Evens out the loudness, so the crab isn't lost and the lion doesn't startle anyone.
  const LEVEL = { ram: 1.62, bull: 1.18, monkey: 0.52, monkeyswing: 0.55, crab: 0.84, lion: 1.20, peacock: 0.54, flamingo: 1.33, scorpion: 0.40, horse: 1.00, crocodile: 0.53, elephant: 0.94, fish: 0.51, owl: 0.44, turtle: 0.48, butterfly: 1.10, giraffe: 1.78, panda: 0.99, penguin: 1.62, bunny: 0.46, koala: 0.55, tiger: 1.37, zebra: 0.59, fox: 0.81, hippo: 0.41, parrot: 1.34, bee: 1.37 };

  function render(c, key, wait) {
    const master = c.createGain();
    master.gain.value = LEVEL[key] || 1;
    master.connect(c.destination);
    RECIPES[key](kit(c, master, wait));
    return master;
  }

  // ---- background tune: a soft music box over a slow bass, 32 bars, then round again ----
  const NOTE = (n) => 440 * 2 ** (("C D EF G A B".indexOf(n[0]) + 12 * (+n[1] + 1) - 69) / 12);
  const BEAT = 60 / 92 / 2; // one eighth note
  const TUNE = [
    ["C", "E5 - G5 - A5 G5 E5 -"], ["A", "C5 - E5 D5 - - C5 -"], ["F", "A4 - C5 - D5 C5 A4 -"], ["G", "D5 - - E5 D5 - - -"],
    ["C", "E5 - G5 - A5 G5 E5 -"], ["A", "C5 - E5 G5 - - A5 -"], ["F", "G5 - E5 D5 C5 - A4 -"], ["C", "C5 - - - G4 - - -"],
    ["F", "A5 - - G5 A5 - C6 -"], ["C", "G5 - E5 - G5 - - -"], ["F", "A5 - - G5 E5 - D5 -"], ["G", "D5 - E5 - G5 - - -"],
    ["A", "C6 - A5 - G5 - E5 -"], ["F", "A5 - G5 - E5 - D5 -"], ["G", "D5 - E5 D5 - B4 D5 -"], ["C", "C5 - - - - - - -"],
  ].map(([chord, line]) => [chord, line.split(" ")]);
  const CHORDS = { C: ["C3", "G3", "E4", "G4"], A: ["A2", "E3", "C4", "E4"], F: ["F2", "C3", "A3", "C4"], G: ["G2", "D3", "B3", "D4"] };
  const STEPS = TUNE.length * 8 * 2;

  function pluck(c, out, t, f, g, long) {
    [[1, 1, long], [2, 0.18, long * 0.5], [4, 0.12, 0.12]].forEach(([mult, lvl, len]) => {
      const o = c.createOscillator(), e = c.createGain();
      o.type = "sine"; o.frequency.value = f * mult;
      e.gain.setValueAtTime(0, t);
      e.gain.linearRampToValueAtTime(g * lvl, t + 0.006);
      e.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(e); e.connect(out);
      o.start(t); o.stop(t + len + 0.02);
    });
  }
  function beat(c, out, step, t) {
    const second = step >= STEPS / 2, [chord, line] = TUNE[(step >> 3) % TUNE.length], i = step % 8, n = line[i], low = CHORDS[chord];
    if (n !== "-") {
      pluck(c, out, t, NOTE(n), 0.3, 1.1);
      if (second) pluck(c, out, t + BEAT * 1.5, NOTE(n) * 2, 0.05, 0.7); // a faint echo the second time round
    }
    if (i === 0) pluck(c, out, t, NOTE(low[0]), 0.34, 1.6);
    if (i === 4) pluck(c, out, t, NOTE(low[1]), 0.22, 1.2);
    if (i === 2 || i === 6) { pluck(c, out, t, NOTE(low[2]), 0.1, 0.5); pluck(c, out, t, NOTE(low[3]), 0.08, 0.5); }
  }

  const MUSIC = 0.34; // well below the animals
  let listener = null;
  const changed = () => listener && listener();
  const music = { bus: null, timer: 0, step: 0, next: 0 };
  function context() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!ctx && Ctx) { ctx = new Ctx(); ctx.onstatechange = changed; }
    return ctx;
  }
  function startMusic() {
    if (quiet || !context()) return;
    if (ctx.state !== "running") ctx.resume();
    if (music.timer) return;
    try { music.step = +sessionStorage.getItem("tune") || 0; } catch { /* storage blocked */ }
    music.bus = ctx.createGain();
    music.bus.gain.setValueAtTime(0, ctx.currentTime);
    music.bus.gain.linearRampToValueAtTime(MUSIC, ctx.currentTime + 1.5);
    music.bus.connect(ctx.destination);
    music.next = ctx.currentTime + 0.1;
    const tick = () => {
      if (ctx.state !== "running") return;
      if (music.next < ctx.currentTime) music.next = ctx.currentTime + 0.05;
      while (music.next < ctx.currentTime + 0.7) { beat(ctx, music.bus, music.step, music.next); music.step = (music.step + 1) % STEPS; music.next += BEAT; }
    };
    music.timer = setInterval(tick, 200);
    tick();
    changed();
  }
  function stopMusic() {
    if (!music.timer) return;
    clearInterval(music.timer);
    music.timer = 0;
    music.bus.gain.cancelScheduledValues(ctx.currentTime);
    music.bus.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
    try { sessionStorage.setItem("tune", music.step - (music.step % 8)); } catch { /* storage blocked */ }
  }
  // Browsers block music on a fresh page until a tap or key press, so try straight away and again on
  // the first touch. iPhones don't report a "click" on empty parts of the page, hence touchend.
  ["touchend", "click", "keydown"].forEach((type) => document.addEventListener(type, (e) => { if (!e.target.closest?.(".mute")) startMusic(); }, { passive: true }));
  document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (!quiet) ctx.resume(); });
  addEventListener("pagehide", stopMusic);
  addEventListener("pageshow", () => { if (!document.hidden) startMusic(); });

  const hush = () => { if (last) last.gain.setTargetAtTime(0, ctx.currentTime, 0.02); last = null; };
  let quiet = false;
  try { quiet = localStorage.getItem("quiet") === "1"; } catch { /* storage blocked */ }

  return {
    render,
    // For checking the tune without playing it.
    renderTune(c, bars) { const g = c.createGain(); g.gain.value = MUSIC; g.connect(c.destination); for (let s = 0; s < bars * 8; s++) beat(c, g, s % STEPS, 0.05 + s * BEAT); },
    hush,
    // Turns the music down while a name is being said.
    lower(on) { if (music.timer) music.bus.gain.setTargetAtTime(on ? MUSIC * 0.15 : MUSIC, ctx.currentTime, 0.12); },
    startMusic,
    // Wanted, but the browser is still holding it back.
    get waiting() { return !quiet && !!(window.AudioContext || window.webkitAudioContext) && !(music.timer && ctx.state === "running"); },
    set onchange(fn) { listener = fn; },
    get quiet() { return quiet; },
    set quiet(on) {
      quiet = on;
      if (on) { hush(); stopMusic(); } else startMusic();
      try { localStorage.setItem("quiet", on ? "1" : "0"); } catch { /* storage blocked */ }
    },
    // Call from a tap: phones only allow sound that starts from one.
    play(key, wait = 0) {
      if (quiet) return;
      if (!RECIPES[key] || !context()) return;
      if (ctx.state !== "running") ctx.resume();
      hush(); // a new tap stops the previous animal
      last = render(ctx, key, wait);
    },
  };
})();

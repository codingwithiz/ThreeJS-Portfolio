import { useSyncExternalStore } from 'react';

/* Every sound effect on the site, made here from noise and tones, so there are no files to load. It is off until the visitor
   turns it on, and it is remembered on this device. Only things that open, or that the visitor presses, make a sound.
   The weather (air.js) goes on by itself while the street is on screen, under the same switch. */
const KEY = 'iz-sound';
export const remembered = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // Private windows may refuse storage; the switch still works on this page.
  }
};
export const remember = (key, value) => {
  try {
    localStorage.setItem(key, value ? '1' : '0');
  } catch {
    // as above
  }
};
let on = remembered(KEY) === '1';
const subs = new Set();
const subscribe = (f) => {
  subs.add(f);
  return () => subs.delete(f);
};
export const useSound = () => useSyncExternalStore(subscribe, () => on);

let ctx;
let out;
let hiss;
const wake = () => {
  if (!ctx) {
    ctx = new AudioContext();
    out = ctx.createDynamicsCompressor();
    const vol = ctx.createGain();
    vol.gain.value = 0.9;
    out.connect(vol).connect(ctx.destination);
    hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = hiss.getChannelData(0);
    for (let i = 0; i < d.length; i += 1) d[i] = Math.random() * 2 - 1;
  }
  // also 'interrupted', after a phone call
  if (ctx.state !== 'running') ctx.resume();
};
// Nothing goes on playing behind another tab.
document.addEventListener('visibilitychange', () => ctx && (document.hidden ? ctx.suspend() : ctx.resume()));

/* A browser stays silent until the first press or key on the page. `f` runs then, or now if that has happened already.
   Returns the way to call it off. */
export const isAwake = () => Boolean(navigator.userActivation?.hasBeenActive);
export const whenAwake = (f) => {
  if (isAwake()) {
    f();
    return () => {};
  }
  const on = ['pointerup', 'keydown', 'click'];
  const off = () => on.forEach((e) => window.removeEventListener(e, go, true));
  function go() {
    if (!isAwake()) return;
    off();
    f();
  }
  on.forEach((e) => window.addEventListener(e, go, true));
  return off;
};
/* the same machine, for what plays longer than a moment: air and music */
export const engine = () => {
  wake();
  return { ctx, out, hiss };
};

/* a tone: from f to f2 over `d` seconds, starting `at` seconds from now */
export const tone = (at, f, d, { f2 = f, v = 0.2, type = 'sine', a = 0.004, to = out } = {}) => {
  const t = ctx.currentTime + at;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(to);
  o.start(t);
  o.stop(t + d + 0.05);
  return o;
};
/* a breath of noise through a filter that moves from f to f2 */
export const noise = (at, f, d, { f2 = f, v = 0.2, type = 'bandpass', q = 1, a = 0.004, to = out } = {}) => {
  const t = ctx.currentTime + at;
  const s = ctx.createBufferSource();
  const b = ctx.createBiquadFilter();
  const g = ctx.createGain();
  s.buffer = hiss;
  s.loop = true;
  b.type = type;
  b.Q.value = q;
  b.frequency.setValueAtTime(f, t);
  b.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(b).connect(g).connect(to);
  s.start(t, Math.random());
  s.stop(t + d + 0.05);
};
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));

const SOUNDS = {
  // a metal shutter: slats knocking over the roller, faster and faster, then the stop at the top
  shutter() {
    noise(0, 160, 1, { f2: 420, v: 0.35, type: 'lowpass', a: 0.08 });
    many(17, (i) => {
      const at = 0.04 + 0.9 * (i / 17) ** 0.72;
      noise(at, 1700 + (i % 3) * 500, 0.06, { v: 0.3, q: 3 });
      tone(at, 210 + (i % 4) * 34, 0.05, { v: 0.09, type: 'square' });
    });
    tone(0.97, 95, 0.22, { f2: 50, v: 0.5 });
    noise(0.97, 900, 0.12, { v: 0.35 });
  },
  door() {
    tone(0, 1319, 0.9, { v: 0.16 });
    tone(0, 2637, 0.5, { v: 0.05 });
    tone(0.16, 1047, 1.1, { v: 0.16 });
    tone(0.16, 2093, 0.6, { v: 0.05 });
  },
  cup() {
    [2350, 3710, 5230].forEach((f, i) => tone(0, f, 0.5 - i * 0.12, { v: 0.12 / (i + 1) }));
    tone(0.09, 2480, 0.35, { v: 0.07 });
  },
  page() {
    noise(0, 2200, 0.3, { f2: 5200, v: 0.24, q: 0.7, a: 0.09 });
  },
  clank() {
    [311, 743, 1187, 1913, 2741].forEach((f, i) => tone(0, f, 0.7 - i * 0.11, { v: 0.13 / (1 + i * 0.4), type: 'triangle' }));
    tone(0, 120, 0.18, { f2: 60, v: 0.4 });
  },
  wood() {
    tone(0, 620, 0.07, { f2: 380, v: 0.35, type: 'triangle' });
    tone(0.12, 760, 0.07, { f2: 470, v: 0.3, type: 'triangle' });
  },
  // a racket through the air, then the shuttle
  smash() {
    noise(0, 500, 0.12, { f2: 2400, v: 0.2, q: 1.4, a: 0.06 });
    tone(0.12, 900, 0.06, { f2: 420, v: 0.4, type: 'triangle' });
    noise(0.12, 2600, 0.05, { v: 0.4, q: 1.2 });
  },
  // strings on cork, with nothing before it
  hit() {
    tone(0, 980, 0.05, { f2: 420, v: 0.42, type: 'triangle' });
    noise(0, 2600, 0.045, { v: 0.4, q: 1.2 });
  },
  whistle() {
    [0, 0.2].forEach((at) => many(5, (i) => tone(at + i * 0.028, 2300 + (i % 2) * 180, 0.045, { v: 0.09 })));
  },
  radio() {
    noise(0, 700, 0.55, { f2: 2600, v: 0.16, q: 4, a: 0.05 });
    tone(0.08, 900, 0.3, { f2: 1700, v: 0.03 });
    tone(0.5, 180, 0.05, { v: 0.3, type: 'square' });
  },
  tv() {
    tone(0, 160, 0.05, { v: 0.3, type: 'square' });
    noise(0.05, 3200, 0.35, { v: 0.12, q: 0.5 });
  },
  latch() {
    noise(0, 2600, 0.04, { v: 0.35, q: 2 });
    noise(0.11, 2100, 0.05, { v: 0.35, q: 2 });
  },
  camera() {
    noise(0, 3800, 0.035, { v: 0.4, q: 1.5 });
    noise(0.07, 2500, 0.05, { v: 0.35, q: 1.5 });
    tone(0.12, 5200, 0.8, { f2: 9000, v: 0.012 });
  },
  type() {
    many(6, (i) => noise(i * 0.085, 1900 + (i % 2) * 700, 0.035, { v: 0.34, q: 2 }));
    tone(0.58, 2093, 0.8, { v: 0.12 });
  },
  robot() {
    [523, 784, 659, 1047].forEach((f, i) => tone(i * 0.09, f, 0.08, { v: 0.09, type: 'square' }));
  },
  meow() {
    const lip = ctx.createBiquadFilter();
    const t = ctx.currentTime;
    lip.type = 'bandpass';
    lip.Q.value = 2.2;
    lip.frequency.setValueAtTime(700, t);
    lip.frequency.linearRampToValueAtTime(1900, t + 0.16);
    lip.frequency.linearRampToValueAtTime(800, t + 0.5);
    lip.connect(out);
    const o = tone(0, 520, 0.55, { v: 0.55, type: 'sawtooth', a: 0.06, to: lip });
    o.frequency.cancelScheduledValues(t);
    o.frequency.setValueAtTime(520, t);
    o.frequency.linearRampToValueAtTime(760, t + 0.17);
    o.frequency.linearRampToValueAtTime(430, t + 0.52);
  },
  // an umbrella opening, and the first drops on it
  rain() {
    noise(0, 500, 0.12, { f2: 1400, v: 0.3, q: 1, a: 0.03 });
    many(12, (i) => tone(0.2 + i * 0.07 + Math.random() * 0.05, 700 + Math.random() * 900, 0.03, { f2: 380, v: 0.05 }));
  },
  // up, a pause, then the bang and the crackle
  firework() {
    tone(0, 420, 0.5, { f2: 1500, v: 0.04 });
    tone(0.55, 110, 0.5, { f2: 38, v: 0.6 });
    noise(0.55, 700, 0.5, { f2: 180, v: 0.4, q: 0.5 });
    many(14, (i) => noise(0.75 + i * 0.05 + Math.random() * 0.04, 3200 + Math.random() * 2600, 0.03, { v: 0.09, q: 2 }));
  },
  // the lion dance: a big drum, its rim, and the cymbals
  drums() {
    [0, 0.18, 0.36, 0.45, 0.54, 0.72, 0.9, 1.08, 1.17, 1.26, 1.44].forEach((at, i) => {
      tone(at, i % 3 === 2 ? 210 : 118, 0.16, { f2: i % 3 === 2 ? 150 : 62, v: 0.42 });
      if (i % 2 === 0) noise(at, 6200, 0.16, { v: 0.13, q: 0.7 });
    });
    noise(1.44, 5200, 0.9, { v: 0.2, q: 0.6 });
  },
  // a rubber stamp on a card, on a table
  stamp() {
    tone(0, 150, 0.14, { f2: 62, v: 0.6 });
    noise(0, 900, 0.07, { v: 0.4, q: 0.8 });
    noise(0.16, 2600, 0.05, { v: 0.08, q: 1 });
  },
  // the clock turns the light: birds by day, a bell at dusk, crickets at night
  day() {
    many(5, (i) => tone(0.1 + i * 0.11 + (i > 2 ? 0.15 : 0), 2600 + (i % 2) * 500, 0.08, { f2: 3500, v: 0.07 }));
  },
  dusk() {
    [523, 1047, 1570].forEach((f, i) => tone(0, f, 1.6 - i * 0.4, { v: 0.12 / (i + 1) }));
  },
  night() {
    many(9, (i) => tone(0.05 + i * 0.05 + Math.floor(i / 3) * 0.2, 4300, 0.035, { v: 0.06 }));
  },
};

export const play = (name) => {
  if (!on || !isAwake()) return;
  wake();
  SOUNDS[name]();
};
export const toggleSound = () => {
  on = !on;
  remember(KEY, on);
  subs.forEach((f) => f());
  play('door');
};

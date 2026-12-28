import { engine } from './sound.js';

/* The tune behind My 2026, played live by the browser, so there is no file and nobody else's song. It is one set of chords
   all the way through. Each card (content/wrapped.js) has a `tune`, which says who plays on it. */
const BEAT = 0.675; // Two bars last 5.4 seconds, which is how long a card stays (yr-bar in wrapped.css).
const STEP = BEAT / 4;
const CARD = 32; // steps
const AHEAD = 0.16;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

// eight bars: the root, then the four notes above it
const F = [41, [57, 60, 64, 67]];
const DM = [38, [57, 60, 64, 65]];
const BB = [34, [53, 57, 60, 62]];
const C = [36, [58, 62, 65, 69]];
const GM = [31, [58, 62, 65, 69]];
const BARS = [F, DM, BB, C, F, DM, GM, C];
// [step in the bar, note]
const MELODY = [
  [[0, 72], [6, 76], [8, 77], [14, 72]],
  [[2, 69], [6, 72], [12, 74]],
  [[0, 77], [4, 76], [10, 72], [14, 69]],
  [[4, 70], [6, 72], [12, 67]],
  [[0, 72], [6, 76], [8, 79], [14, 77]],
  [[2, 76], [8, 72], [12, 69]],
  [[0, 74], [4, 72], [10, 69]],
  [[0, 70], [4, 72], [8, 74], [12, 76]],
];
const KOTO = [
  [[0, 81], [3, 79], [4, 77], [8, 74], [10, 77], [12, 79]],
  [[0, 74], [3, 72], [4, 69], [8, 72], [10, 74], [14, 69]],
];

/* The band. Each player gets the step it is on (0 to 15), the bar of the card (0 or 1), the chord, the bar of the tune and the
   time, and does what it likes with them. */
const band = ({ ctx, hiss }, to) => {
  const side = (pan) => {
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    p.connect(to);
    return p;
  };
  const [L, M, R] = [side(-0.45), side(0), side(0.45)];

  // the room they play in
  const room = ctx.createConvolver();
  const tail = ctx.createBuffer(2, ctx.sampleRate * 1.6, ctx.sampleRate);
  [0, 1].forEach((c) => {
    const d = tail.getChannelData(c);
    for (let i = 0; i < d.length; i += 1) d[i] = (Math.random() * 2 - 1) * Math.exp((-i / ctx.sampleRate) * 4.4);
  });
  room.buffer = tail;
  const send = ctx.createGain();
  send.gain.value = 0.2;
  send.connect(room).connect(to);

  // one voice: up in `a`, then away by `fade`, and cut off after `d`
  const voice = (t, d, v, { a = 0.004, fade = 0.3, out = M, wet = false } = {}) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.setTargetAtTime(0, t + a, fade);
    g.gain.setTargetAtTime(0, t + d, 0.05);
    g.connect(out);
    if (wet) g.connect(send);
    return g;
  };
  const osc = (t, d, f, into, type = 'sine') => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.connect(into);
    o.start(t);
    o.stop(t + d + 0.3);
    return o;
  };
  const air = (t, d, v, f, { type = 'bandpass', q = 0.8, fade = 0.03, a = 0.002, out = M, wet } = {}) => {
    const s = ctx.createBufferSource();
    const b = ctx.createBiquadFilter();
    s.buffer = hiss;
    s.loop = true;
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    s.connect(b).connect(voice(t, d, v, { a, fade, out, wet }));
    s.start(t, Math.random());
    s.stop(t + d + 0.3);
  };
  const filtered = (f, into) => {
    const b = ctx.createBiquadFilter();
    b.type = 'lowpass';
    b.frequency.value = f;
    b.connect(into);
    return b;
  };

  // an electric piano: a tone, shaken by another one that dies away
  const piano = (t, m, d, v, out) => {
    const f = hz(m);
    const o = osc(t, d, f, voice(t, d, v, { a: 0.006, fade: 0.65, out, wet: true }));
    [
      [f, 0.9, 0.22],
      [f * 7, 0.16, 0.06],
    ].forEach(([fm, index, fade]) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(index * fm, t);
      g.gain.setTargetAtTime(0, t, fade);
      g.connect(o.frequency);
      osc(t, d, fm, g);
    });
  };
  const chord = (t, notes, d, v) => notes.forEach((m, i) => piano(t + i * 0.011, m, d, v * (1 - 0.1 * i), i % 2 ? R : L));
  const bass = (t, m, d, v = 0.15) => osc(t, d, hz(m < 33 ? m + 12 : m), filtered(620, voice(t, d, v, { a: 0.012, fade: 0.9 })), 'triangle');
  const kick = (t, v = 0.36) => osc(t, 0.3, 110, voice(t, 0.3, v, { fade: 0.09 })).frequency.setTargetAtTime(47, t, 0.035);
  const snap = (t, v = 0.13) => air(t, 0.2, v, 2300, { fade: 0.045, wet: true });
  const clap = (t) => [0, 0.012, 0.026].forEach((at, i) => air(t + at, 0.18, i < 2 ? 0.14 : 0.24, 1500, { q: 1.3, fade: i < 2 ? 0.006 : 0.05, wet: true }));
  const hat = (t, v, out) => air(t, 0.08, v, 7600, { type: 'highpass', fade: 0.014, out });
  const shaker = (t, v) => air(t, 0.12, v, 6200, { q: 1.2, a: 0.025, fade: 0.02, out: R });

  const kalimba = (t, m, v = 0.15) => {
    const f = hz(m);
    osc(t, 1.3, f, voice(t, 1.3, v, { a: 0.002, fade: 0.24, out: R, wet: true }));
    osc(t, 0.7, f * 2, voice(t, 0.7, v * 0.28, { a: 0.002, fade: 0.12, out: R }));
    osc(t, 0.2, f * 5.4, voice(t, 0.2, v * 0.12, { a: 0.002, fade: 0.03, out: L }));
  };
  const koto = (t, m, v = 0.14) => {
    const f = hz(m);
    const o = osc(t, 1.6, f * 1.03, filtered(2800, voice(t, 1.6, v, { a: 0.002, fade: 0.32, out: L, wet: true })), 'sawtooth');
    o.frequency.setTargetAtTime(f, t, 0.02);
    air(t, 0.03, v * 0.5, 3200, { fade: 0.006, out: L });
  };
  const bell = (t, m, v = 0.08) => {
    const f = hz(m);
    [
      [1, 1, 0.55],
      [2.76, 0.4, 0.25],
      [5.4, 0.16, 0.1],
    ].forEach(([by, loud, fade]) => osc(t, 1.8, f * by, voice(t, 1.8, v * loud, { a: 0.002, fade, out: L, wet: true })));
  };
  const blip = (t, m, v = 0.035, out = L) => osc(t, 0.09, hz(m), filtered(2600, voice(t, 0.09, v, { fade: 0.06, out })), 'square');
  const horn = (t, m, d, v = 0.06) => osc(t, d, hz(m), filtered(1700, voice(t, d, v, { a: 0.03, fade: 0.8, out: L, wet: true })), 'sawtooth');
  const flute = (t, m, d, v = 0.1) => {
    const o = osc(t, d, hz(m), voice(t, d, v, { a: 0.09, fade: 2, wet: true }));
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t + 0.2);
    g.gain.linearRampToValueAtTime(hz(m) * 0.008, t + 0.6);
    g.connect(o.frequency);
    osc(t, d, 5.2, g);
  };
  const strings = (t, notes, d) =>
    notes.forEach((m, i) =>
      [-1, 1].forEach((by) => osc(t, d, hz(m) * (1 + by * 0.0028), filtered(900, voice(t, d, 0.026, { a: 0.5, fade: 3, out: i % 2 ? R : L, wet: true })), 'sawtooth')),
    );
  const wood = (t, f, v = 0.14) => osc(t, 0.05, f, voice(t, 0.05, v, { a: 0.001, fade: 0.014, out: R, wet: true })).frequency.setTargetAtTime(f * 0.7, t, 0.02);
  const taiko = (t, v = 0.4) => {
    osc(t, 0.8, 96, voice(t, 0.8, v, { fade: 0.2, wet: true })).frequency.setTargetAtTime(58, t, 0.05);
    air(t, 0.1, v * 0.4, 420, { fade: 0.03 });
  };

  const at = (k, list, f) => list.includes(k) && f(list.indexOf(k));
  const sing = (who, lines) => ({ k, line, t }) => lines[line % lines.length].forEach(([s, m]) => s === k && who(t, m));
  const P = {
    keys: ({ k, ch, t }) => at(k, [0, 10], (i) => chord(t, ch[1], (i ? 1.2 : 1.4) * BEAT, 0.12)),
    stabs: ({ k, ch, t }) => at(k, [0, 6, 10], (i) => chord(t, ch[1], [0.8, 0.35, 0.9][i] * BEAT, 0.12)),
    skank: ({ k, ch, t }) => at(k, [2, 6, 10, 14], () => chord(t, ch[1].map((m) => m + 12), 0.14, 0.085)),
    long: ({ k, ch, t }) => k === 0 && chord(t, ch[1], 3.6 * BEAT, 0.13),
    strings: ({ k, ch, t }) => k === 0 && strings(t, [...ch[1], ch[1][1] + 12], 3.8 * BEAT),
    bass: ({ k, ch, t }) => at(k, [0, 6, 10], (i) => bass(t, ch[0], [1.2, 0.4, 1][i] * BEAT)),
    walk: ({ k, ch, t }) => at(k, [0, 4, 8, 12, 14], (i) => bass(t, ch[0] + [0, 12, 7, 12, 7][i], 0.8 * BEAT)),
    soft: ({ k, t }) => {
      at(k, [0, 10], () => kick(t, 0.26));
      at(k, [4, 12], () => snap(t, 0.15));
      if (k % 2 === 0) hat(t, k % 4 ? 0.08 : 0.05, k % 4 ? R : L);
    },
    beat: ({ k, bar, t }) => {
      at(k, bar ? [0, 7, 10, 13] : [0, 7, 10], () => kick(t));
      at(k, [4, 12], () => snap(t, 0.24));
      if (k % 2 === 0 || k === 15) hat(t, k % 4 ? 0.14 : 0.08, k % 4 ? R : L);
    },
    claps: ({ k, t }) => {
      at(k, [0, 6, 8], () => kick(t, 0.32));
      at(k, [4, 12], () => clap(t));
      shaker(t, k % 4 ? 0.09 : 0.16);
    },
    slow: ({ k, t }) => {
      if (k === 0) kick(t, 0.32);
      if (k === 8) snap(t, 0.24);
    },
    shake: ({ k, t }) => k % 2 === 0 && shaker(t, k % 4 ? 0.15 : 0.09),
    sleigh: ({ k, t }) => k % 2 === 0 && [0, 0.012].forEach((d) => air(t + d, 0.14, k % 4 ? 0.09 : 0.19, 8800, { q: 5, fade: 0.04, out: R })),
    taiko: ({ k, bar, t }) => at(k, bar ? [0, 10, 12, 14] : [0], (i) => taiko(t, i ? 0.24 : 0.42)),
    kalimba: sing(kalimba, MELODY),
    bells: sing((t, m) => bell(t, m + 12, 0.075), MELODY),
    koto: sing(koto, KOTO),
    // a chime that climbs through the chord
    chime: ({ k, ch, bar, t }) => at(k, [0, 2, 4, 6, 8, 12], (i) => bell(t, [...ch[1], ch[1][0] + 12, ch[1][2] + 12][bar ? 5 - i : i] + 12, 0.07)),
    fanfare: ({ k, bar, ch, t }) => bar === 0 && at(k, [0, 3, 4, 8], (i) => [0, 2].forEach((n) => horn(t, ch[1][(i + n) % 4] + 12, [0.3, 0.2, 0.7, 1.9][i] * BEAT))),
    robots: ({ k, ch, t }) => blip(t, ch[1][[0, 2, 1, 3, 2, 3, 1, 2][k % 8]] + (k % 8 > 4 ? 24 : 12), k % 4 ? 0.03 : 0.05, k % 2 ? R : L),
    // half an hour goes by slowly, and then five minutes do not
    clock: ({ k, bar, t }) => (bar || k % 4 === 0) && wood(t, k % (bar ? 2 : 8) ? 1250 : 1700, bar ? 0.07 + k * 0.006 : 0.15),
    coins: ({ k, t }) => at(k, [6, 7], (i) => bell(t, 84 + i * 5, 0.09)),
    flute: ({ k, ch, t }) => at(k, [0, 6, 10], (i) => flute(t, ch[1][[3, 2, 3][i]] + 12, [1.4, 0.9, 1.4][i] * BEAT)),
  };
  return P;
};

const TUNES = {
  open: ['keys', 'kalimba', 'shake'],
  proud: ['keys', 'bass', 'soft', 'chime'],
  win: ['stabs', 'bass', 'beat', 'fanfare'],
  japan: ['long', 'koto', 'taiko'],
  robots: ['stabs', 'bass', 'beat', 'robots'],
  clock: ['long', 'bass', 'clock'],
  busy: ['stabs', 'walk', 'beat', 'kalimba'],
  coins: ['keys', 'bass', 'soft', 'kalimba', 'coins'],
  film: ['strings', 'flute', 'slow'],
  eat: ['skank', 'walk', 'claps', 'kalimba'],
  winter: ['long', 'bells', 'sleigh', 'bass'],
  all: ['keys', 'bass', 'beat', 'kalimba', 'chime'],
};

/* start() gives a conductor: turn(card, tune, next), hold(on), rest(on) and stop(). */
export const start = () => {
  const { ctx, out, hiss } = engine();
  const vol = ctx.createGain();
  const door = ctx.createBiquadFilter();
  door.type = 'lowpass';
  door.frequency.value = 18_000;
  vol.gain.value = 0;
  door.connect(vol).connect(out);
  const play = band({ ctx, hiss }, door);

  const s = { n: 0, at: ctx.currentTime + 0.06, card: 0, more: 0, tune: null, next: null, then: null, step: STEP, began: 0, resting: false };
  const step = () => {
    if (s.n === CARD) {
      s.n = 0;
      // The next card comes by itself, so its band starts on the beat.
      if (s.next) Object.assign(s, { card: s.card + 1, tune: s.next, next: s.then, then: null, more: 0 });
      else s.more += 1;
    }
    if (s.n === 0) s.began = s.at;
    const k = s.n % 16;
    const bar = s.n >> 4;
    const line = ((s.card + s.more) * 2 + bar) % 8;
    const t = s.at + (k % 4 === 2 ? 0.05 * BEAT : 0);
    // for somebody who stays on one card, the band gets out of the way
    TUNES[s.more > 3 ? 'open' : s.tune].forEach((who) => play[who]({ k, bar, line, ch: BARS[line], t }));
    s.n += 1;
    s.at += s.step;
  };
  const tick = () => {
    if (!s.tune || s.resting || ctx.state !== 'running') return;
    if (s.at < ctx.currentTime) s.at = ctx.currentTime + 0.03;
    while (s.at < ctx.currentTime + AHEAD) step();
  };
  const timer = setInterval(tick, 40);
  const level = (v, soon = 0.12) => vol.gain.setTargetAtTime(v, ctx.currentTime, soon);

  return {
    turn(card, tune, next = null) {
      const early = s.next && s.card === card - 1 && s.n > CARD - 3;
      const there = s.card === card && s.tune && s.n < 4;
      // The page is always a little later than the beat, so the band slows down by a hair to stay with it.
      const late = ctx.currentTime - (early ? s.at + (CARD - s.n) * s.step : s.began);
      s.step = STEP + (early || there ? Math.max(-0.3, Math.min(0.3, late)) / CARD : 0);
      if (early) s.then = next;
      else if (there) s.next = next;
      else Object.assign(s, { card, tune, next, then: null, more: 0, n: 0 });
      level(0.8);
    },
    // a finger on the card: the music goes behind a door, and nobody knows when the next card comes
    hold(on) {
      const t = ctx.currentTime;
      if (on) s.next = null;
      door.frequency.cancelScheduledValues(t);
      // a tap is not a hold yet
      door.frequency.setTargetAtTime(on ? 480 : 18_000, on ? t + 0.22 : t, on ? 0.05 : 0.12);
    },
    rest(on) {
      s.resting = on;
      if (on) s.next = null;
      level(on ? 0 : 0.8, on ? 0.08 : 0.12);
    },
    stop() {
      clearInterval(timer);
      level(0, 0.15);
      setTimeout(() => vol.disconnect(), 1200);
    },
  };
};

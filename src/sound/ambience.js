import { engine, noise, tone } from './sound.js';

/* The air over the street, made from noise like everything else in sound.js. A few beds run all the time and only change how
   loud they are. On top of them come a bird, a gecko or thunder, whenever they like. */
const { ctx, out, hiss } = engine();
const { sampleRate: RATE } = ctx;
const any = (from, to) => from + Math.random() * (to - from);

const vol = ctx.createGain();
const wall = ctx.createBiquadFilter(); // what is left of the sound inside a room
wall.type = 'lowpass';
wall.frequency.value = 18_000;
vol.gain.value = 0;
wall.connect(vol);

const loop = (seconds, fill) => {
  const b = ctx.createBuffer(2, RATE * seconds, RATE);
  [0, 1].forEach((c) => fill(b.getChannelData(c), c));
  return b;
};
// a hiss, and on it every drop that falls close by
const rainfall = () =>
  loop(5, (d) => {
    for (let i = 0; i < d.length; i += 1) d[i] = any(-0.22, 0.22);
    for (let n = 0; n < 520; n += 1) {
      const at = Math.floor(any(0, d.length));
      const f = (any(700, 3600) * 2 * Math.PI) / RATE;
      const fade = any(0.002, 0.007) * RATE;
      const loud = 0.1 + 0.8 * Math.random() ** 4;
      for (let i = 0; i < fade * 5; i += 1) d[(at + i) % d.length] += loud * Math.sin(f * i) * Math.exp(-i / fade);
    }
  });
// three crickets, each with its own pitch and its own patience
const crickets = () =>
  loop(6, (d, c) => {
    [
      [4150, 0.6, 0.8, 0.3],
      [4620, 0.75, 0.25, 0.7],
      [3680, 1.2, 0.5, 0.45],
    ].forEach(([f, every, left, right], k) => {
      for (let t = 0.1 * k; t < 5.8; t += every)
        for (let p = 0; p < 4; p += 1) {
          const at = Math.floor((t + p * 0.034) * RATE);
          const len = 0.02 * RATE;
          for (let i = 0; i < len; i += 1) d[at + i] += (c ? right : left) * Math.sin((Math.PI * i) / len) ** 2 * Math.sin((2 * Math.PI * f * i) / RATE);
        }
    });
  });

const filter = (type, f, q = 0.7) => {
  const b = ctx.createBiquadFilter();
  b.type = type;
  b.frequency.value = f;
  b.Q.value = q;
  return b;
};
/* A bed starts the first time it is wanted. */
const bed = (make, ...through) => {
  let gain;
  return (loud) => {
    if (!gain && !loud) return;
    if (!gain) {
      gain = ctx.createGain();
      gain.gain.value = 0;
      const s = ctx.createBufferSource();
      s.buffer = make();
      s.loop = true;
      [s, ...through.map((f) => f()), gain, wall].reduce((a, b) => a.connect(b));
      s.start();
    }
    gain.gain.setTargetAtTime(loud, ctx.currentTime, 0.5);
  };
};
const gust = () => {
  const b = filter('bandpass', 420, 1.1);
  [
    [0.11, 190],
    [0.27, 90],
  ].forEach(([f, by]) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = f;
    g.gain.value = by;
    o.connect(g).connect(b.frequency);
    o.start();
  });
  return b;
};
const beds = {
  rain: bed(rainfall, () => filter('highpass', 450), () => filter('lowpass', 7500)),
  roar: bed(rainfall, () => filter('lowpass', 520)),
  wind: bed(() => hiss, gust),
  crickets: bed(crickets),
};
const SKY = {
  clear: {},
  cloudy: { wind: 0.05 },
  mist: { wind: 0.04 },
  rain: { rain: 0.28, roar: 0.2 },
  storm: { rain: 0.4, roar: 0.65, wind: 0.3 },
};

/* The koel, whose call every Malaysian has been woken by: two notes, going up, again and again. */
const koel = () => {
  const n = 3 + Math.floor(any(0, 3));
  for (let i = 0; i < n; i += 1) {
    const f = 780 + i * 55;
    tone(i * 0.95, f, 0.16, { f2: f * 1.12, v: 0.03, a: 0.04, to: wall });
    tone(i * 0.95 + 0.2, f * 1.2, 0.42, { f2: f * 1.62, v: 0.045, a: 0.12, to: wall });
  }
};
const bird = () => {
  const f = any(2300, 3700);
  const n = 2 + Math.floor(any(0, 4));
  const loud = any(0.008, 0.03);
  for (let i = 0; i < n; i += 1) tone(i * any(0.09, 0.13), f * any(0.94, 1.06), 0.08, { f2: f * any(1.15, 1.4), v: loud, a: 0.02, to: wall });
};
// the gecko on the wall
const cicak = () => {
  for (let i = 0; i < 6; i += 1) noise(i * 0.13, 2300, 0.03, { v: 0.1, q: 5, to: wall });
};
const thunder = (at) => {
  const near = Math.random();
  // the crack, for the ones that are close
  if (near > 0.45) {
    noise(at, 2600, 0.5, { f2: 300, v: 0.32 * near, type: 'lowpass', a: 0.01, to: wall });
    noise(at + 0.09, 1800, 0.35, { f2: 260, v: 0.26 * near, type: 'lowpass', a: 0.01, to: wall });
  }
  // and the roll, which comes from everywhere
  let t = at + 0.1;
  for (let i = 0; i < 7; i += 1) {
    noise(t, any(320, 620), any(1.3, 2.6), { f2: 90, v: any(0.35, 0.75) * (1 - i * 0.1), type: 'lowpass', q: 0.5, a: any(0.05, 0.3), to: wall });
    t += any(0.18, 0.55);
  }
  tone(at + 0.05, 62, 2.6, { f2: 34, v: 0.4, a: 0.1, to: wall });
};

let want = null;
let last = 0; // the last thunder
const roll = (wait) => {
  last = ctx.currentTime;
  thunder(wait);
};
// Light is faster than sound.
export const flash = () => want?.sky === 'storm' && roll(any(0.5, 1.6));

const now = () => {
  if (!want || document.hidden) return;
  const chance = (often, f) => Math.random() < often && f();
  const dry = want.sky !== 'rain' && want.sky !== 'storm';
  if (dry && want.phase !== 'night') {
    chance(0.26, bird);
    chance(0.035, koel);
  }
  if (dry && want.phase === 'night') chance(0.05, cicak);
  // where no lightning can be seen, the thunder still comes
  if (want.sky === 'storm' && ctx.currentTime - last > 13) roll(0);
};

let timer = 0;
let gone = 0;
export const air = (next) => {
  const first = !want;
  want = next;
  engine();
  const t = ctx.currentTime;
  clearTimeout(gone);
  if (next) {
    vol.connect(out);
    const { where, phase, sky, low } = next;
    if (first) last = t - 9;
    const dry = sky !== 'rain' && sky !== 'storm';
    Object.entries(beds).forEach(([name, set]) => {
      set(name === 'crickets' ? (dry ? { night: 0.05, dusk: 0.02 }[phase] ?? 0 : 0) : SKY[sky][name] ?? 0);
    });
    wall.frequency.setTargetAtTime(where === 'in' ? 750 : 18_000, t, 0.25);
    vol.gain.setTargetAtTime((where === 'in' ? 0.8 : 1) * (low ? 0.3 : 1), t, 0.4);
    timer ||= setInterval(now, 1000);
  } else {
    vol.gain.setTargetAtTime(0, t, 0.35);
    clearInterval(timer);
    timer = 0;
    // nothing is worked out for a street nobody hears
    gone = setTimeout(() => vol.disconnect(), 2500);
  }
};

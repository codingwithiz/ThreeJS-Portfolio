import { useLayoutEffect, useRef } from 'react';

import { calm } from './Scene.jsx';
import './iz.css';

const INK = 'var(--night)';
const SKIN = '#f6cda4';

/* Ing Zhen, drawn. (0, 0) is where the shirt meets the table, up is negative, and the head is 48 wide.
   A pose says where the hands, the head and the eyes are at time t (seconds). The drawing eases from one pose to the
   next, and the arms are hoses that reach whatever the hands do, so a new pose is one more function here. */
const REST = { lx: -22, ly: -6, rx: 22, ry: -6, le: 1, re: 1, hx: 0, hy: 0, hr: 0, by: 0, ex: 0, ey: 0, lid: 0, m: 4, cup: 0, rk: 0, sx: 92, sy: -150, sr: 0 };
const { sin, cos, PI } = Math;
const wave = (t, s) => sin((t / s) * 2 * PI);
/* 0 to 1 and back within a loop of `s` seconds: up from a to b, down from c to d (as shares of the loop) */
const step = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const hold = (t, s, a, b, c, d) => {
  const p = (t / s) % 1;
  return step((p - a) / (b - a)) * (1 - step((p - c) / (d - c)));
};

export const POSES = {
  type: (t) => ({ lx: -13, ly: -12 + 2.5 * wave(t, 0.34), rx: 13, ry: -12 + 2.5 * wave(t + 0.17, 0.31), ey: 1.6, ex: 1.2 * wave(t, 2.4), hy: 0.8 * wave(t, 1.3), hr: 1.5 * wave(t, 3.1), m: 3 }),
  kopi: (t) => {
    const up = hold(t, 5, 0.12, 0.3, 0.56, 0.72);
    const sip = hold(t, 5, 0.27, 0.33, 0.54, 0.6);
    return { lx: -20, ly: -5, rx: 24 - 15 * up, ry: -13 - 34 * up, cup: -26 * sip, lid: sip, hr: -5 * sip, hy: 1.4 * sip, m: 5.5 - 2 * sip };
  },
  eat: (t) => {
    const up = hold(t, 3.4, 0.1, 0.32, 0.5, 0.7);
    const bite = hold(t, 3.4, 0.36, 0.42, 0.8, 0.86);
    return { lx: -20, ly: -5, rx: 26 - 10 * up, ry: -8 - 38 * up, ex: 1.6 * (1 - up), ey: 2 * (1 - up), hr: 3 - 5 * up, hy: 1.2 * bite * Math.abs(wave(t, 0.5)), m: 3 + 3 * bite };
  },
  game: (t) => {
    const goal = hold(t, 7, 0.72, 0.76, 0.92, 0.97);
    return { lx: -20, ly: -30 - 24 * goal, rx: 20, ry: -30 - 24 * goal + 1.6 * wave(t, 0.26), ey: 1.9 - 2.4 * goal, ex: 1.4 * wave(t, 1.7), hr: 3 * wave(t, 2.3), hy: 1.6 * (1 - goal), by: -3 * goal, m: 2.5 + 6 * goal };
  },
  smash: (t) => {
    // the shuttle comes in, is hit halfway through the loop, and goes back the way it came
    const p = (t / 1.7) % 1;
    const far = Math.abs(p - 0.5) * 2;
    const hit = hold(t, 1.7, 0.36, 0.5, 0.56, 0.86);
    return { lx: -26, ly: -14 - 14 * hit, rx: 36 + 8 * hit, ry: -52 - 34 * hit, re: 0.4, rk: -34 + 62 * hit, sx: 68 + 46 * far, sy: -132 - 44 * far * (1.25 - far) - 8 * far, sr: p < 0.5 ? 60 : -120, ex: 2, ey: -1.4, hr: 5 - 6 * hit, by: -3 * hit, m: 4 + 3 * hit };
  },
  // the rally (pages/Rally.jsx): on the toes, and one swing
  ready: (t) => ({ lx: -28, ly: -20, rx: 38, ry: -54, re: 0.4, rk: -30, ey: 1, hr: 2, by: -3 * Math.abs(wave(t, 0.7)), m: 5 }),
  swing: (t) => {
    const hit = step(t / 0.12) * (1 - step((t - 0.24) / 0.3));
    return { lx: -28 - 8 * hit, ly: -20 - 12 * hit, rx: 38 + 8 * hit, ry: -54 - 34 * hit, re: 0.4, rk: -30 + 66 * hit, ey: 1 - 2 * hit, hr: 2 - 4 * hit, by: -14 * hit, m: 5 + 3 * hit };
  },
  read: (t) => {
    const p = (t / 3.2) % 1;
    return { lx: -25, ly: -24, rx: 25, ry: -24, ey: 1.8, ex: 2.2 * (p * 2 - 1), hr: 2 * wave(t, 6.4), hy: 1.5, m: 3.4 };
  },
  lift: (t) => {
    const up = hold(t, 2.6, 0.08, 0.4, 0.62, 0.94);
    return { lx: -39, ly: -44 - 82 * up, rx: 39, ry: -44 - 82 * up, le: -1, re: -1, by: -24 - 4 * up, ey: -1.2 * up, m: 1 + 4 * up, hr: 1.2 * wave(t, 0.21) * up };
  },
  music: (t) => ({ lx: -20, ly: -6, rx: 23, ry: -7 - 5 * Math.abs(wave(t, 1.4)), lid: 1, hr: 7 * wave(t, 1.4), hx: 2.5 * wave(t, 1.4), hy: -1.5 * Math.abs(cos((t / 1.4) * 2 * PI)), m: 6 }),
  wave: (t) => ({ lx: -20, ly: -6, rx: 58 + 9 * wave(t, 0.62), ry: -92 + 3 * Math.abs(wave(t, 0.62)), re: -0.7, hr: 4, hy: -1, m: 7 }),
  stretch: (t) => {
    const up = hold(t, 4, 0.05, 0.25, 0.7, 0.92);
    return { lx: -22 - 22 * up, ly: -6 - 106 * up, rx: 22 + 22 * up, ry: -6 - 110 * up, le: 1 - 2 * up, re: 1 - 2 * up, lid: up, by: -5 * up, hr: -5 * up, m: 4 - 9 * up };
  },
  cheer: (t) => ({ lx: -46 + 3 * wave(t, 0.7), ly: -112, rx: 46 + 3 * wave(t, 0.7), ry: -114, le: -1, re: -1, by: -7 * Math.abs(wave(t, 0.9)), hr: 3 * wave(t, 1.4), hy: -1, m: 9 }),
  fix: (t) => ({ lx: 34, ly: -30, rx: 66 + 4 * wave(t, 0.5), ry: -40 + 4 * cos((t / 0.5) * 2 * PI), ex: 2.4, ey: 0.8, hr: 5, hx: 3, m: 4.5 }),
  stand: (t) => ({ lx: -40, ly: -2, rx: 40, ry: -2, le: 0.8, re: 0.8, by: 0.8 * wave(t, 3), m: 6 }),
  peace: (t) => ({ lx: -40, ly: -4, le: 0.8, rx: 47, ry: -74, re: 0.6, hr: 7 + wave(t, 2.2), hx: 2, m: 8 }),
};

/* The hand's reach, as a curve that bows out at the elbow, and its first half, which is the sleeve. */
const arm = (side, x, y, bow) => {
  const [sx, sy] = [25 * side, -34];
  const [dx, dy] = [x - sx, y - sy];
  const len = Math.hypot(dx, dy) || 1;
  const b = Math.max(6, 30 - len * 0.22) * bow * side;
  const q = [(sx + x) / 2 + (dy / len) * b * -1 * Math.sign(dy || 1) * (dy > 0 ? -1 : 1), (sy + y) / 2 + Math.abs(dx / len) * Math.abs(b) * 0.7];
  const t = 0.46;
  const a1 = [sx + (q[0] - sx) * t, sy + (q[1] - sy) * t];
  const b1 = [q[0] + (x - q[0]) * t, q[1] + (y - q[1]) * t];
  const e = [a1[0] + (b1[0] - a1[0]) * t, a1[1] + (b1[1] - a1[1]) * t];
  const f = (n) => n.toFixed(2);
  return [`M${sx} ${sy}Q${f(q[0])} ${f(q[1])} ${f(x)} ${f(y)}`, `M${sx} ${sy}Q${f(a1[0])} ${f(a1[1])} ${f(e[0])} ${f(e[1])}`];
};

const paint = (el, v) => {
  const set = (k, a, b) => el[k].setAttribute(a, b);
  for (const [k, side, x, y, bow] of [
    ['l', -1, v.lx, v.ly, v.le],
    ['r', 1, v.rx, v.ry, v.re],
  ]) {
    const [all, sleeve] = arm(side, x, y, bow);
    set(k + '1', 'd', all);
    set(k + '2', 'd', all);
    set(k + '3', 'd', sleeve);
    set(k + '4', 'd', sleeve);
    set(k + 'h', 'transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
  }
  set('all', 'transform', `translate(0 ${v.by.toFixed(2)})`);
  set('head', 'transform', `translate(${v.hx.toFixed(2)} ${v.hy.toFixed(2)}) rotate(${v.hr.toFixed(2)} 0 -52)`);
  set('eyes', 'transform', `translate(${v.ex.toFixed(2)} ${v.ey.toFixed(2)})`);
  el.eyes.style.opacity = v.lid > 0.5 ? 0 : 1;
  el.lids.style.opacity = v.lid > 0.5 ? 1 : 0;
  // a yawn opens the mouth
  set('mouth', 'd', v.m < 0 ? `M-5 -65q5 ${(-v.m * 0.9).toFixed(2)} 10 0q-5 ${(v.m * 1.3).toFixed(2)} -10 0z` : `M-6 -65q6 ${v.m.toFixed(2)} 12 0`);
  set('mouth', 'fill', v.m < 0 ? '#7a2f2a' : 'none');
  set('cup', 'transform', `rotate(${v.cup.toFixed(1)})`);
  set('racket', 'transform', `rotate(${v.rk.toFixed(1)})`);
  set('shut', 'transform', `translate(${v.sx.toFixed(1)} ${v.sy.toFixed(1)}) rotate(${v.sr.toFixed(0)})`);
  set('phone', 'transform', `translate(0 ${((v.ly + v.ry) / 2).toFixed(2)})`);
  set('bar', 'transform', `translate(${((v.lx + v.rx) / 2).toFixed(2)} ${((v.ly + v.ry) / 2).toFixed(2)})`);
};

const KEYS = Object.keys(REST);
const AT = 1.6; // the moment of a pose that is drawn when nothing may move

const Iz = ({ pose = 'type', x = 0, y = 0, s = 1, legs = false, music = false }) => {
  const root = useRef(null);
  const el = useRef({});
  const now = useRef(null);
  const at = (k) => (n) => {
    el.current[k] = n;
  };

  // A layout effect, so that the last frame is cancelled before React takes the drawing away.
  useLayoutEffect(() => {
    const scene = root.current.closest('.scene');
    const f = POSES[pose];
    const goal = (t) => {
      const g = { ...REST, ...f(t) };
      if (music) g.hr += 5 * wave(t, 1.4);
      return g;
    };
    const first = now.current === null;
    now.current ??= goal(AT);
    if (first || calm()) {
      now.current = goal(AT);
      paint(el.current, now.current);
    }
    if (calm()) return undefined;
    let raf;
    let last;
    let t = 0;
    const gap = window.matchMedia('(hover: hover)').matches ? 0 : 30; // about 30 pictures a second is plenty on a phone
    const tick = (ms) => {
      raf = requestAnimationFrame(tick);
      if (ms - last < gap) return;
      const dt = Math.min((ms - (last ?? ms)) / 1000, 0.05);
      last = ms;
      if (!scene.classList.contains('live')) return; // off screen, or motion is paused
      t += dt;
      const g = goal(t);
      const k = 1 - Math.exp(-dt * (t < 0.6 ? 9 : 22));
      const v = now.current;
      KEYS.forEach((key) => (v[key] += (g[key] - v[key]) * k));
      paint(el.current, v);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pose, music]);

  return (
    <g ref={root} transform={`translate(${x} ${y}) scale(${s})`} className={`iz iz-${pose} ${music ? 'iz-phones' : ''}`} stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {legs && (
        <>
          <path d="M-24-14h48l3 92H6L0 14l-6 64h-21z" fill="#3b3f55" />
          <path d="M-31 88c0-9 8-12 24-12v12zM31 88c0-9-8-12-24-12v12z" fill="#fff7e6" />
        </>
      )}
      <g ref={at('all')}>
        {!legs && <path d="M-28 8h56v54h-56z" fill="#3b3f55" />}
        <path d="M-30 16v-40c0-14 10-21 20-22h20c10 1 20 8 20 22v40z" fill="#24306f" />
        <path d="M-13-46l13 20 13-20-4-8H-9z" fill="#cfe0ff" />
        <path d="M-7-60H7v12c-4 6-10 6-14 0z" fill="#e9b288" strokeWidth="2" />
        <g ref={at('head')}>
          {/* ears */}
          <path d="M-24-80c-7-3-8 11 0 12M24-80c7-3 8 11 0 12" fill="#eebb8f" strokeWidth="2" />
          <path d="M-24-84c0-22 10-32 24-32s24 10 24 32c0 20-11 32-24 32s-24-12-24-32z" fill={SKIN} />
          <path d="M-25-76c-9-32 4-52 27-52 22 0 34 18 26 50-3-2-4-8-5-16-6-2-12-6-15-12-6 10-18 14-28 14-2 6-3 12-5 16z" fill={INK} />
          <path d="M-13-119c6-4 14-5 21-2" fill="none" stroke="#4a4550" strokeWidth="2.5" />
          <g className="iz-band">
            <path d="M-24-93c14-7 34-7 48 0l1-8c-15-8-35-8-50 0z" fill="#e8412f" strokeWidth="2" />
          </g>
          <g fill="none" strokeWidth="2">
            <circle cx="-10" cy="-79" r="7.5" />
            <circle cx="10" cy="-79" r="7.5" />
            <path d="M-2.5-80h5" />
          </g>
          <g ref={at('eyes')}>
            <g className="iz-blink" fill={INK} stroke="none">
              <circle cx="-9.7" cy="-78.5" r="2.4" />
              <circle cx="9.7" cy="-78.5" r="2.4" />
            </g>
          </g>
          <path ref={at('lids')} d="M-14-79q4 4 8 0M6-79q4 4 8 0" fill="none" strokeWidth="2.2" />
          <path ref={at('mouth')} fill="none" strokeWidth="2.2" />
          <g className="iz-cans">
            <path d="M-27-82c-3-60 57-60 54 0" fill="none" strokeWidth="8" />
            <path d="M-27-82c-3-60 57-60 54 0" fill="none" stroke="var(--amber)" strokeWidth="3.5" />
            <path d="M-34-90h8v24h-8c-6 0-6-24 0-24zM34-90h-8v24h8c6 0 6-24 0-24z" fill="var(--amber)" />
          </g>
          <path className="iz-sweat" d="M31-104c4 6 4 9 0 9s-4-3 0-9z" fill="#8ee3f5" strokeWidth="1.6" />
        </g>
        {/* the bar goes behind the hands, the book too */}
        <g ref={at('bar')} className="iz-p iz-bar">
          <path d="M-74 0H74" strokeWidth="7" />
          <path d="M-74 0H74" stroke="#c8ccd6" strokeWidth="2.6" />
          <path d="M-66-22h11v44h-11zM55-22h11v44H55z" fill="var(--clay)" />
          <path d="M-78-14h11v28h-11zM67-14h11v28H67z" fill="var(--amber)" />
        </g>
        <g ref={at('phone')} className="iz-p iz-phone">
          <path d="M-23-12h46v24h-46z" fill="var(--sage)" />
          <circle cx="-16" cy="-5" r="3" fill="#fff" strokeWidth="1.8" />
        </g>
        <g ref={at('shut')} className="iz-p iz-shut">
          <path d="M0-3l-6-14h12z" fill="#fff" strokeWidth="2" />
          <path d="M-2-5l-1-11M2-5l1-11" strokeWidth="1.4" />
          <circle r="4" fill="var(--clay)" strokeWidth="2" />
        </g>
        {['l', 'r'].map((k) => (
          <g key={k} fill="none">
            <path ref={at(k + '1')} strokeWidth="16" />
            <path ref={at(k + '2')} stroke={SKIN} strokeWidth="11" />
            <path ref={at(k + '3')} strokeWidth="21" />
            <path ref={at(k + '4')} stroke="#24306f" strokeWidth="16" />
          </g>
        ))}
        <g className="iz-p iz-book">
          <path d="M-31-54c10-5 23-5 31 0 8-5 21-5 31 0v37c-10-5-23-5-31 0-8-5-21-5-31 0z" fill="var(--clay)" />
          <path d="M0-54v37" strokeWidth="2" />
          <path d="M8-45h15M8-38h10" stroke="#fff7e6" />
          <path d="M-22-44h12v12h-12z" fill="var(--amber)" strokeWidth="2" />
          <path className="iz-page" d="M0-54c8-5 18-6 27-3l-2-5c-8-2-18-1-25 3z" fill="#fff7e6" strokeWidth="2" />
        </g>
        <g ref={at('lh')}>
          <circle r="7.5" fill={SKIN} />
        </g>
        <g ref={at('rh')}>
          <g className="iz-p iz-cup">
            <g ref={at('cup')}>
              <path d="M-17-16h24v13c0 7-5 10-12 10s-12-3-12-10z" fill="#fff" />
              <path d="M-16-9c7 3 15 3 22 0" fill="none" stroke="#2f8f66" strokeWidth="2.4" />
              <ellipse cx="-5" cy="-16" rx="12" ry="3.2" fill="#6b3518" strokeWidth="2" />
              <path className="iz-steam" d="M-9-23c-3-4 3-6 0-10M-1-23c-3-4 3-6 0-10" fill="none" stroke="#fff" strokeWidth="3" />
            </g>
          </g>
          <g className="iz-p iz-sticks">
            <path d="M-2 2l-20-14M2-3l-22-11" strokeWidth="5" />
            <path d="M-2 2l-20-14M2-3l-22-11" stroke="#c98243" strokeWidth="2" />
            <path d="M-29-19c4-6 13-4 13 2s-13 7-13-2z" fill="#fff7e6" strokeWidth="2" />
          </g>
          <g className="iz-p iz-racket">
            <g ref={at('racket')}>
              <path d="M0 6v-40" strokeWidth="6" />
              <path d="M0 6v-40" stroke="var(--clay)" strokeWidth="2.4" />
              <ellipse cx="0" cy="-52" rx="14" ry="19" fill="#fff" fillOpacity=".55" strokeWidth="6" />
              <path d="M-7-66v28M0-70v36M7-66v28M-12-60h24M-13-52h26M-12-44h24" strokeWidth="1" />
              <ellipse cx="0" cy="-52" rx="14" ry="19" stroke="var(--clay)" strokeWidth="2.4" fill="none" />
            </g>
          </g>
          <g className="iz-p iz-tool">
            <path d="M0 0l20 6" strokeWidth="8" />
            <path d="M0 0l20 6" stroke="var(--amber)" strokeWidth="3.5" />
            <path d="M20 6l12 3.6" strokeWidth="4" />
          </g>
          <circle r="7.5" fill={SKIN} />
          <path className="iz-p iz-v" d="M-2-5l-5-13M3-6l4-13" fill="none" strokeWidth="8" />
          <path className="iz-p iz-v" d="M-2-5l-5-13M3-6l4-13" fill="none" stroke={SKIN} strokeWidth="4" />
        </g>
      </g>
      <g className="iz-notes" fill={INK} strokeWidth="2">
        <g>
          <ellipse cx="-46" cy="-104" rx="5" ry="4" />
          <path d="M-41-104v-18l11 4v7" fill="none" />
        </g>
        <g>
          <ellipse cx="44" cy="-112" rx="5" ry="4" />
          <path d="M49-112v-19" fill="none" />
        </g>
        <g>
          <ellipse cx="-34" cy="-132" rx="4" ry="3.2" />
          <path d="M-30-132v-16l9 3" fill="none" />
        </g>
      </g>
    </g>
  );
};

export default Iz;

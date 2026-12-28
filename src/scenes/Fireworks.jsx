import { useEffect, useRef } from 'react';

import { calm } from './Scene.jsx';

const COLOURS = ['#ffd23f', '#ff6b3d', '#3ddc97', '#8ee3f5', '#f7a8d8', '#b9a5ff', '#fff7e6'];
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/* Fireworks, drawn on a canvas that only works while something is in the air. Put it in a Scene, in front of the sky and
   behind the towers. `auto` sends one up every second or two while the scene is live. `sky` is a ref that gets
   burst(x, y), with x and y from 0 to 1. */
const Fireworks = ({ auto = false, sky }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const scene = el.closest('.scene');
    const c = el.getContext('2d');
    const k = Math.min(window.devicePixelRatio, 1.5);
    let up = []; // rockets on their way
    let bits = []; // what they turned into
    let raf = 0;
    let last = 0;

    const size = new ResizeObserver(() => {
      el.width = el.clientWidth * k;
      el.height = el.clientHeight * k;
    });
    size.observe(el);

    const open = (x, y) => {
      const two = [pick(COLOURS), pick(COLOURS)];
      const n = 44;
      const r = Math.min(el.height, el.width) * (0.42 + Math.random() * 0.2);
      for (let i = 0; i < n; i += 1) {
        const a = (i / n) * 2 * Math.PI + Math.random() * 0.1;
        const v = r * (i % 3 ? 0.9 + Math.random() * 0.15 : 0.5);
        bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, d: 1.1 + Math.random() * 0.7, c: two[i % 2] });
      }
    };
    const tick = (ms) => {
      const dt = Math.min((ms - (last || ms)) / 1000, 0.05);
      last = ms;
      c.clearRect(0, 0, el.width, el.height);
      c.lineCap = 'round';
      up = up.filter((r) => {
        r.t += dt / 0.55;
        if (r.t >= 1) {
          open(r.x, r.y);
          return false;
        }
        const y = el.height + (r.y - el.height) * (1 - (1 - r.t) ** 2);
        c.globalAlpha = 0.8;
        c.strokeStyle = '#ffe3a1';
        c.lineWidth = 2 * k;
        c.beginPath();
        c.moveTo(r.x, y + 16 * k * (1 - r.t));
        c.lineTo(r.x, y);
        c.stroke();
        return true;
      });
      bits = bits.filter((b) => {
        b.t += dt;
        const slow = Math.exp(-2.6 * dt);
        b.vx *= slow;
        b.vy = b.vy * slow + 46 * k * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        const left = 1 - b.t / b.d;
        if (left <= 0) return false;
        c.globalAlpha = Math.min(1, left * 1.6);
        c.strokeStyle = b.c;
        c.lineWidth = 3.4 * k * (0.35 + left * 0.65);
        c.beginPath();
        c.moveTo(b.x - b.vx * 0.11, b.y - b.vy * 0.11);
        c.lineTo(b.x, b.y);
        c.stroke();
        return true;
      });
      if (up.length || bits.length) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        last = 0;
        c.clearRect(0, 0, el.width, el.height);
      }
    };
    const burst = (x, y) => {
      const at = { x: x * el.width, y: y * el.height, t: 0 };
      if (calm()) {
        // one still picture of it, for a moment
        open(at.x, at.y);
        bits.forEach((b) => {
          c.strokeStyle = b.c;
          c.lineWidth = 2 * k;
          c.beginPath();
          c.moveTo(b.x + b.vx * 0.12, b.y + b.vy * 0.12);
          c.lineTo(b.x + b.vx * 0.34, b.y + b.vy * 0.34);
          c.stroke();
        });
        bits = [];
        setTimeout(() => c.clearRect(0, 0, el.width, el.height), 1500);
        return;
      }
      if (up.length > 6) return;
      up.push(at);
      raf ||= requestAnimationFrame(tick);
    };
    if (sky) sky.current = burst;

    let next;
    const again = () => {
      if (scene.classList.contains('live') && !document.hidden) burst(0.06 + Math.random() * 0.88, 0.1 + Math.random() * 0.24);
      next = setTimeout(again, 700 + Math.random() * 1300);
    };
    if (auto && !calm()) next = setTimeout(again, 900);
    return () => {
      clearTimeout(next);
      cancelAnimationFrame(raf);
      size.disconnect();
    };
  }, [auto, sky]);

  return <canvas ref={ref} className="fw" aria-hidden="true" />;
};

export default Fireworks;

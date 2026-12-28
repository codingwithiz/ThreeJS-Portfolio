import { useEffect, useRef, useState } from 'react';

import { usePhase } from './phase.js';
import { useStill } from './still.js';
import { useWeather } from './weather.js';
import { useAir } from '../sound/air.js';
import './scene.css';

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* A drawing made of layers that share one set of coordinates. `view` is [x, y, width, height], and it fills the box like
   object-fit: cover. scene.css turns the same numbers into --u, the length of one drawing unit, so real links and
   buttons (Spot) can sit exactly on top of what they belong to. `light` fixes the hour: day, dusk or night. `air` is where the
   weather is heard from: 'out' on the street, or 'in' a room, through the walls. */
const Scene = ({ view, light, air, className = '', children, ...rest }) => {
  const ref = useRef(null);
  const clock = usePhase();
  const phase = light ?? clock.phase;
  const { sky, wet } = useWeather();
  const still = useStill();
  const [seen, setSeen] = useState(calm);
  const [live, setLive] = useState(false);
  const [x, y, w, h] = view;
  useAir(live ? air : null, phase, sky);

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    let on = false;
    const scroll = () => {
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.setProperty('--sy', Math.max(-1, Math.min(1, p)).toFixed(3));
      });
    };
    // Loops only run while the drawing is on screen.
    const io = new IntersectionObserver(
      ([e]) => {
        on = e.isIntersecting;
        setLive(on);
        if (e.intersectionRatio > 0.25) setSeen(true);
      },
      { threshold: [0, 0.3] },
    );
    io.observe(el);
    const move = (e) => {
      if (!on || e.pointerType !== 'mouse' || calm()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    };
    const onScroll = () => on && scroll();
    // A phone scrolls more smoothly when the layers stay put.
    const mouse = window.matchMedia('(hover: hover)').matches && !calm();
    if (mouse) window.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointermove', move);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`scene ${phase} w-${sky} ${wet ? 'wet' : ''} ${seen ? 'seen' : ''} ${live && !still && !calm() ? 'live' : ''} ${className}`}
      style={{ '--vw': w, '--vh': h, '--cx': x + w / 2, '--cy': y + h / 2 }}
      {...rest}
    >
      {typeof children === 'function' ? children(view.join(' ')) : children}
    </div>
  );
};

/* One layer. `depth` is how many pixels it shifts as the pointer crosses the scene. */
export const Layer = ({ box, depth = 0, className = '', children }) => (
  <svg
    className={`ly ${className}`}
    viewBox={box}
    preserveAspectRatio="xMidYMid slice"
    style={{ '--d': depth }}
    strokeLinejoin="round"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

/* A real element placed in drawing units. */
export const Spot = ({ as: As = 'button', at: [x, y, w, h], depth = 0, className = '', ...rest }) => (
  <As
    className={`spot ${className}`}
    style={{ '--x': x, '--y': y, '--w': w, '--h': h, '--d': depth }}
    {...(As === 'button' ? { type: 'button' } : {})}
    {...rest}
  />
);

export default Scene;

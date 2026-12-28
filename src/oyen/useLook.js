import { useEffect } from 'react';

import { calm } from '../scenes/Scene.jsx';

/* The cat's eyes follow the pointer. */
const useLook = (ref) => {
  useEffect(() => {
    if (calm()) return undefined;
    let raf = 0;
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height * 0.4);
        const d = Math.max(140, Math.hypot(x, y));
        el.style.setProperty('--ex', (x / d).toFixed(2));
        el.style.setProperty('--ey', (y / d).toFixed(2));
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
    };
  }, [ref]);
};

export default useLook;

import { useCallback, useEffect, useState } from 'react';

import { calm } from './Scene.jsx';
import { useStill } from './still.js';

/* What Ing Zhen is up to: something from `list`, at random, and something else after a while. The first one is always the
   first in the list. Returns [pose, next, setPose]; next() says what it picked. Nothing changes by itself while motion is
   paused. */
export const usePastime = (list, every = 8000) => {
  const [pose, setPose] = useState(list[0]);
  const still = useStill();
  const next = useCallback(() => {
    const others = list.filter((p) => p !== pose);
    const p = others[Math.floor(Math.random() * others.length)];
    setPose(p);
    return p;
  }, [list, pose]);

  useEffect(() => {
    if (still || calm()) return undefined;
    const t = setTimeout(next, every);
    return () => clearTimeout(t);
  }, [still, every, next]);

  return [pose, next, setPose];
};

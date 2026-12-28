import { useCallback, useEffect, useRef, useState } from 'react';

import { start } from './music.js';
import { isAwake, remember, remembered, whenAwake } from './sound.js';

/* The music of a story. Opening a story is asking for it, so unlike the street it plays without being turned on first, except
   for somebody who has turned sound off before. The browser holds it back until the first press. */
const KEY = 'iz-music';
export const useMusic = ({ card, tune, next, held, resting }) => {
  const [on, setOn] = useState(() => (remembered(KEY) ?? remembered('iz-sound')) !== '0');
  const [awake, setAwake] = useState(isAwake);
  const band = useRef(null);
  const woke = useRef(0);

  useEffect(
    () =>
      whenAwake(() => {
        if (!isAwake()) return;
        woke.current = performance.now();
        setAwake(true);
      }),
    [],
  );
  useEffect(() => {
    if (!on || !awake) return undefined;
    band.current = start();
    return () => {
      band.current.stop();
      band.current = null;
    };
  }, [on, awake]);
  useEffect(() => band.current?.turn(card, tune, next), [card, tune, next, on, awake]);
  useEffect(() => band.current?.hold(held), [held, on, awake]);
  useEffect(() => band.current?.rest(resting), [resting, on, awake]);

  const toggle = useCallback(() => {
    // the press that woke the browser has already started it
    if (on && performance.now() - woke.current < 600) return;
    remember(KEY, !on);
    setOn(!on);
  }, [on]);
  return { on, waiting: on && !awake, toggle };
};

import { useEffect, useRef } from 'react';

import { useRadio } from './radio.js';
import { useSound, whenAwake } from './sound.js';

/* What the street sounds like when nobody presses anything: rain, thunder, birds by day and crickets at night. Every drawing
   on screen says where it is, and the loudest one wins: being outside counts before being in a room. The sounds themselves
   (ambience.js) are only loaded when the visitor has turned sound on. */
const places = new Map();
let load;
let wait = 0;
let hush = () => {};

const tell = () => {
  clearTimeout(wait);
  // A turn of the sky takes a place away and puts it back in one go, so wait for both.
  wait = setTimeout(() => {
    const all = [...places.values()];
    const want = all.find((p) => p.where === 'out') ?? all[0] ?? null;
    hush();
    if (!want) load?.then((m) => m.air(null));
    else
      hush = whenAwake(() => {
        load ??= import('./ambience.js');
        load.then((m) => places.size && m.air(want));
      });
  }, 60);
};

export const useAir = (where, phase, sky) => {
  const me = useRef();
  const on = useSound();
  const low = useRadio() === 'playing';
  useEffect(() => {
    if (!where || !on) return undefined;
    places.set(me, { where, phase, sky, low });
    tell();
    return () => {
      places.delete(me);
      tell();
    };
  }, [where, phase, sky, on, low]);
};

/* Lightning, seen on the street */
export const flash = () => places.size && load?.then((m) => m.flash());

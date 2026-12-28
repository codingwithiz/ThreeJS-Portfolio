import { useSyncExternalStore } from 'react';

/* The light on the street. It follows the clock in Kuala Lumpur until the visitor turns the clock on the shop. */
export const PHASES = ['day', 'dusk', 'night'];

const klMinutes = () => {
  const [h, m] = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kuala_Lumpur',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
    .format(new Date())
    .split(':')
    .map(Number);
  return h * 60 + m;
};
const at = (min) => {
  if ((min >= 390 && min < 450) || (min >= 1080 && min < 1185)) return 'dusk'; // 6:30 to 7:30, 18:00 to 19:45
  return min >= 450 && min < 1080 ? 'day' : 'night';
};
const HOUR = { day: 12 * 60 + 10, dusk: 18 * 60 + 50, night: 21 * 60 + 25 };

let chosen = null;
const subs = new Set();
const tell = () => subs.forEach((f) => f());
const subscribe = (f) => {
  subs.add(f);
  const t = setInterval(tell, 30_000);
  return () => {
    subs.delete(f);
    clearInterval(t);
  };
};

export const resetPhase = () => {
  chosen = null;
  tell();
};

export const usePhase = () => {
  const min = useSyncExternalStore(subscribe, () => (chosen ? HOUR[chosen] : klMinutes()));
  const phase = chosen ?? at(min);
  const next = PHASES[(PHASES.indexOf(phase) + 1) % 3];
  const turn = () => {
    chosen = next === at(klMinutes()) ? null : next;
    tell();
  };
  return { phase, next, min, live: !chosen, turn };
};

/* The rules of the rally, without any drawing. The shuttle flies at the visitor in `T` seconds, and a press counts by how
   far it is from the moment it arrives. All times are in seconds, all places in the drawing's units. */
export const LENGTH = 20;
const PERFECT = 0.075;
const GOOD = 0.175;

/* It gets faster as the clock runs down. */
export const flightTime = (elapsed) => 1.3 - 0.55 * Math.min(1, elapsed / LENGTH);

/* `off` is the press minus the arrival: negative is early. */
export const judge = (off) => {
  const d = Math.abs(off);
  if (d <= PERFECT) return { points: 2, word: 'Perfect' };
  if (d <= GOOD) return { points: 1, word: 'Good' };
  return { points: 0, word: off < 0 ? 'Too early' : 'Too late' };
};
/* after this there is no saving it */
export const gone = (off) => off > GOOD;
/* A press long before the shuttle is near is a slip of the finger, not a swing. */
export const counts = (off, T) => off > -T * 0.55;

const between = (a, b) => a + (b - a) * Math.random();
export const nextTarget = () => ({ x: between(385, 615), y: between(640, 720) });
export const nextStand = () => between(400, 600);

/* where the shuttle is at p (0 to 1) of a flight, and how large it looks */
export const place = (from, to, p, high) => ({
  x: from.x + (to.x - from.x) * p,
  y: from.y + (to.y - from.y) * p - high * 4 * p * (1 - p),
  s: from.s + (to.s - from.s) * p * p ** 0.4,
});

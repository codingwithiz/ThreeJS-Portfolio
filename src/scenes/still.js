import { useSyncExternalStore } from 'react';

/* One switch for everything that moves by itself. It is remembered for the visit. */
const KEY = 'iz-still';
const read = () => {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};
let still = read();
const subs = new Set();
const subscribe = (f) => {
  subs.add(f);
  return () => subs.delete(f);
};

export const toggleStill = () => {
  still = !still;
  try {
    sessionStorage.setItem(KEY, still ? '1' : '0');
  } catch {
    // Private windows may refuse storage; the switch still works on this page.
  }
  subs.forEach((f) => f());
};
export const useStill = () => useSyncExternalStore(subscribe, () => still);

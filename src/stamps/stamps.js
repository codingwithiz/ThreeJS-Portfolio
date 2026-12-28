import { useSyncExternalStore } from 'react';

import { play } from '../sound/sound.js';

/* The kopitiam's stamp card: one stamp for each thing worth seeing. A full card opens the roof (pages/Roof.jsx). It is kept
   on the visitor's own device and never sent anywhere. */
export const STAMPS = [
  { id: 'work', name: 'Work', how: 'Walk into the workshop', to: '/work' },
  { id: 'demo', name: 'Demo', how: 'Watch a project’s demo open', to: '/work/maxis-agents#demo' },
  { id: 'writing', name: 'Writing', how: 'Walk into the press room', to: '/blog' },
  { id: 'about', name: 'About', how: 'Walk into the photo studio', to: '/about' },
  { id: 'kopi', name: 'Kopitiam', how: 'Open something on the table', to: '/#things' },
  { id: 'oyen', name: 'Oyen', how: 'Talk to the orange cat', to: '/' },
];

const KEY = 'iz-stamps';
const read = () => {
  try {
    const ids = JSON.parse(localStorage.getItem(KEY));
    return STAMPS.filter((s) => ids?.includes(s.id)).map((s) => s.id);
  } catch {
    return [];
  }
};
// `fresh` is the stamp that has just been given, until it has been shown.
let state = { got: read(), fresh: null, open: false };
const subs = new Set();
const subscribe = (f) => {
  subs.add(f);
  return () => subs.delete(f);
};
const set = (change) => {
  state = { ...state, ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify(state.got));
  } catch {
    // Private windows may refuse storage; the card still fills up during this visit.
  }
  subs.forEach((f) => f());
};

export const useStamps = () => {
  const s = useSyncExternalStore(subscribe, () => state);
  return { ...s, full: s.got.length === STAMPS.length };
};
export const stamp = (id) => {
  if (!state.got.includes(id)) set({ got: [...state.got, id], fresh: id });
};
export const shown = () => set({ fresh: null });
export const openCard = () => {
  play('page');
  set({ open: true, fresh: null });
};
export const closeCard = () => set({ open: false });
export const emptyCard = () => set({ got: [], fresh: null });

/* The pages that give a stamp just for walking in. */
export const stampFor = (path) => {
  if (path === '/work') stamp('work');
  if (path.startsWith('/blog')) stamp('writing');
  if (path === '/about') stamp('about');
};

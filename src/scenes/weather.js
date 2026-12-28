import { useSyncExternalStore } from 'react';

/* The sky over the street: clear, cloudy, mist, rain or storm. It is the real one over Kuala Lumpur (api/weather.js) until
   the visitor takes an umbrella from the stand by the door. When the weather cannot be read, the street stays dry and says
   nothing about it. */
const SKIES = ['clear', 'cloudy', 'mist', 'rain', 'storm'];
// what the bar over the street calls it: by hand, and when it is really so
const WORDS = { clear: 'dry', cloudy: 'clouds', mist: 'mist', rain: 'rain', storm: 'storm' };
const NOW = { cloudy: 'cloudy', mist: 'misty', rain: 'raining', storm: 'storm' };
const TEN_MINUTES = 600_000;

// ?weather=storm opens the street in a storm
const asked = new URLSearchParams(window.location.search).get('weather');
let state = { real: null, temp: null, chosen: SKIES.includes(asked) ? asked : null };
const subs = new Set();
const set = (change) => {
  state = { ...state, ...change };
  subs.forEach((f) => f());
};

const look = async () => {
  if (document.hidden) return;
  try {
    const { sky, temp } = await (await fetch('/api/weather')).json();
    if (SKIES.includes(sky)) set({ real: sky, temp });
  } catch {
    // no weather today
  }
};
let started = false;
const subscribe = (f) => {
  subs.add(f);
  if (!started) {
    started = true;
    // after the page has settled, and then every ten minutes
    setTimeout(look, 1200);
    setInterval(look, TEN_MINUTES);
  }
  return () => subs.delete(f);
};

const isWet = (sky) => sky === 'rain' || sky === 'storm';
export const resetWeather = () => set({ chosen: null });

export const useWeather = () => {
  const { real, temp, chosen } = useSyncExternalStore(subscribe, () => state);
  const sky = chosen ?? real ?? 'clear';
  const wet = isWet(sky);
  return {
    sky,
    wet,
    temp,
    live: !chosen,
    known: real !== null,
    word: WORDS[sky],
    now: NOW[sky],
    // rain or no rain. Back to what it really is where that is the same.
    turn: () => set({ chosen: isWet(real) === !wet ? null : wet ? 'clear' : 'rain' }),
  };
};

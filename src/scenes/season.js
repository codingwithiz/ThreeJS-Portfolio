import { useSyncExternalStore } from 'react';

/* What the street is dressed for. It follows the date in Kuala Lumpur until the visitor turns the calendar on the kopitiam's
   wall. Each festival is a day in the year and how long before and after it the decorations hang. The drawings are in
   Festive.jsx, under the same names. */
const DAY = 86_400_000;
const utc = (y, md) => Date.UTC(y, Number(md.slice(0, 2)) - 1, Number(md.slice(3)));
const reader = (cal) => {
  const f = new Intl.DateTimeFormat(`en-u-ca-${cal}`, { timeZone: 'UTC', day: 'numeric', month: 'numeric' });
  return (t) => {
    const p = Object.fromEntries(f.formatToParts(t).map((x) => [x.type, x.value]));
    return `${p.month}/${p.day}`;
  };
};
const find = (from, to, ok) => {
  for (let t = from; t <= to; t += DAY) if (ok(t)) return t;
  return null;
};

/* The holidays that move, worked out from the browser's own lunar calendars. A date the government has published wins,
   because the browser can be a day out: in 2027 the new moon comes minutes before midnight. */
const PUBLISHED = { 2027: { cny: '02-06', raya: '03-10', deepavali: '10-28' } };
const moves = {
  cny: (y) => {
    const is = reader('chinese');
    return find(utc(y, '01-20'), utc(y, '02-22'), (t) => is(t) === '1/1');
  },
  raya: (y) => {
    const is = reader('islamic-civil');
    return find(utc(y, '01-01'), utc(y, '12-31'), (t) => is(t) === '10/1');
  },
  // the day before the new moon between mid October and mid November
  deepavali: (y) => {
    const is = reader('chinese');
    return find(utc(y, '10-18'), utc(y, '11-16'), (t) => is(t).endsWith('/1')) - DAY;
  },
};
const moving = (id) => (y) => (PUBLISHED[y]?.[id] ? utc(y, PUBLISHED[y][id]) : moves[id](y));
const fixed = (md) => (y) => utc(y, md);

export const SEASONS = [
  { id: 'newyear', name: 'New Year', on: fixed('01-01'), before: 2, after: 1 },
  { id: 'cny', name: 'Chinese New Year', on: moving('cny'), before: 21, after: 14 },
  { id: 'raya', name: 'Hari Raya', on: moving('raya'), before: 9, after: 14 },
  { id: 'merdeka', name: 'Merdeka', on: fixed('08-31'), before: 15, after: 16 },
  { id: 'deepavali', name: 'Deepavali', on: moving('deepavali'), before: 10, after: 3 },
  { id: 'christmas', name: 'Christmas', on: fixed('12-25'), before: 15, after: 4 },
];
const PLAIN = { id: null, name: 'an ordinary day' };

const klToday = () => Math.floor((Date.now() + 8 * 3_600_000) / DAY) * DAY;

/* The next time each festival comes around, soonest first. One that is still up counts as the next. */
export const coming = (today) => {
  const year = new Date(today).getUTCFullYear();
  return SEASONS.map((s) => {
    const day = [year, year + 1].map(s.on).find((d) => d + s.after * DAY >= today);
    return { ...s, day };
  }).sort((a, b) => a.day - b.day);
};

// The list is only worked out once a day.
let made;
const year = () => {
  const today = klToday();
  if (made?.today !== today) {
    const list = coming(today);
    const up = list.filter((s) => s.day - s.before * DAY <= today).sort((a, b) => Math.abs(a.day - today) - Math.abs(b.day - today));
    const now = up[0] ?? PLAIN;
    made = { today, now, round: [now, ...list.filter((s) => s !== now), ...(now === PLAIN ? [] : [PLAIN])] };
  }
  return made;
};

// ?festival=raya opens the street dressed for it
const asked = new URLSearchParams(window.location.search).get('festival');
let chosen = SEASONS.some((s) => s.id === asked) ? asked : undefined;
const subs = new Set();
const subscribe = (f) => {
  subs.add(f);
  return () => subs.delete(f);
};
const choose = (id) => {
  chosen = id;
  subs.forEach((f) => f());
};
export const resetSeason = () => choose(undefined);

export const useSeason = () => {
  useSyncExternalStore(subscribe, () => chosen);
  const { today, now, round } = year();
  const live = chosen === undefined;
  const at = live ? 0 : round.findIndex((s) => s.id === chosen);
  const next = round[(at + 1) % round.length];
  return {
    season: round[at].id,
    name: round[at].name,
    live,
    // what the calendar on the wall shows
    date: new Date(live ? today : round[at].day ?? today),
    next,
    turn: () => choose(next === now ? undefined : next.id),
  };
};

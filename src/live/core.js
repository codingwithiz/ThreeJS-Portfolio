import { $$, T, flush, dispose } from './util.js';

/* The demo engine. A project's demo is { build, run, reset }, registered by its own file, which only loads on that
   project's page. One demo is open at a time; scenes/Stall.jsx draws what stands around it. */
const LOAD = {
  maxis: () => import('./maxis.js'),
  iz: () => import('./iz.js'),
  crux: () => import('./crux.js'),
  bina: () => import('./bina.js'),
  flood: () => import('./flood.js'),
  niaga: () => import('./niaga.js'),
  akar: () => import('./akar.js'),
};
export const MACH = {};
let CUR = null; // the demo that is running
let down = Promise.resolve(); // the last page may still be letting go of a running demo

export function defMachine(id, def) {
  MACH[id] = { id, busy: false, ...def };
}

function own(m, fn) {
  m.busy = true;
  CUR = m;
  m.onBusy(true);
  m.promise = (async () => {
    try {
      await fn();
    } catch (e) {
      console.error(e);
      m.api.say('This demo hit an error: ' + e.message);
    } finally {
      m.busy = false;
      T.turbo = false;
      CUR = null;
      m.onBusy(false);
    }
  })();
  return m.promise;
}

/* Jumps to the end of whatever is running. */
export function skip() {
  if (!CUR) return Promise.resolve();
  T.turbo = true;
  flush();
  return CUR.promise;
}

export async function run(id) {
  const m = MACH[id];
  if (m.busy) return m.promise;
  return own(m, async () => {
    if (m.reset) await m.reset(m.api);
    await m.run(m.api);
  });
}

/* Builds a demo inside `board`. Rejects when its code does not load or does not build. */
export async function open(id, board, { say, onBusy, signal }) {
  await Promise.all([down, LOAD[id](), import('./mach.css')]);
  if (signal.aborted) return false;
  const m = MACH[id];
  m.onBusy = onBusy;
  m.api = {
    board,
    say,
    // something the visitor pressed: it ends any run in progress first, then owns the demo until it finishes
    act: async (fn) => {
      await skip();
      await own(m, fn);
    },
  };
  board.replaceChildren();
  m.build(m.api);
  await m.ready;
  return !signal.aborted;
}

export function close(id) {
  down = (async () => {
    if (CUR?.id === id) await skip();
    dispose();
    $$('body > .ghost').forEach((g) => g.remove());
  })();
}

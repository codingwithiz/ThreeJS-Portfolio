import { useSyncExternalStore } from 'react';

/* The radio in the kopitiam plays a Spotify playlist through Spotify's own player (RadioDock.jsx). Nothing is asked of
   Spotify until somebody presses the radio. */
export const PLAYLIST = {
  uri: 'spotify:playlist:6DMjpOFYCG6uHveJc2E0BV',
  href: 'https://open.spotify.com/playlist/6DMjpOFYCG6uHveJc2E0BV',
  name: 'Chill malaysian songs',
  by: 'Danialammarr',
};

// off, tuning (loading), ready (waiting for play), playing or failed
let state = 'off';
let player = null;
const subs = new Set();
const set = (s) => {
  state = s;
  subs.forEach((f) => f());
};
const subscribe = (f) => {
  subs.add(f);
  return () => subs.delete(f);
};
export const useRadio = () => useSyncExternalStore(subscribe, () => state);

let api = null;
const load = () => {
  api ??= new Promise((ok, no) => {
    const s = document.createElement('script');
    const give = () => {
      api = null;
      s.remove();
      no(new Error('Spotify did not load'));
    };
    const t = setTimeout(give, 12_000);
    window.onSpotifyIframeApiReady = (it) => {
      clearTimeout(t);
      ok(it);
    };
    s.src = 'https://open.spotify.com/embed/iframe-api/v1';
    s.async = true;
    s.onerror = give;
    document.body.append(s);
  });
  return api;
};

/* Puts the player inside `box` and starts it. Returns the function that takes it away again. */
export const tune = (box) => {
  let gone = false;
  const slot = document.createElement('div'); // Spotify replaces this element with its iframe
  box.replaceChildren(slot);
  load()
    .then((it) => {
      if (gone) return;
      it.createController(slot, { uri: PLAYLIST.uri, width: '100%', height: 152 }, (c) => {
        if (gone) {
          c.destroy();
          return;
        }
        player = c;
        c.addListener('ready', () => {
          const frame = box.querySelector('iframe');
          if (frame && !frame.title) frame.title = `${PLAYLIST.name}, on Spotify`;
          if (state === 'tuning') set('ready');
          c.play();
        });
        c.addListener('playback_update', (e) => set(e.data.isPaused ? 'ready' : 'playing'));
      });
    })
    .catch(() => !gone && set('failed'));
  return () => {
    gone = true;
    player?.destroy();
    player = null;
  };
};

export const pressRadio = () => {
  if (state === 'off' || state === 'failed') set('tuning');
  else player?.togglePlay();
};
export const stopRadio = () => set('off');

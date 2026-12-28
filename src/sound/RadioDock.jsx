import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

import { PLAYLIST, stopRadio, tune, useRadio } from './radio.js';
import './radio.css';

const SAYS = {
  tuning: 'Tuning in',
  ready: 'Press play to listen',
  playing: 'Playing',
  failed: 'No signal from Spotify',
};

/* The radio, brought to the bottom of the window so that it keeps playing while the visitor walks around. */
const RadioDock = () => {
  const state = useRadio();
  const on = state !== 'off';
  const wanted = on && state !== 'failed'; // pressing the radio again after a failure tries again
  const [low, setLow] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!wanted) return undefined;
    setLow(false);
    return tune(box.current);
  }, [wanted]);

  // Oyen sits on top of the radio when the window is narrow.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('radio-on', on);
    root.classList.toggle('radio-low', on && low);
    return () => root.classList.remove('radio-on', 'radio-low');
  }, [on, low]);

  if (!on) return null;
  return (
    <aside className={`rd ${low ? 'low' : ''} ${state}`} aria-label="Radio">
      <span className="rd-grip" aria-hidden="true" />
      <div className="rd-h">
        <span className="rd-eq" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <p>
          <b>{PLAYLIST.name}</b>
          <span role="status">{SAYS[state]}</span>
        </p>
        <button type="button" onClick={() => setLow(!low)} aria-expanded={!low} aria-label={low ? 'Bring the radio up' : 'Tuck the radio away'}>
          {low ? <ChevronUp size={20} aria-hidden="true" /> : <ChevronDown size={20} aria-hidden="true" />}
        </button>
        <button type="button" onClick={stopRadio} aria-label="Turn the radio off">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="rd-b" inert={low ? '' : undefined}>
        <div ref={box} className="rd-p" />
        <p className="rd-f">
          A playlist by {PLAYLIST.by}.{' '}
          <a href={PLAYLIST.href} target="_blank" rel="noopener noreferrer">
            Open in Spotify
          </a>
        </p>
      </div>
    </aside>
  );
};

export default RadioDock;

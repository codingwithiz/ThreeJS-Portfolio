import { useEffect, useRef, useState } from 'react';
import { FastForward, Play, RotateCcw } from 'lucide-react';

import { BADGE } from '../live/projects.js';
import { play } from '../sound/sound.js';
import { stamp } from '../stamps/stamps.js';
import { calm } from './Scene.jsx';
import './stall.css';

const engine = () => import('../live/core.js');

/* A project's demo, as a stall on the street. The shutter is down while the demo loads. It rolls up once the demo is
   ready and in view, and then the demo runs by itself, once. */
const Stall = ({ project }) => {
  const { id, title, color, badges, port } = project;
  const board = useRef(null);
  const root = useRef(null);
  const [ready, setReady] = useState(false);
  const [near, setNear] = useState(false);
  const [broke, setBroke] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ran, setRan] = useState(false);
  const [say, setSay] = useState('');
  const open = ready && near;

  useEffect(() => {
    const ac = new AbortController();
    let live;
    engine()
      .then((m) => {
        live = m;
        return ac.signal.aborted ? false : m.open(id, board.current, { say: setSay, onBusy: setBusy, signal: ac.signal });
      })
      .then((ok) => ok && setReady(true))
      .catch((e) => {
        console.error(e);
        if (!ac.signal.aborted) setBroke(true);
      });
    return () => {
      ac.abort();
      live?.close(id);
    };
  }, [id]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '0px 0px -32% 0px' });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const go = async () => {
    setRan(true);
    (await engine()).run(id);
  };
  // A visitor who started pressing things already owns the demo, so it does not start over by itself.
  const touched = useRef(false);
  useEffect(() => {
    if (!open) return undefined;
    play('shutter');
    const t = setTimeout(() => !touched.current && go(), calm() ? 0 : 1100);
    const s = setTimeout(() => stamp('demo'), 2200);
    return () => {
      clearTimeout(t);
      clearTimeout(s);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <section ref={root} id="demo" className={`stall c-${color} ${open ? 'open' : ''} ${busy ? 'busy' : ''}`} aria-labelledby="demo-h">
      <div className="stall-roof" aria-hidden="true" />
      <div className="stall-wall">
        <div className="stall-sign">
          <h2 id="demo-h">
            {title}
          </h2>
        </div>
        <p className="stall-badge">Demo · {badges.map((b) => BADGE[b]).join(' · ')}</p>
      </div>
      <div className="stall-awn" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="stall-in">
        <div ref={board} className="board" inert={open ? undefined : ''} onPointerDown={() => (touched.current = true)} onKeyDown={() => (touched.current = true)} />
        <div className="stall-shut" aria-hidden={!broke}>
          <p>{broke ? 'Closed today. This demo did not load, so try the page again later.' : 'Opening'}</p>
        </div>
      </div>
      <div className="stall-desk">
        <p className="stall-say" role="status">
          {say || 'Roll up, roll up.'}
        </p>
        <div className="stall-ctl">
          {busy && (
            <button type="button" className="btn quiet" onClick={async () => (await engine()).skip()}>
              <FastForward size={16} aria-hidden="true" /> Skip to the end
            </button>
          )}
          <button type="button" className="btn" disabled={!open || busy} onClick={go}>
            {ran ? <RotateCcw size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />} {ran ? 'Replay' : 'Run it'}
          </button>
        </div>
      </div>
      <p className="stall-port">{port}</p>
    </section>
  );
};

export default Stall;

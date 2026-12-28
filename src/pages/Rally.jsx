import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RotateCcw, X } from 'lucide-react';

import { toBeat } from '../content/rally.js';
import { Floor, Lane, Net, Racket, Shuttle } from '../rally/Court.jsx';
import { LENGTH, counts, flightTime, gone, judge, nextStand, nextTarget, place } from '../rally/game.js';
import Iz from '../scenes/Iz.jsx';
import Scene, { Layer } from '../scenes/Scene.jsx';
import SoundButton from '../sound/SoundButton.jsx';
import { play } from '../sound/sound.js';
import '../rally/rally.css';

const KEY = 'iz-rally';
const readBest = () => {
  try {
    return Number(localStorage.getItem(KEY)) || 0;
  } catch {
    return 0;
  }
};
const VIEW = [0, 0, 1000, 1000];
const HOME = { x: 600, y: 760 }; // where the racket waits
const FAR = 0.5; // the shuttle's size at my end, and at the visitor's
const NEAR = 2.3;
const hand = (x) => ({ x: x + 44, y: 284, s: FAR });

/* Twenty seconds of badminton. The moving parts are placed by one loop, straight on the drawing; React only hears about
   what changes now and then: the score, a word, and what I am doing. */
const Rally = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState('ready'); // ready, play, over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(readBest);
  const [record, setRecord] = useState(false);
  const [said, setSaid] = useState(null); // { word, x, y, n }
  const [me, setMe] = useState({ x: 500, pose: 'ready' });
  const g = useRef(null);
  const el = useRef({});
  const again = useRef(null);
  const at = (k) => (n) => {
    el.current[k] = n;
  };

  useEffect(() => {
    const prev = document.title;
    document.title = 'Badminton with Ing Zhen Lee';
    return () => {
      document.title = prev;
    };
  }, []);

  const start = () => {
    play('whistle');
    setScore(0);
    setSaid(null);
    setRecord(false);
    setMe({ x: 500, pose: 'swing' });
    // `leg` is who the shuttle is flying to: you, me, or nobody for a moment after a miss
    g.current = { score: 0, time: 0, leg: 'wait', p: 0, T: 0.7, stand: 500, target: nextTarget(), from: hand(500), swung: false, n: 0 };
    setMode('play');
  };

  const swing = useCallback(() => {
    const s = g.current;
    if (!s || s.swing > 0) return;
    s.swing = 0.24;
    if (s.leg !== 'you' || s.swung) return;
    const off = (s.p - 1) * s.T;
    if (!counts(off, s.T)) return;
    s.swung = true;
    const { points, word } = judge(off);
    s.n += 1;
    setSaid({ word, x: s.target.x, y: s.target.y - 150, n: s.n });
    if (!points) return;
    play('hit');
    s.score += points;
    setScore(s.score);
    // back over the net, to wherever I have to run
    s.from = { ...s.target, s: NEAR };
    s.stand = nextStand();
    s.leg = 'me';
    s.p = 0;
    s.T = points === 2 ? 0.46 : 0.62;
    s.hot = points === 2;
    setMe({ x: s.stand, pose: 'ready' });
  }, []);

  useEffect(() => {
    if (mode !== 'play') return undefined;
    let raf;
    let last;
    const { shuttle, ring, racket, bar, trail } = el.current;
    const show = (node, on) => {
      node.style.opacity = on ? 1 : 0;
    };
    const send = (s) => {
      s.from = hand(s.stand);
      s.target = nextTarget();
      s.leg = 'you';
      s.p = 0;
      s.T = flightTime(s.time);
      s.swung = false;
      s.hot = false;
      play('hit');
    };
    const finish = (s) => {
      g.current = null;
      play('whistle');
      [shuttle, ring, trail].forEach((n) => show(n, false));
      const top = s.score > readBest();
      if (top) {
        try {
          localStorage.setItem(KEY, s.score);
        } catch {
          // a private window forgets it
        }
        setBest(s.score);
      }
      setRecord(top);
      setMe({ x: 500, pose: s.score > (toBeat ?? 0) ? 'cheer' : 'peace' });
      setMode('over');
    };
    const tick = (ms) => {
      const s = g.current;
      const dt = Math.min((ms - (last ?? ms)) / 1000, 0.05);
      last = ms;
      s.time += dt;
      s.p += dt / s.T;
      s.swing = Math.max(0, (s.swing ?? 0) - dt);
      bar.style.transform = `scaleX(${Math.max(0, 1 - s.time / LENGTH)})`;

      if (s.leg === 'wait' && s.p >= 1) send(s);
      if (s.leg === 'me') {
        if (s.p > 0.72 && !s.back) {
          s.back = true;
          setMe({ x: s.stand, pose: 'swing' });
        }
        if (s.p >= 1) {
          s.back = false;
          send(s);
        }
      }
      if (s.leg === 'you' && gone((s.p - 1) * s.T) && s.p > 1.32) {
        if (!s.swung) {
          s.n += 1;
          setSaid({ word: 'Missed', x: s.target.x, y: s.target.y - 150, n: s.n });
        }
        s.leg = 'wait';
        s.p = 0;
        s.T = 0.4;
        setMe({ x: s.stand, pose: 'swing' });
      }

      const flying = s.leg !== 'wait';
      show(shuttle, flying);
      if (flying) {
        const to = s.leg === 'you' ? { ...s.target, s: NEAR } : hand(s.stand);
        const a = place(s.from, to, s.p, s.leg === 'you' ? 90 : 60);
        const b = place(s.from, to, s.p + 0.02, s.leg === 'you' ? 90 : 60);
        const turn = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90;
        shuttle.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) scale(${a.s.toFixed(3)}) rotate(${turn.toFixed(1)})`);
        // a perfect one leaves a streak
        const c = place(s.from, to, Math.max(0, s.p - 0.22), 60);
        show(trail, s.hot && s.leg === 'me');
        trail.setAttribute('d', `M${c.x.toFixed(1)} ${c.y.toFixed(1)}L${a.x.toFixed(1)} ${a.y.toFixed(1)}`);
      } else show(trail, false);
      const coming = s.leg === 'you' && !s.swung && s.p < 1.15;
      show(ring, coming);
      if (coming) {
        const near = Math.abs((s.p - 1) * s.T) < 0.12;
        ring.setAttribute('transform', `translate(${s.target.x} ${s.target.y})`);
        ring.firstChild.setAttribute('r', Math.max(48, 48 + 150 * (1 - s.p)).toFixed(1));
        ring.classList.toggle('now', near);
      }

      // the racket goes where the shuttle will be, and swings when it is told to
      const hit = s.swing > 0;
      const want = s.leg === 'you' ? { x: s.target.x + (hit ? 0 : 74), y: s.target.y + (hit ? 0 : 58), r: hit ? -16 : 24 } : { ...HOME, r: hit ? -16 : 24 };
      s.r ??= { ...HOME, r: 24 };
      const k = 1 - Math.exp(-dt * (hit ? 38 : 12));
      for (const key of ['x', 'y', 'r']) s.r[key] += (want[key] - s.r[key]) * k;
      racket.setAttribute('transform', `translate(${s.r.x.toFixed(1)} ${s.r.y.toFixed(1)}) rotate(${s.r.r.toFixed(1)})`);

      if (s.time >= LENGTH) finish(s);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const key = (e) => {
      if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('a, button:not(.ra-hit)')) {
        e.preventDefault();
        if (!e.repeat) swing();
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', key);
    };
  }, [mode, swing]);

  useEffect(() => {
    const key = (e) => e.key === 'Escape' && navigate('/#things');
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [navigate]);

  // Whoever is still pressing when the whistle goes should not start a new game by accident.
  useEffect(() => {
    if (mode !== 'over') return undefined;
    const t = setTimeout(() => {
      again.current.disabled = false;
      again.current.focus({ preventScroll: true });
    }, 900);
    return () => clearTimeout(t);
  }, [mode]);

  return (
    <main className={`ra ${mode}`}>
      <Scene view={VIEW} className="ra-s">
        {(box) => (
          <>
            <div className="sky" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <Layer box={box} className="st-near">
              <Lane />
            </Layer>
            <Layer box={box} className="ra-floor">
              <Floor />
            </Layer>
            <Layer box={box}>
              <g className="ra-me" style={{ transform: `translateX(${me.x - 500}px)` }}>
                <ellipse cx="500" cy="494" rx="46" ry="7" fill="var(--night)" opacity=".3" />
                <Iz pose={me.pose} x={500} y={402} legs />
              </g>
              <Net />
            </Layer>
            <Layer box={box}>
              <path ref={at('trail')} className="ra-trail" />
              <g ref={at('ring')} className="ra-ring">
                <circle r="200" />
                <circle r="48" />
              </g>
              <g ref={at('shuttle')} style={{ opacity: 0 }}>
                <Shuttle />
              </g>
              <g ref={at('racket')} transform={`translate(${HOME.x} ${HOME.y}) rotate(24)`}>
                <Racket />
              </g>
              {said && (
                <g key={said.n} transform={`translate(${said.x} ${said.y})`}>
                  <text className={`ra-say ${said.word === 'Perfect' ? 'top' : ''}`}>{said.word}</text>
                </g>
              )}
            </Layer>
          </>
        )}
      </Scene>

      {mode === 'play' && <button type="button" className="ra-hit" onPointerDown={swing} aria-label="Swing" />}

      <div className="ra-top">
        <p className="ra-score" aria-label={`${score} points`}>
          <b>{score}</b>
          <i>
            <i ref={at('bar')} />
          </i>
        </p>
        <SoundButton />
        <Link to="/#things" aria-label="Leave the court">
          <X size={22} aria-hidden="true" />
        </Link>
      </div>

      {mode === 'ready' && (
        <div className="ra-box">
          <h1>Badminton with me</h1>
          <p>The shuttle flies at you. Press when the ring closes on it. You have {LENGTH} seconds.</p>
          {toBeat !== null && (
            <p>
              My best is <b>{toBeat}</b>.
            </p>
          )}
          <button type="button" className="btn" onClick={start} autoFocus>
            Serve
          </button>
          <p className="ra-how">Tap anywhere, click, or press Space.</p>
        </div>
      )}
      {mode === 'over' && (
        <div className="ra-box" role="status">
          <h1>
            {score} {score === 1 ? 'point' : 'points'}
          </h1>
          <p>
            {toBeat !== null && (score > toBeat ? `You beat me. My best is ${toBeat}. ` : `My best is ${toBeat}. `)}
            {record ? 'That is your best so far.' : `Your best is ${best}.`}
          </p>
          <button ref={again} type="button" className="btn" onClick={start} disabled>
            <RotateCcw size={18} aria-hidden="true" /> Play again
          </button>
          <p className="ra-more">
            <Link to="/work">See my work</Link>
            <Link to="/">Back to the street</Link>
          </p>
        </div>
      )}
    </main>
  );
};

export default Rally;

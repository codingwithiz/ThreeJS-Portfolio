import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Download, Pause, Play, RotateCcw, Share2, Volume2, VolumeX, X } from 'lucide-react';

import { YEAR, slides, total } from '../content/wrapped.js';
import { calm } from '../scenes/Scene.jsx';
import { play, remember } from '../sound/sound.js';
import { useMusic } from '../sound/useMusic.js';
import Art from '../wrapped/Art.jsx';
import '../wrapped/wrapped.css';

const LAST = slides.length;
const HOLD = 260; // a press longer than this holds the story still, and does not turn the card

/* The year as a story: cards that turn by themselves. Tap the right or the left side to move, hold to stop. With reduced
   motion the cards only turn when asked. */
const Wrapped = () => {
  const navigate = useNavigate();
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [copied, setCopied] = useState(false);
  const down = useRef(0);
  const still = paused || held;
  const end = at === LAST;
  const slide = slides[at];
  const music = useMusic({
    card: at,
    tune: end ? 'all' : slide.tune,
    // what comes when the bar is full, so that the band can go on without a gap
    next: end || calm() ? null : (slides[at + 1]?.tune ?? 'all'),
    held,
    resting: paused && !end,
  });

  const go = useCallback((by) => setAt((n) => Math.max(0, Math.min(LAST, n + by))), []);

  useEffect(() => {
    const prev = document.title;
    document.title = `${YEAR}, wrapped · Ing Zhen Lee`;
    remember('iz-wrapped', true); // the street stops pointing at the cinema
    return () => {
      document.title = prev;
    };
  }, []);

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'Escape') navigate('/');
      if (e.key === ' ' && !e.target.closest('a, button')) {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, navigate]);

  const turn = (by) => ({
    onPointerDown: () => {
      down.current = performance.now();
      setHeld(true);
    },
    onPointerUp: () => setHeld(false),
    onPointerCancel: () => setHeld(false),
    onPointerLeave: () => setHeld(false),
    onContextMenu: (e) => e.preventDefault(),
    onClick: (e) => {
      // a click from the keyboard has no press before it
      if (e.detail > 0 && performance.now() - down.current > HOLD) return;
      play('page');
      go(by);
    },
  });

  const share = async () => {
    const url = window.location.origin + '/wrapped';
    try {
      if (navigator.share) await navigator.share({ title: `Ing Zhen Lee, ${YEAR} wrapped`, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      // they changed their mind
    }
  };

  return (
    <main className={`yr ${still ? 'held' : ''} c-${end ? 'amber' : slide.colour === 'cream' ? 'ink' : slide.colour}`}>
      <div className="yr-card">
        <ol className="yr-bars" aria-hidden="true">
          {[...slides, null].map((s, i) => (
            <li key={i} className={i < at ? 'done' : i === at ? 'on' : ''}>
              {/* the bar is the clock: when it is full, the next card comes */}
              <i onAnimationEnd={() => i < LAST && go(1)} />
            </li>
          ))}
        </ol>
        <div className="yr-top">
          <Link to="/" className="yr-home">
            <img src="/iz.svg?v=3" width="32" height="32" alt="" /> Jalan IZ
          </Link>
          <button type="button" className={music.waiting ? 'yr-wait' : ''} onClick={music.toggle} aria-label={music.on ? 'Turn off the music' : 'Turn on the music'}>
            {music.on ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
          </button>
          {!calm() && !end && (
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play' : 'Pause'}>
              {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
            </button>
          )}
          <Link to="/" aria-label="Back to the street">
            <X size={22} aria-hidden="true" />
          </Link>
        </div>

        {end ? (
          <section key="end" className="yr-s yr-end" aria-label={`Card ${LAST + 1} of ${LAST + 1}`}>
            <h1>My {YEAR}</h1>
            <dl>
              {total.map(([k, v], i) => (
                <div key={k} style={{ '--i': i }}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="yr-do">
              <button type="button" className="btn" onClick={share}>
                {copied ? <Check size={18} aria-hidden="true" /> : <Share2 size={18} aria-hidden="true" />} {copied ? 'Link copied' : 'Share'}
              </button>
              <a className="btn quiet" href={`/og/wrapped-${YEAR}-story.png`} download={`ing-zhen-${YEAR}-wrapped.png`}>
                <Download size={18} aria-hidden="true" /> Save the picture
              </a>
            </div>
            <p className="yr-more">
              <button type="button" className="lnk" onClick={() => setAt(0)}>
                <RotateCcw size={16} aria-hidden="true" /> Again
              </button>
              <Link to="/work">See the work</Link>
            </p>
            <div className={`scene yr-art ${still ? '' : 'live'}`}>
              <Art name="end" />
            </div>
          </section>
        ) : (
          <section key={at} className="yr-s" aria-label={`Card ${at + 1} of ${LAST + 1}`}>
            <div className="yr-t" aria-live="polite">
              <p>{slide.when}</p>
              {at === 0 ? <h1>{slide.big}</h1> : <h2>{slide.big}</h2>}
              <p>{slide.line}</p>
            </div>
            <div className={`scene yr-art ${still ? '' : 'live'}`}>
              <Art name={slide.art} />
            </div>
          </section>
        )}
        {!end && (
          <>
            <button type="button" className="yr-l" aria-label="Back" disabled={at === 0} {...turn(-1)} />
            <button type="button" className="yr-r" aria-label="Next" {...turn(1)} />
          </>
        )}
      </div>
    </main>
  );
};

export default Wrapped;

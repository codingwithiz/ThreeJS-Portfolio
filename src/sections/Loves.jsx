import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

import Kopitiam from '../scenes/Kopitiam.jsx';
import { calm } from '../scenes/Scene.jsx';
import Postcard from '../scenes/Postcards.jsx';
import { Thing } from '../scenes/things.jsx';
import { loves } from '../content/loves.js';
import { play } from '../sound/sound.js';
import { stamp } from '../stamps/stamps.js';

const SPRING = 'cubic-bezier(.34,1.36,.64,1)';

const photo = (src, small) => `/assets/loves/${src}${small ? '-s' : ''}.webp`;

/* One photo over the whole card. The arrows, the arrow keys and a swipe go to the next one. */
const Viewer = ({ photos, at, onAt, onClose }) => {
  const box = useRef(null);
  const from = useRef(0);
  const { src, alt } = photos[at];
  const go = (by) => onAt((at + by + photos.length) % photos.length);

  useEffect(() => box.current.focus(), []);

  return (
    <div
      ref={box}
      className="lv-big"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      onTouchStart={(e) => {
        from.current = e.changedTouches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const x = e.changedTouches[0].clientX - from.current;
        if (Math.abs(x) > 40) go(x < 0 ? 1 : -1);
      }}
    >
      {/* The small copy is already here, so there is something to look at while the large one loads. */}
      <img key={src} src={photo(src)} alt={alt} style={{ backgroundImage: `url(${photo(src, true)})` }} />
      <p aria-live="polite">
        {alt}
        <span>
          {at + 1} of {photos.length}
        </span>
      </p>
      <button type="button" className="lv-prev" onClick={() => go(-1)} aria-label="Previous photo">
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button type="button" className="lv-next" onClick={() => go(1)} aria-label="Next photo">
        <ChevronRight size={22} aria-hidden="true" />
      </button>
      <button type="button" className="lv-x" onClick={onClose} aria-label="Back to the list">
        <X size={20} aria-hidden="true" />
      </button>
    </div>
  );
};

/* A thing, taken off the table. It flies from its place to the corner of its card while the card grows out of
   the same spot. Closing plays the same thing backwards, from wherever it is. */
const Taken = ({ entry, from, onDone }) => {
  const box = useRef(null);
  const run = useRef([]);
  const [big, setBig] = useState(null); // { photos, at } while a photo is open
  const print = useRef(null);
  const shut = () => setBig(null);

  // The list is inert under an open photo, so the print can only take the focus back once the photo is gone.
  useEffect(() => {
    if (!big) print.current?.focus();
  }, [big]);

  // The page behind stays where it is, and keeps the width its scrollbar left it.
  useEffect(() => {
    const root = document.documentElement;
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable';
    document.body.style.overflow = 'hidden'; // on body, not html, or the sticky nav lets go
    return () => {
      root.style.scrollbarGutter = '';
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const d = box.current;
    d.showModal();
    if (calm()) return undefined;
    const [card, fly] = [d.querySelector('.lv-card'), d.querySelector('.lv-fly')];
    const [s, c, f] = [from, card, fly].map((el) => el.getBoundingClientRect());
    const x = s.left + s.width / 2;
    const y = s.top + s.height / 2;
    card.style.transformOrigin = `${x - c.left}px ${y - c.top}px`;
    const all = [
      card.animate([{ transform: 'scale(.12)', opacity: 0 }, { opacity: 1, offset: 0.35 }, { transform: 'none', opacity: 1 }], {
        duration: 380,
        easing: SPRING,
        fill: 'backwards',
      }),
      fly.animate(
        [
          { transform: `translate(${x - f.left - f.width / 2}px, ${y - f.top - f.height / 2}px) scale(${s.width / f.width})` },
          { transform: 'rotate(-7deg)' },
        ],
        { duration: 460, easing: SPRING, fill: 'backwards' },
      ),
      ...[...d.querySelectorAll('.lv-row')].map((row, i) =>
        row.animate([{ transform: 'translateY(12px)', opacity: 0 }, { transform: 'none', opacity: 1 }], {
          duration: 260,
          delay: 200 + i * 55,
          easing: 'ease-out',
          fill: 'backwards',
        }),
      ),
    ];
    run.current = all;
    return () => all.forEach((a) => a.cancel());
  }, [from]);

  const close = async () => {
    const d = box.current;
    if (!d.open || d.classList.contains('out')) return;
    d.classList.add('out');
    const [card, fly] = run.current;
    if (card) {
      [card, fly].forEach((a) => {
        a.effect.updateTiming({ easing: 'ease-out', fill: 'both' });
        a.updatePlaybackRate(-2);
        a.play();
      });
      await Promise.all([card.finished, fly.finished]).catch(() => {});
    }
    d.close();
  };

  return (
    <dialog
      ref={box}
      className={`lv-d c-${entry.colour}`}
      aria-labelledby="lv-t"
      onCancel={(e) => {
        e.preventDefault();
        if (big) shut();
        else close();
      }}
      onClose={onDone}
      onClick={(e) => e.target === box.current && close()}
    >
      <div className="lv-card" inert={big ? '' : undefined}>
        <div className="lv-side">
          <h3 id="lv-t">{entry.label}</h3>
          <p>{entry.line}</p>
        </div>
        <ul className="lv-list">
          {entry.picks.map((p) => (
            <li key={p.title} className={`lv-row ${p.card ? 'lv-trip' : ''}`}>
              {p.card && <Postcard name={p.card} />}
              <b>{p.title}</b>
              {p.by && <span> by {p.by}</span>}
              {p.at && <p>{p.at}</p>}
              {p.why && <p>{p.why}</p>}
              {p.photos && (
                <ul className="lv-prints">
                  {p.photos.map((f, at) => (
                    <li key={f.src}>
                      <button
                        type="button"
                        onClick={(e) => {
                          print.current = e.currentTarget;
                          play('camera');
                          setBig({ photos: p.photos, at });
                        }}
                        aria-label={`Open the photo: ${f.alt}`}
                      >
                        <img src={photo(f.src, true)} width="198" height="264" alt="" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {p.link &&
                (p.link.href.startsWith('/') ? (
                  <Link to={p.link.href}>{p.link.name}</Link>
                ) : (
                  <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                    {p.link.name}
                  </a>
                ))}
            </li>
          ))}
        </ul>
        <button type="button" className="lv-x" aria-label="Put it back" onClick={close}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <Thing name={entry.art} className="lv-fly" />
      {big && <Viewer {...big} onAt={(at) => setBig({ ...big, at })} onClose={shut} />}
    </dialog>
  );
};

const Loves = ({ onAsk }) => {
  const [taken, setTaken] = useState(null);
  const done = useCallback(() => {
    setTaken(null);
    stamp('kopi');
  }, []);

  return (
    <section className="lv" id="things" aria-labelledby="lv-h">
      <div className="sec lv-h">
        <h2 id="lv-h">Things I love</h2>
        <p className="sec-l">Come in and sit down. Everything on or around the table opens, and the radio plays my playlist.</p>
      </div>
      <Kopitiam entries={loves} open={taken?.entry} onOpen={(entry, from) => setTaken({ entry, from })} onAsk={onAsk} />
      {taken && <Taken key={taken.entry.art} {...taken} onDone={done} />}
    </section>
  );
};

export default Loves;

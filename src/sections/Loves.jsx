import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

import Kopitiam from '../scenes/Kopitiam.jsx';
import { calm } from '../scenes/Scene.jsx';
import { Cat } from '../scenes/Street.jsx';
import { Thing } from '../scenes/things.jsx';
import { loves } from '../content/loves.js';

const SPRING = 'cubic-bezier(.34,1.36,.64,1)';

/* A thing, taken off the table. It flies from its place to the corner of its card while the card grows out of
   the same spot. Closing plays the same thing backwards, from wherever it is. */
const Taken = ({ entry, from, onDone }) => {
  const box = useRef(null);
  const run = useRef([]);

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
        close();
      }}
      onClose={onDone}
      onClick={(e) => e.target === box.current && close()}
    >
      <div className="lv-card">
        <div className="lv-side">
          <h3 id="lv-t">{entry.label}</h3>
          <p>{entry.line}</p>
        </div>
        <ul className="lv-list">
          {entry.picks.map((p) => (
            <li key={p.title} className="lv-row">
              <b>{p.title}</b>
              {p.by && <span> by {p.by}</span>}
              {p.why && <p>{p.why}</p>}
              {p.link && (
                <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                  {p.link.name}
                </a>
              )}
            </li>
          ))}
          {entry.picks.length === 0 &&
            entry.ask.map((q) => (
              <li key={q} className="lv-row lv-blank">
                <b>{q}</b>
                <p>Still choosing.</p>
              </li>
            ))}
        </ul>
        <button type="button" className="lv-x" aria-label="Put it back" onClick={close}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <Thing name={entry.art} className="lv-fly" />
    </dialog>
  );
};

const Loves = () => {
  const [taken, setTaken] = useState(null);
  const done = useCallback(() => setTaken(null), []);

  return (
    <section className="lv" id="things" aria-labelledby="lv-h">
      <div className="sec lv-h">
        <h2 id="lv-h">Things I love</h2>
        <p className="sec-l">Come in and sit down. Everything with a story is on or around the table.</p>
      </div>
      <Kopitiam entries={loves} open={taken?.entry} onOpen={(entry, from) => setTaken({ entry, from })} Cat={Cat} />
      {taken && <Taken key={taken.entry.art} {...taken} onDone={done} />}
    </section>
  );
};

export default Loves;

import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUp, X } from 'lucide-react';

import { play } from '../sound/sound.js';
import { STAMPS } from './list.js';
import { closeCard, emptyCard, openCard, shown, useStamps } from './stamps.js';
import './stamps.css';

/* What each stamp prints, in one ink, 64 by 64. */
const INK = {
  work: (
    <>
      <path d="M18 26h28v20H18zM32 26v-7M12 32v8M52 32v8" />
      <circle cx="32" cy="16" r="2.5" />
      <path d="M26 34v3M38 34v3M26 41.5h12" />
    </>
  ),
  demo: (
    <>
      <path d="M14 20h36l3 8H11zM16 28v20h32V28M16 34h32M16 40h32" />
      <path d="M29 45h6" />
    </>
  ),
  writing: (
    <>
      <path d="M22 28V14h20v14M14 28h36v8H14zM12 36h40l-3 12H15z" />
      <path d="M27 20h10M20 41h.1M26 41h.1M32 41h.1M38 41h.1M44 41h.1M26 45h12" />
    </>
  ),
  about: (
    <>
      <path d="M13 23h10l3-5h12l3 5h10v23H13z" />
      <circle cx="32" cy="34" r="8" />
      <path d="M45 28h.1" />
    </>
  ),
  kopi: (
    <>
      <path d="M17 26h26v9c0 8-5 12-13 12s-13-4-13-12zM43 29c8-1 8 11-1 10M14 50h32" />
      <path d="M25 20c-3-4 3-5 0-9M34 20c-3-4 3-5 0-9" />
    </>
  ),
  oyen: (
    <g fill="currentColor" stroke="none">
      <path d="M32 33c7 0 13 7 12 12-1 6-8 3-12 3s-11 3-12-3c-1-5 5-12 12-12z" />
      <ellipse cx="17.5" cy="30" rx="4" ry="5.5" transform="rotate(-24 17.5 30)" />
      <ellipse cx="26.5" cy="22" rx="4" ry="6" transform="rotate(-8 26.5 22)" />
      <ellipse cx="37.5" cy="22" rx="4" ry="6" transform="rotate(8 37.5 22)" />
      <ellipse cx="46.5" cy="30" rx="4" ry="5.5" transform="rotate(24 46.5 30)" />
    </g>
  ),
};
// nobody stamps a card straight
const LEAN = { work: -9, demo: 6, writing: -4, about: 11, kopi: -13, oyen: 8 };

export const Paper = ({ got, fresh }) => (
  <div className="sc">
    <p className="sc-h">
      <b>Kopitiam IZ</b>
      <span>
        {got.length} of {STAMPS.length}
      </span>
    </p>
    <ul>
      {STAMPS.map((s) => {
        const on = got.includes(s.id);
        return (
          <li key={s.id} className={`sc-${s.id} ${on ? 'on' : ''} ${fresh === s.id ? 'fresh' : ''}`}>
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="32" cy="32" r="29" className="sc-hole" />
              {on && (
                <g className="sc-ink">
                  <g transform={`rotate(${LEAN[s.id]} 32 32)`}>
                    <circle cx="32" cy="32" r="28" />
                    {INK[s.id]}
                  </g>
                </g>
              )}
            </svg>
            <span>
              {s.name}
              <span className="sr-only">{on ? ', stamped' : ', not yet'}</span>
            </span>
          </li>
        );
      })}
    </ul>
  </div>
);

/* A new stamp: the card slides in, is stamped, and leaves by itself. The last one stays, because it opens the roof. */
const Drop = () => {
  const { got, fresh, full } = useStamps();
  const [out, setOut] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!fresh) return undefined;
    setOut(false);
    const all = [setTimeout(() => play('stamp'), 1150)];
    if (!full) all.push(setTimeout(() => setOut(true), got.length === 1 ? 5600 : 3900), setTimeout(shown, got.length === 1 ? 6000 : 4300));
    return () => all.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fresh]);

  useEffect(() => {
    if (pathname === '/roof') shown();
  }, [pathname]);

  return (
    <div role="status" className="sc-status">
      {fresh && (
        <div key={fresh} className={`sc-drop ${out ? 'out' : ''} ${full ? 'full' : ''}`}>
          <Paper got={got} fresh={fresh} />
          {full ? (
            <p>
              <b>Your card is full.</b>
              <Link to="/roof" className="btn sm">
                Go up to the roof <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button type="button" className="sc-x" onClick={shown} aria-label="Close">
                <X size={18} aria-hidden="true" />
              </button>
            </p>
          ) : (
            got.length === 1 && <p>Your first stamp. A full card opens the roof.</p>
          )}
        </div>
      )}
    </div>
  );
};

/* The whole card, with the way to each shop that has not stamped it yet. */
const Whole = () => {
  const { got, full } = useStamps();
  const box = useRef(null);
  useEffect(() => box.current.showModal(), []);
  const close = () => box.current.close();
  return (
    <dialog ref={box} className="sc-d" aria-labelledby="sc-t" onClose={closeCard} onClick={(e) => e.target === box.current && close()}>
      <div className="sc-in">
        <h2 id="sc-t">{full ? 'Your card is full' : 'Your kopi card'}</h2>
        <p>{full ? 'You have seen the whole street. The roof is open.' : 'Every shop on Jalan IZ has a stamp. A full card opens the roof.'}</p>
        <Paper got={got} />
        {full ? (
          <p className="sc-go">
            <Link to="/roof" className="btn" onClick={close}>
              Go up to the roof <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <button type="button" className="lnk" onClick={emptyCard}>
              Start a new card
            </button>
          </p>
        ) : (
          <ul className="sc-todo">
            {STAMPS.filter((s) => !got.includes(s.id)).map((s) => (
              <li key={s.id}>
                <Link to={s.to} onClick={close}>
                  {s.how} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="sc-x" onClick={close} aria-label="Put the card away">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
};

/* Says how full the card is, and opens it. With `up`, a full card turns it into the way to the roof. */
export const StampButton = ({ className = '', up = false }) => {
  const { got, full } = useStamps();
  if (up && full)
    return (
      <Link to="/roof" className={`sc-b ${className}`} onClick={() => play('door')}>
        <ArrowUp size={18} aria-hidden="true" /> Up to the roof
      </Link>
    );
  return (
    <button type="button" className={`sc-b ${className}`} onClick={openCard} aria-haspopup="dialog">
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 4.5h16v11H2z" />
        <path d="M2 8h16" />
        <circle cx="7" cy="11.8" r="1.2" fill="currentColor" />
        <circle cx="13" cy="11.8" r="1.2" />
      </svg>
      <span>
        Kopi card {got.length}/{STAMPS.length}
      </span>
    </button>
  );
};

const StampCard = () => {
  const { open } = useStamps();
  return (
    <>
      <Drop />
      {open && <Whole />}
    </>
  );
};

export default StampCard;

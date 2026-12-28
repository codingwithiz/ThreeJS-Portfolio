import { useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

import { profile } from '../constants/index.js';
import Rooftop from '../scenes/Rooftop.jsx';
import { Paper } from '../stamps/StampCard.jsx';
import { openCard, useStamps } from '../stamps/stamps.js';

/* The secret at the end of the kopi card. Without a full card the door stays shut, and says how to open it. */
const Roof = () => {
  const { openChat } = useOutletContext();
  const { got, full } = useStamps();

  useEffect(() => {
    const prev = document.title;
    document.title = 'The roof · Ing Zhen Lee';
    return () => {
      document.title = prev;
    };
  }, []);

  if (!full) {
    return (
      <div className="home">
        <header className="shop-h">
          <div>
            <h1>The roof is locked</h1>
            <p>It opens with a full kopi card. Every shop on the street has a stamp for you.</p>
            <div className="hero-cta">
              <button type="button" className="btn" onClick={openCard}>
                See what is missing
              </button>
              <Link to="/" className="btn quiet">
                Back to the street
              </Link>
            </div>
          </div>
          <Paper got={got} />
        </header>
      </div>
    );
  }

  return (
    <div className="home">
      <Rooftop onAsk={openChat} />
      <div className="rf-t">
        <h1>You found the roof</h1>
        <p>
          You walked the whole street, so the view is yours. Each group of stars is one of my projects. Press the sky for
          fireworks. The way up stays open: look for the lit hut on top of the kopitiam.
        </p>
        <div className="hero-cta">
          <a className="btn" href={`mailto:${profile.email}?subject=${encodeURIComponent('I found the roof')}`}>
            Tell me you made it up here
          </a>
          <Link to="/" className="btn quiet">
            Back to the street
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Roof;

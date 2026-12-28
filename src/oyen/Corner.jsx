import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

import Oyen from './Oyen.jsx';
import useLook from './useLook.js';

/* There is only one Oyen. When a drawing with the cat in it is on screen, that cat answers. Otherwise it looks over
   the bottom edge of the window, wherever the visitor has scrolled to. */
const Corner = ({ hidden, onAsk }) => {
  const { pathname } = useLocation();
  const [drawn, setDrawn] = useState(false);
  const cat = useRef(null);
  useLook(cat);

  useEffect(() => {
    const seen = new Set();
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.intersectionRatio > 0.9 ? seen.add(e.target) : seen.delete(e.target)));
        setDrawn(seen.size > 0);
      },
      { threshold: [0, 0.9, 1] },
    );
    // A page that loads late brings its cat with it, and that cat says so (CatSpot).
    const look = () => document.querySelectorAll('.st-pet').forEach((el) => io.observe(el));
    look();
    window.addEventListener('oyen', look);
    return () => {
      window.removeEventListener('oyen', look);
      io.disconnect();
      setDrawn(false);
    };
  }, [pathname]);

  return (
    <button type="button" className={`oyk ${hidden || drawn ? 'away' : ''}`} onClick={onAsk} aria-haspopup="dialog" aria-label="Ask me about Ing Zhen. Opens a chat with Oyen, the AI cat.">
      <span key={pathname} className="oy-b">
        Ask me
      </span>
      <Oyen ref={cat} pose="peek" />
    </button>
  );
};

export default Corner;

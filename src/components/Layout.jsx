import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Corner from '../oyen/Corner.jsx';
import Navbar from '../sections/Navbar.jsx';
import Footer from '../sections/Footer.jsx';
import RadioDock from '../sound/RadioDock.jsx';
import { play } from '../sound/sound.js';
import StampCard from '../stamps/StampCard.jsx';
import { stamp, stampFor } from '../stamps/stamps.js';

// Loaded on first open, so the chat costs nothing until someone asks.
const Chat = lazy(() => import('../oyen/Chat.jsx'));

// The first page is already on screen as static HTML, so only later route changes fade in.
const LANDING = window.location.pathname;

const Layout = () => {
  const { pathname, hash } = useLocation();
  const [chat, setChat] = useState(null); // while open: where the cat was sitting when it was asked
  const opener = useRef(null);

  // Scroll to the target section on hash navigation (retrying while it mounts),
  // otherwise scroll to top on route change.
  useEffect(() => {
    if (hash) {
      const scrollToEl = () => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ block: 'start' });
          return true;
        }
        return false;
      };
      if (!scrollToEl()) {
        const t = setTimeout(scrollToEl, 140);
        return () => clearTimeout(t);
      }
      return undefined;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => stampFor(pathname), [pathname]);

  // Any cat on the site opens the chat, and gets the focus back when it closes.
  const openChat = (e) => {
    play('meow');
    opener.current = e.currentTarget;
    setChat(opener.current.getBoundingClientRect());
  };
  const closeChat = useCallback(() => {
    setChat(null);
    stamp('oyen');
    // The cat has to be back on the page before it can take the focus.
    requestAnimationFrame(() => (opener.current.isConnected ? opener.current : document.querySelector('.oyk')).focus({ preventScroll: true }));
  }, []);

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      {/* .proto is a CSS container, so anything position:fixed has to sit outside it */}
      <div className="proto">
        <Navbar />
        <main id="main">
          <div key={pathname} className={pathname === LANDING ? undefined : 'page-fade'}>
            <Outlet context={{ openChat }} />
          </div>
        </main>
        <Footer />
      </div>

      <RadioDock />
      <StampCard />
      <Corner hidden={Boolean(chat)} onAsk={openChat} />
      {chat && (
        <Suspense fallback={null}>
          <Chat from={chat} onClose={closeChat} />
        </Suspense>
      )}
    </>
  );
};

export default Layout;

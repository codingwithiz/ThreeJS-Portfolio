import { Link, useLocation } from 'react-router-dom';

import { navLinks, profile } from '../constants/index.js';

/* The same bar on every page. index.html and scripts/prerender.mjs paint a static copy of it first. */
const Navbar = () => {
  const { pathname, hash } = useLocation();
  const here = (to) => (to.includes('#') ? pathname + hash === to : pathname === to || pathname.startsWith(to + '/'));

  return (
    <nav className="pnav" aria-label="Site">
      <div className="pnav-in">
        <Link className="pnav-m" to="/" aria-label={`${profile.fullName}, home`}>
          <img src="/iz.svg?v=3" width="44" height="44" alt="" />
        </Link>
        <div className="pnav-l">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} aria-current={here(l.to) ? 'page' : undefined}>
              {l.name}
            </Link>
          ))}
        </div>
        <div className="pnav-r">
          <a className="btn sm" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { PROJECTS, demoPath } from '../live/projects.js';
import Poster from '../scenes/Posters.jsx';
import ShopHead from '../scenes/ShopHead.jsx';

const WorkIndex = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // The demos used to run on this page, each behind its own #m- link.
    const to = demoPath(window.location.hash);
    if (to) navigate(to, { replace: true });
    document.title = 'Work — Ing Zhen Lee';
    return () => {
      document.title = 'Ing Zhen Lee — Software Engineer (AI & Automation)';
    };
  }, [navigate]);

  return (
    <div className="home">
      <ShopHead shop="work" title="Work">
        {PROJECTS.length} projects. Open one to try its demo and read how it was built.
      </ShopHead>

      <section className="sec" aria-label="Projects">
        <ul className="gal">
          {PROJECTS.map((p) => (
            <li key={p.id}>
              <Link to={`/work/${p.slug}`} className="feat">
                <Poster slug={p.slug} />
                <span>
                  <h2>{p.name}</h2>
                  <p>{p.usp}</p>
                  <p className="feat-s">Demo inside: {p.title}</p>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default WorkIndex;

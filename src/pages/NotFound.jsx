import { useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

import Rain from '../scenes/Rain.jsx';
import Scene, { Layer } from '../scenes/Scene.jsx';
import { Cat, CatSpot, Facade, Far, Front, Mid, NB, Pot } from '../scenes/Street.jsx';
import { range } from '../scenes/range.js';

const INK = 'var(--night)';

const Shut = () => (
  <g>
    <Facade x={220} w={360} {...NB} n={4} wall="#f58f73" trim="#fff1de" shut="#2f7f86">
      <g stroke={INK} strokeWidth="2.5">
        <path d="M238 616h324v174H238z" fill="#aeb6c6" />
        <path d={range(13).map((i) => `M238 ${628 + i * 13}h324`).join('')} strokeWidth="2" />
        <path d="M312 646h176v84H312z" fill="#fff7e6" />
        <path d="M250 552h300v48H250z" fill="var(--sign)" strokeWidth="3" />
      </g>
      <text x="400" y="588" className="st-sign">
        404
      </text>
      <text x="400" y="700" className="tr-let">
        Tutup
      </text>
    </Facade>
    <Pot x={190} s={1.2} c="var(--aqua)" />
    <Pot x={618} s={1.1} c="var(--amber)" />
  </g>
);

const NotFound = () => {
  const { openChat } = useOutletContext();
  useEffect(() => {
    const prev = document.title;
    document.title = '404 — Page not found · Ing Zhen Lee';
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="home">
      <header className="shop-h">
        <div>
          <h1>This shop is closed</h1>
          <p>Nobody has moved in at this address yet. The rest of the street is open.</p>
          <div className="hero-cta">
            <Link to="/" className="btn">
              Back to the street
            </Link>
            <Link to="/work" className="btn quiet">
              See my work
            </Link>
          </div>
        </div>
        <Scene view={[-8, 282, 816, 544]} air="out" className="st">
          {(box) => (
            <>
              <div className="sky" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <Layer box={box} depth={-6}>
                <g transform="translate(76 190)">
                  <Far />
                </g>
                <g transform="translate(-60 240)">
                  <Mid />
                </g>
                <path d="M-80 730h960v70h-960z" fill="var(--blk-d)" />
              </Layer>
              <Layer box={box} depth={-14} className="st-near">
                <Shut />
              </Layer>
              <Layer box={box} depth={-20} className="st-front">
                <Front bare />
                <g transform="translate(-520 4)">
                  <Cat />
                </g>
              </Layer>
              <Rain />
              <CatSpot at={[378, 752, 98, 66]} depth={-20} onAsk={openChat} />
            </>
          )}
        </Scene>
      </header>
    </div>
  );
};

export default NotFound;

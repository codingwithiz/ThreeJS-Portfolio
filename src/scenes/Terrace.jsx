import Scene, { Layer } from './Scene.jsx';
import { Cat, Facade, NB, range } from './Street.jsx';
import { Bot } from './Posters.jsx';

const INK = 'var(--night)';
const VIEW = [0, 300, 240, 530];

/* What stands in the doorway, by the `shop.art` of the entry in constants/index.js. */
const DOORS = {
  books: (
    <>
      <path d="M36 640h168v150H36z" fill="var(--room)" />
      {range(3).map((r) =>
        range(8).map((i) => (
          <path key={`${r}${i}`} d={`M${44 + i * 19} ${648 + r * 46 + (i % 3) * 3}h15v${32 - (i % 3) * 3}h-15z`} fill={['var(--clay)', 'var(--sage)', '#fff7e6', 'var(--lilac)', 'var(--amber)', 'var(--aqua)'][(i * 5 + r * 2) % 6]} strokeWidth="2" />
        )),
      )}
      <path d="M36 681h168M36 727h168M36 773h168" strokeWidth="5" />
      <path d="M120 612l52 18-52 18-52-18zM92 640v20c16 12 40 12 56 0v-20M172 630v30" fill="#22307a" />
    </>
  ),
  globe: (
    <>
      <path d="M36 640h168v150H36z" fill="#24306f" />
      <circle cx="120" cy="696" r="44" fill="var(--aqua)" />
      <path d="M92 676c10-14 26-18 34-10 6 8-10 12-8 22 2 8-10 12-18 6-8-4-14-10-8-18zM130 704c12-8 28-4 28 6-4 14-16 22-24 20-8-6-12-18-4-26z" fill="#4db884" strokeWidth="2" />
      <path d="M76 696c0 60 88 60 88 0M120 740v24M92 768h56" fill="none" strokeWidth="5" />
      {[60, 180].map((x) => (
        <g key={x}>
          <path d={`M${x - 16} 790c0-22 8-30 16-30s16 8 16 30z`} fill="var(--amber)" />
          <circle cx={x} cy="748" r="11" fill="#f2c39b" />
        </g>
      ))}
    </>
  ),
  plants: (
    <>
      <path d="M36 640h168v150H36z" fill="#d9f2e2" />
      {range(3).map((r) => (
        <g key={r}>
          <path d={`M44 ${682 + r * 44}h152v10H44z`} fill="#fff" />
          {range(5).map((i) => (
            <path key={i} d={`M${60 + i * 30} ${681 + r * 44}c-14-4-14-16-10-22 8 2 12 10 10 22 0-12 6-20 14-20 2 12-4 20-14 20z`} fill="#4db884" strokeWidth="2" />
          ))}
        </g>
      ))}
      <path d="M200 650v130" stroke="#39a7e0" strokeWidth="6" />
    </>
  ),
  robots: (
    <>
      <path d="M36 640h168v150H36z" fill="var(--room)" />
      <path d="M50 648h140v34H50z" fill="#22307a" />
      <path d="M60 660h40M60 670h70" stroke="var(--sage)" strokeWidth="3" />
      <Bot x={84} y={738} c="var(--amber)" s={0.58} i={0} />
      <Bot x={156} y={738} c="var(--aqua)" s={0.58} i={2} />
    </>
  ),
  shut: (
    <>
      <path d="M22 616h196v174H22z" fill="#aeb6c6" />
      <path d={range(13).map((i) => `M22 ${628 + i * 13}h196`).join('')} strokeWidth="2" />
      <path d="M58 660h124v56H58z" fill="#fff7e6" />
      <text x="120" y="698" className="tr-let">
        To let
      </text>
      <g transform="translate(-836 6)">
        <Cat />
      </g>
    </>
  ),
};

const LOOKS = [
  { wall: '#a9dcd0', trim: '#fff6e4', shut: '#e9806b' },
  { wall: '#9fc9ee', trim: '#f4f8ff', shut: '#f2a03d' },
  { wall: '#c8dc9a', trim: '#fff6e4', shut: '#4a6fc4' },
  { wall: '#f58f73', trim: '#fff1de', shut: '#2f7f86' },
  { wall: '#cbb6f2', trim: '#fbf3ff', shut: '#e06a92' },
  { wall: '#f9c26b', trim: '#fff1d8', shut: '#2f8f86' },
];

const House = ({ sign, art, i }) => (
  <Scene view={VIEW} className="house" aria-hidden="true">
    {(box) => (
      <Layer box={box}>
        <Facade x={4} w={232} {...NB} roof={i % 2 ? '#c95d43' : '#d9674a'} {...LOOKS[i % LOOKS.length]}>
          <g stroke={INK} strokeWidth="2.5">
            {DOORS[art] ?? DOORS.shut}
            <path d="M18 552h204v48H18z" fill={art === 'shut' ? '#8b93a3' : ['#1d5a86', '#8f2d22', '#1f6b4f', '#5a3d9e'][i % 4]} strokeWidth="3" />
          </g>
          <text x="120" y="588" className="st-sign" style={sign.length > 9 ? { fontSize: 28 } : undefined}>
            {sign}
          </text>
        </Facade>
        <path d="M-40 790h320v60H-40z" fill="#e6d8c3" stroke={INK} strokeWidth="3" />
      </Layer>
    )}
  </Scene>
);

/* A terrace of shophouses, one per entry, oldest first. The last one is always free. */
const Terrace = ({ entries }) => (
  <div className="tr-w" role="region" tabIndex={0} aria-label="My jobs and studies, oldest first">
    <ol className="tr">
      {entries.map((e, i) => (
        <li key={e.role + e.when}>
          <House sign={e.shop.sign} art={e.shop.art} i={i} />
          <time>{e.when}</time>
          <h3>{e.org}</h3>
          <p className="tr-r">{e.role}</p>
          <p>{e.brief}</p>
        </li>
      ))}
      <li>
        <House sign="Next" art="shut" i={entries.length} />
        <time>Soon</time>
        <h3>Your team?</h3>
        <p className="tr-r">This shop is still free</p>
        <p>
          <a href="#contact">Say hello</a> if you have a problem that would fit in it.
        </p>
      </li>
    </ol>
  </div>
);

export default Terrace;

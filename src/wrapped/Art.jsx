import Iz from '../scenes/Iz.jsx';
import Postcard from '../scenes/Postcards.jsx';
import Poster, { Bot } from '../scenes/Posters.jsx';
import { THINGS } from '../scenes/things.jsx';
import { range } from '../scenes/range.js';

const INK = 'var(--night)';
const { sin, cos, PI } = Math;

/* The drawings on the Wrapped's cards (content/wrapped.js names them). Each stands at the bottom of its card, 360 wide and
   400 high, and moves once when it arrives. */
const Pic = ({ children }) => (
  <svg viewBox="0 0 360 400" preserveAspectRatio="xMidYMax meet" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {children}
  </svg>
);
const Ground = ({ c = '#fff7e6' }) => <path d="M-400 372h1200v200H-400z" fill={c} />;

const Confetti = () => (
  <g strokeWidth="2">
    {range(26).map((i) => (
      <path
        key={i}
        className="yr-bit"
        style={{ '--i': i }}
        d={i % 3 ? 'M0 0h10v6H0z' : 'M4 0a4 4 0 1 0 .1 0z'}
        transform={`translate(${(i * 97) % 350} ${(i * 61) % 190}) rotate(${i * 37})`}
        fill={['var(--clay)', 'var(--sage)', 'var(--aqua)', 'var(--pink)', '#fff'][i % 5]}
      />
    ))}
  </g>
);

const ART = {
  hello: () => (
    <Pic>
      <Ground c="var(--clay)" />
      <Confetti />
      <text x="180" y="206" className="yr-num">
        26
      </text>
      <ellipse cx="180" cy="380" rx="72" ry="9" fill={INK} opacity=".25" stroke="none" />
      <Iz pose="wave" x={180} y={256} s={1.42} legs />
    </Pic>
  ),
  cap: () => (
    <Pic>
      <Ground c="#5a3d9e" />
      <Confetti />
      <ellipse cx="180" cy="380" rx="72" ry="9" fill={INK} opacity=".25" stroke="none" />
      <Iz pose="cheer" x={180} y={256} s={1.42} legs />
      <g className="yr-cap">
        <path d="M180 14l74 26-74 27-74-27z" fill={INK} />
        <path d="M144 55v22c14 14 58 14 72 0V55l-36 13z" fill="#3b3f55" />
        <path d="M180 40l52 16v26" fill="none" stroke="var(--amber)" strokeWidth="4" />
        <path d="M226 82h12l3 18h-18z" fill="var(--amber)" />
      </g>
    </Pic>
  ),
  podium: () => (
    <Pic>
      <Ground c="#1f6b4f" />
      <Confetti />
      <path d="M36 262h136v112H36z" fill="#fff7e6" />
      <path d="M172 216h152v158H172z" fill="var(--amber)" />
      <text x="104" y="348" className="yr-step">
        2
      </text>
      <text x="248" y="348" className="yr-step">
        1
      </text>
      <Iz pose="cheer" x={104} y={196} s={0.86} legs />
      {/* the cup */}
      <g className="yr-pop">
        <path d="M216 100h64v34c0 26-14 38-32 38s-32-12-32-38z" fill="#fff" />
        <path d="M216 110h-16c-4 24 6 36 22 38M280 110h16c4 24-6 36-22 38" fill="none" strokeWidth="6" />
        <path d="M242 172h12v20h-12zM222 192h52v20h-52z" fill="#fff" />
        <path d="M248 112l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z" fill="var(--clay)" />
      </g>
    </Pic>
  ),
  japan: () => (
    <div className="yr-prints">
      {[
        ['japan-pagoda', 'Chureito Pagoda'],
        ['japan-fuji', 'Mount Fuji'],
      ].map(([src, name]) => (
        <figure key={src}>
          <img src={`/assets/loves/${src}.webp`} width="900" height="1200" alt="" />
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div>
  ),
  bots: () => (
    <Pic>
      <Ground c="#8f2d22" />
      {/* two systems of five, and the one that directs each */}
      {[0, 1].map((r) => (
        <g key={r} className="yr-crew" style={{ '--i': r }}>
          <path d={`M22 ${150 + r * 196}h316`} strokeWidth="16" />
          <path d={`M22 ${150 + r * 196}h316`} stroke="#c8ccd6" strokeWidth="9" />
          {range(5).map((i) => (
            <Bot key={i} x={52 + i * 64} y={86 + r * 196} s={0.62} i={i} c={['var(--amber)', 'var(--sage)', 'var(--aqua)', 'var(--pink)', 'var(--lilac)'][(i + r * 2) % 5]} />
          ))}
        </g>
      ))}
    </Pic>
  ),
  clock: () => (
    <Pic>
      <Ground c="#1d5a86" />
      <path d="M150 30h60v26h-60zM166 14h28v16h-28zM274 84l22-22 14 14-22 22z" fill="#fff7e6" />
      <circle cx="180" cy="206" r="142" fill="#fff7e6" strokeWidth="5" />
      <circle cx="180" cy="206" r="118" fill="#fff" />
      <path className="yr-30" d="M180 206V88a118 118 0 0 1 0 236z" fill="var(--clay)" />
      <path d={`M180 206V88a118 118 0 0 1 59 ${(118 - 118 * cos(PI / 6)).toFixed(1)}z`} fill="var(--sage)" />
      <path d={range(12).map((i) => `M${(180 + 102 * sin((i * PI) / 6)).toFixed(1)} ${(206 - 102 * cos((i * PI) / 6)).toFixed(1)}L${(180 + 112 * sin((i * PI) / 6)).toFixed(1)} ${(206 - 112 * cos((i * PI) / 6)).toFixed(1)}`).join('')} strokeWidth="5" />
      <g className="yr-hand">
        <path d="M180 206V112" strokeWidth="8" />
      </g>
      <circle cx="180" cy="206" r="10" fill={INK} />
    </Pic>
  ),
  ninety: () => (
    <Pic>
      {/* ninety of them, ticked off one after the other */}
      {range(90).map((i) => (
        <g key={i} transform={`translate(${27 + (i % 10) * 34} ${30 + Math.floor(i / 10) * 34})`}>
          <rect x="-13" y="-13" width="26" height="26" rx="6" fill="#fff" strokeWidth="2.4" />
          <g className="yr-tick" style={{ '--i': i }}>
            <rect x="-13" y="-13" width="26" height="26" rx="6" fill="var(--sage)" strokeWidth="2.4" />
            <path d="M-6 0l4 5 8-10" fill="none" strokeWidth="3.4" />
          </g>
        </g>
      ))}
      <Ground c="var(--clay)" />
    </Pic>
  ),
  app: () => (
    <>
      <div className="yr-poster">
        <Poster slug="iz-finance" />
      </div>
      <Pic>
        <Ground c="var(--amber)" />
        <Iz pose="game" x={180} y={372} s={1.5} />
      </Pic>
    </>
  ),
  films: () => (
    <div className="yr-tv">
      <ul>
        {[
          ['Project Hail Mary', 'Masterpiece', 'var(--sage)'],
          ['The Odyssey', 'Masterpiece', 'var(--amber)'],
          ['Avengers: Doomsday', 'Disappointing', 'var(--pink)'],
        ].map(([film, says, c], i) => (
          <li key={film} style={{ '--i': i, background: c }}>
            <b>{film}</b>
            <span>{says}</span>
          </li>
        ))}
      </ul>
      <svg viewBox="-6 -20 168 156" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="none" aria-hidden="true">
        {THINGS.tv.draw}
      </svg>
    </div>
  ),
  food: () => (
    <Pic>
      <Ground c="#1f6b4f" />
      <Iz pose="eat" x={180} y={232} s={1.5} />
      <path d="M-300 232h960v26H-300z" fill="#fff" />
      <path d="M-300 258h960v114H-300z" fill="#b5553c" />
      <g transform="translate(36 136)" fill="none">
        <g transform="translate(-30 0)">{THINGS.food.draw}</g>
      </g>
      <g transform="translate(150 276) scale(1.05)" fill="none">
        {THINGS.play.draw}
      </g>
    </Pic>
  ),
  song: () => (
    <Pic>
      <Ground c="#1d5a86" />
      <g transform="translate(54 210) scale(1.75)" fill="none" className="tuned">
        {THINGS.radio.draw}
      </g>
    </Pic>
  ),
  december: () => (
    <div className="yr-cards">
      <Postcard name="shanxi" />
      <Postcard name="genting" />
    </div>
  ),
  end: () => (
    <Pic>
      <Iz pose="peace" x={180} y={350} s={1.8} />
    </Pic>
  ),
};

const Art = ({ name }) => {
  const Drawing = ART[name];
  return <Drawing />;
};

export default Art;

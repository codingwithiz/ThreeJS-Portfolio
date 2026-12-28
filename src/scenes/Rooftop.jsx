import { useRef } from 'react';
import { Link } from 'react-router-dom';

import { PROJECTS } from '../live/projects.js';
import { play } from '../sound/sound.js';
import { useRadio } from '../sound/radio.js';
import Fireworks from './Fireworks.jsx';
import Iz from './Iz.jsx';
import Rain, { Umbrella } from './Rain.jsx';
import Scene, { Layer, Spot } from './Scene.jsx';
import { Cat, CatSpot, Far, Mid, Pot, Train, usePan } from './Street.jsx';
import { usePastime } from './pastime.js';
import { range } from './range.js';
import { useWeather } from './weather.js';
import './rooftop.css';

const INK = 'var(--night)';
const VIEW = [0, 0, 1600, 900];

/* Each project as a group of stars, 120 by 90: its stars, then which of them are joined. */
const STARS = {
  // a robot's head
  'maxis-agents': [[[30, 34], [88, 34], [88, 76], [30, 76], [59, 34], [59, 10], [47, 54], [72, 54]], '0-1-2-3-0 4-5'],
  // a line going up
  'iz-finance': [[[10, 74], [36, 50], [58, 62], [86, 26], [108, 10], [88, 10], [108, 30]], '0-1-2-3-4 5-4-6'],
  // a pair of quote marks
  crux: [[[22, 20], [46, 20], [46, 42], [28, 68], [72, 20], [96, 20], [96, 42], [78, 68]], '0-1-2-3 4-5-6-7'],
  // a phone
  bina: [[[38, 6], [82, 6], [82, 84], [38, 84], [60, 72], [48, 24], [72, 24]], '0-1-2-3-0 5-6'],
  // water
  urbanfloodbench: [[[6, 34], [32, 14], [60, 34], [88, 14], [114, 34], [6, 72], [32, 52], [60, 72], [88, 52], [114, 72]], '0-1-2-3-4 5-6-7-8-9'],
  // a hexagon on the map
  niagamap: [[[60, 6], [94, 26], [94, 64], [60, 84], [26, 64], [26, 26], [60, 45]], '0-1-2-3-4-5-0 6-0 6-2 6-4'],
  // a tree and its roots
  akarswarm: [[[60, 64], [60, 38], [30, 28], [60, 8], [90, 28], [32, 84], [88, 84]], '0-1-2 1-3 1-4 5-0-6'],
};
// where each group is in the sky
const AT = [
  [124, 142],
  [350, 214],
  [574, 128],
  [800, 214],
  [1026, 128],
  [1250, 214],
  [1476, 142],
];

const Group = ({ slug }) => {
  const [stars, lines] = STARS[slug];
  const d = lines
    .split(' ')
    .map((l) => 'M' + l.split('-').map((i) => stars[i].join(' ')).join('L'))
    .join('');
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <path d={d} />
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 ? 3 : 4} style={{ '--i': i }} />
      ))}
    </svg>
  );
};

/* a string of bulbs from one pole to the next */
const Bulbs = ({ from: [x1, y1], to: [x2, y2], sag = 46, n = 9 }) => (
  <g>
    <path d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`} fill="none" stroke={INK} strokeWidth="2.5" />
    {range(n).map((i) => {
      const t = (i + 0.5) / n;
      const y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * ((y1 + y2) / 2 + sag * 2) + t * t * y2;
      const x = x1 + (x2 - x1) * t;
      return (
        <g key={i} className="rf-bulb" style={{ '--i': i }}>
          <circle cx={x} cy={y + 12} r="30" fill="url(#rf-glow)" />
          <path d={`M${x} ${y}v5`} stroke={INK} strokeWidth="4" />
          <circle cx={x} cy={y + 11} r="6.5" fill="#ffe08a" stroke={INK} strokeWidth="2" />
        </g>
      );
    })}
  </g>
);

const Tank = () => (
  <g stroke={INK} strokeWidth="3">
    <path d="M112 566l-8 116M236 566l8 116M112 620h124M116 566l118 108M232 566L114 674" strokeWidth="6" />
    <path d="M96 556h156v14H96z" fill="#5b5f86" />
    <path d="M108 556V452c0-14 132-14 132 0v104z" fill="#8f94bd" />
    <path d="M108 452c0 14 132 14 132 0M108 484c0 12 132 12 132 0M108 516c0 12 132 12 132 0" fill="none" strokeWidth="2" />
    <path d="M150 442v-10h48v10" fill="#5b5f86" />
    {/* the aerial */}
    <path d="M356 682V470M318 492h76M328 510h56M338 528h36" strokeWidth="5" />
  </g>
);

const Hut = () => (
  <g stroke={INK} strokeWidth="3">
    <path d="M1330 486h232v240h-232z" fill="#c97a68" />
    <path d="M1314 470h264v18h-264z" fill="#8d4f4a" />
    <path d="M1398 552h96v174h-96z" fill="#ffcf7a" />
    <path d="M1398 726l96-34v34z" fill="#e39a4f" stroke="none" />
    <path d="M1494 552l52 22v170l-52-18z" fill="#3f6f86" />
    <circle cx="1536" cy="660" r="4.5" fill="#ffd23f" />
    <path d="M1424 520h44v14h-44z" fill="#ffe9b8" />
  </g>
);

const Racket = () => (
  <g stroke={INK} strokeWidth="3" transform="translate(1286 728) rotate(14)">
    <path d="M0 0v-62" strokeWidth="8" />
    <path d="M0 0v-62" stroke="#ff6b3d" strokeWidth="3.5" />
    <ellipse cx="0" cy="-86" rx="21" ry="28" fill="#fff" fillOpacity=".5" strokeWidth="7" />
    <path d="M-10-108v44M0-112v52M10-108v44M-18-98h36M-20-86h40M-18-74h36" strokeWidth="1.2" />
    <ellipse cx="0" cy="-86" rx="21" ry="28" fill="none" stroke="#ff6b3d" strokeWidth="3" />
    <g transform="translate(-34 -4) rotate(-40)">
      <path d="M0-6l-9-20h18z" fill="#fff" />
      <circle r="6" fill="#ff6b3d" />
    </g>
  </g>
);

const Deck = () => (
  <g stroke={INK} strokeWidth="3">
    {/* the wall around the roof */}
    <path d="M-60 652h1720v48H-60z" fill="#7c5a86" />
    <path d={range(22).map((i) => `M${-40 + i * 80} 668h50v22h-50z`).join('')} fill="#5a3f6b" strokeWidth="2" />
    <path d="M-60 640h1720v14H-60z" fill="#a4789f" />
    <path d="M-60 700h1720v260H-60z" fill="#4d3d63" />
    <path d={range(13).map((i) => `M${800 + (i - 6) * 130} 700l${(i - 6) * 90} 260`).join('') + 'M-60 742h1720M-60 806h1720'} strokeWidth="2" opacity=".35" />
  </g>
);

const Table = () => (
  <g stroke={INK} strokeWidth="3">
    <path d="M690 790l-10 52M910 790l10 52M722 794l-4 30M878 794l4 30" strokeWidth="9" />
    <path d="M660 772h280v20H660z" fill="#c9935c" />
    <path d="M660 782h280" strokeWidth="1.5" opacity=".6" />
    {/* two cups, a plate of kaya toast */}
    <path d="M700 772v-20h34v20zM734 756h7v9h-7" fill="#fff7e6" />
    <path d="M866 772c0-7 50-7 50 0z" fill="#8ee3f5" />
    <path d="M872 766l8-14h34l-6 14z" fill="#f0c47d" />
    <path className="rf-steam" d="M712 744c-6-8 6-11 0-20M724 742c-6-8 6-11 0-20" fill="none" stroke="#fff" />
  </g>
);

/* In the rain the table gets the big umbrella of every coffee shop that spills onto the pavement. */
const Pole = () => (
  <g className="wet-umb">
    <path d="M905 850V500" stroke={INK} strokeWidth="12" />
    <path d="M905 848V500" stroke="#c9935c" strokeWidth="6" />
  </g>
);
const Parasol = () => (
  <g className="wet-umb" stroke={INK} strokeWidth="3">
    <path d="M590 588c30-66 130-108 205-108s175 42 205 108l-6 26c-18-12-50-12-66 0-18-12-48-12-66 0-18-12-46-12-66 0-18-12-46-12-66 0-18-12-48-12-66 0-16-12-50-12-68 0z" fill="#fff7e6" />
    <path d="M590 588c30-66 130-108 205-108-60 22-112 62-131 108zM728 588c8-46 36-88 67-108 31 20 60 62 68 108zM1000 588c-30-66-130-108-205-108 62 22 116 62 135 108z" fill="#e8412f" />
    <path d="M590 588h410M795 480v-14" />
  </g>
);

const UP_HERE = ['wave', 'kopi', 'music', 'stretch', 'peace'];

/* The roof of the kopitiam, always at night. The seven groups of stars are the seven projects, and the sky takes fireworks. */
const Rooftop = ({ onAsk }) => {
  const [pose, next] = usePastime(UP_HERE, 9000);
  const music = useRadio() === 'playing';
  const [pan] = usePan();
  const { wet } = useWeather();
  const burst = useRef(null);
  const fire = (e) => {
    const r = e.currentTarget.closest('.scene').getBoundingClientRect();
    play('firework');
    // a key has no place on the screen
    if (e.detail === 0) burst.current(0.2 + Math.random() * 0.6, 0.15 + Math.random() * 0.2);
    else burst.current((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  };
  return (
    <div className="st-w night rf-w">
      <div className="st-pan" ref={pan}>
        <Scene view={VIEW} air="out" light="night" className="st rf">
          {(box) => (
            <>
              <div className="sky" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <Layer box={box} depth={-3}>
                <defs>
                  <radialGradient id="rf-glow">
                    <stop offset="0" stopColor="#ffd98a" stopOpacity=".7" />
                    <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <g fill="#fff7e6">
                  {range(130).map((i) => (
                    <circle key={i} className={i % 6 ? undefined : 'rf-tw'} style={{ '--i': i }} cx={(i * 397) % 1600} cy={20 + ((i * 173) % 470)} r={i % 7 ? 1.2 : 2.2} opacity=".7" />
                  ))}
                </g>
                <circle className="rf-moon" cx="1130" cy="352" r="34" fill="#fff3cf" />
              </Layer>
              <Fireworks sky={burst} />
              <Layer box={box} depth={-8} className="rise r1">
                <g transform="translate(76 292) scale(.86)">
                  <Far />
                </g>
              </Layer>
              <Layer box={box} depth={-13} className="rise r2">
                <g transform="translate(0 236)">
                  <Mid />
                  <Train />
                </g>
              </Layer>
              <Layer box={box} depth={-20} className="rise r3">
                <Tank />
                <Deck />
                <Hut />
                <g transform="translate(92 -170)">
                  <Cat />
                  {wet && <Umbrella />}
                </g>
                <path d="M620 700V424M1000 700V424" stroke={INK} strokeWidth="9" />
                <path d="M620 698V426M1000 698V426" stroke="#8d6a4a" strokeWidth="4" />
                <Bulbs from={[240, 462]} to={[620, 428]} />
                <Bulbs from={[620, 428]} to={[1000, 428]} />
                <Bulbs from={[1000, 428]} to={[1330, 484]} n={8} />
              </Layer>
              <Layer box={box} depth={-26} className="rise r4">
                <ellipse cx="800" cy="840" rx="250" ry="24" fill={INK} opacity=".3" />
                {wet && <Pole />}
                <Iz pose={pose} x={800} y={774} s={1.36} music={music} />
                {wet && <Parasol />}
                <Table />
                <Racket />
                <g transform="translate(0 32)">
                  <Pot x={430} s={1.2} c="var(--aqua)" />
                  <Pot x={500} s={0.8} c="var(--pink)" />
                </g>
              </Layer>
              <Rain />
              <Spot at={[0, 0, 1600, 560]} className="rf-sky" onClick={fire} aria-label="Set off a firework" />
              {PROJECTS.map((p, i) => (
                <Spot key={p.slug} as={Link} to={`/work/${p.slug}`} at={[AT[i][0] - 62, AT[i][1] - 46, 124, 92]} depth={-3} className="rf-g">
                  <Group slug={p.slug} />
                  <b>{p.name}</b>
                </Spot>
              ))}
              <Spot as={Link} to="/rally" at={[1226, 594, 96, 140]} depth={-26} className="rf-ra" aria-label="Play badminton with me">
                <span>Play a rally</span>
              </Spot>
              <Spot at={[738, 606, 124, 160]} depth={-26} onClick={() => next()} aria-label="Ing Zhen. Press to see something else" className="rf-me" />
              <CatSpot at={[990, 578, 98, 66]} depth={-20} up onAsk={onAsk} />
            </>
          )}
        </Scene>
      </div>
    </div>
  );
};

export default Rooftop;

import { play } from '../sound/sound.js';
import { pressRadio, useRadio } from '../sound/radio.js';
import { stamp } from '../stamps/stamps.js';
import Iz from './Iz.jsx';
import Rain from './Rain.jsx';
import Scene, { Layer, Spot } from './Scene.jsx';
import { usePastime } from './pastime.js';
import { range } from './range.js';
import { Cat, CatSpot, Far, Mid, Train, Facade, NB } from './Street.jsx';
import { THINGS } from './things.jsx';
import './kopitiam.css';

const INK = 'var(--night)';
const VIEW = [0, 0, 1600, 800];

/* Where each thing stands. y is the top of its box. */
const PLACE = {
  tv: [540, 163],
  radio: [506, 488],
  books: [656, 486],
  food: [924, 506],
  play: [722, 580],
  case: [934, 664],
  frame: [922, 194],
};

const arch = (x1, x2, top, spring) =>
  `M${x1} 592V${spring}C${x1} ${top + (spring - top) * 0.35} ${mid(x1, x2, 0.2)} ${top} ${mid(x1, x2, 0.5)} ${top}S${x2} ${top + (spring - top) * 0.35} ${x2} ${spring}V592z`;
const mid = (a, b, t) => a + (b - a) * t;
const ARCHES = [
  [70, 496],
  [548, 1052],
  [1104, 1530],
].map(([a, b]) => arch(a, b, 112, 250));

/* What he does while you look around, what each of those is called, and the sound it makes when you ask for it. Pointing at
   a thing makes him pick up the matching one. */
const DAY = ['kopi', 'read', 'lift', 'game', 'smash', 'eat', 'music', 'wave'];
const IS = {
  kopi: ['Kopi break', 'cup'],
  read: ['Reading', 'page'],
  lift: ['Gym day', 'clank'],
  game: ['FC Mobile', 'whistle'],
  smash: ['Badminton', 'smash'],
  eat: ['Makan time', 'cup'],
  music: ['My playlist', 'radio'],
  wave: ['Hello!', 'wood'],
};
const WITH = { food: 'eat', books: 'read', play: 'smash', radio: 'music', frame: 'wave' };

/* floor tiles in one-point perspective */
const EYE = [800, 430];
const row = (i) => 592 + 260 * (i / 8) ** 1.7;
const col = (i, y) => EYE[0] + ((i - 16) * 120 * (y - EYE[1])) / (852 - EYE[1]);
const TILES = range(8)
  .flatMap((r) =>
    range(32)
      .filter((c) => (r + c) % 2)
      .map((c) => {
        const [a, b] = [row(r), row(r + 1)];
        return `M${col(c, a).toFixed(1)} ${a.toFixed(1)}L${col(c + 1, a).toFixed(1)} ${a.toFixed(1)}L${col(c + 1, b).toFixed(1)} ${b.toFixed(1)}L${col(c, b).toFixed(1)} ${b.toFixed(1)}z`;
      }),
  )
  .join('');

const Across = () => (
  <g transform="translate(0 124) scale(.592)">
    {[
      ['#f6b6a4', '#2f8f86'],
      ['#a9dcd0', '#e9806b'],
      ['#f7cf8a', '#4a6fc4'],
      ['#cbb6f2', '#f2a03d'],
      ['#9fc9ee', '#e06a92'],
      ['#f3b8c6', '#2f7f86'],
      ['#c8dc9a', '#b8504a'],
      ['#f9c26b', '#4ba392'],
      ['#a9dcd0', '#5a3d9e'],
      ['#f6b6a4', '#4a6fc4'],
      ['#cbb6f2', '#4ba392'],
      ['#f7cf8a', '#e06a92'],
    ].map(([wall, shut], i) => (
      <Facade key={i} x={-20 + i * 232} w={232} {...NB} wall={wall} trim="#fff6e4" shut={shut}>
        <path d={`M${i * 232 + 4} 640h184v150H${i * 232 + 4}z`} fill={i % 3 ? 'var(--room)' : '#4c6f8f'} stroke={INK} strokeWidth="3" />
        <path d={`M${i * 232 - 4} 612h200l12 34H${i * 232 - 16}z`} fill={['var(--clay)', 'var(--aqua)', 'var(--sage)', 'var(--pink)'][i % 4]} stroke={INK} strokeWidth="3" />
      </Facade>
    ))}
    <path d="M-200 790h3200v120H-200z" fill="#6b6880" />
    <path d={range(24).map((i) => `M${-120 + i * 130} 850h70`).join('')} stroke="#e8e2d4" strokeWidth="7" />
  </g>
);

const Fan = ({ x }) => (
  <g transform={`translate(${x} 0)`} stroke={INK} strokeWidth="3">
    <path d="M0-20V62" strokeWidth="7" />
    <g transform="translate(0 78) scale(1 .26)">
      <g className="kp-fan">
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d="M18-14L150-30v60L18 14z" fill="#c9935c" transform={`rotate(${a})`} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </g>
    <ellipse cx="0" cy="72" rx="24" ry="13" fill="#fff1d8" />
  </g>
);

const Room = () => (
  <g>
    <path d={`M-60-60h1720v660H-60z${ARCHES.join('')}`} fillRule="evenodd" fill="var(--kwall)" stroke={INK} strokeWidth="3" />
    {/* a tiled band at the bottom of every pillar */}
    {[
      [-60, 130],
      [496, 52],
      [1052, 52],
      [1530, 130],
    ].map(([x, w]) => (
      <g key={x}>
        <path d={`M${x} 440h${w}v160h-${w}z`} fill="#4fa88f" stroke={INK} strokeWidth="3" />
        <path d={range(Math.ceil(w / 26)).map((i) => `M${x + i * 26} 440v160`).join('') + `M${x} 480h${w}M${x} 520h${w}M${x} 560h${w}`} stroke={INK} strokeWidth="1.2" opacity=".4" />
        <path d={`M${x - 5} 432h${w + 10}v12h-${w + 10}zM${x - 5} 244h${w + 10}v14h-${w + 10}z`} fill="#fff6e4" stroke={INK} strokeWidth="3" />
      </g>
    ))}
    {ARCHES.map((d) => (
      <path key={d} d={d} fill="none" stroke={INK} strokeWidth="15" />
    ))}
    {ARCHES.map((d) => (
      <path key={d} d={d} fill="none" stroke="#d9674a" strokeWidth="9" />
    ))}
    <path d="M-60-60h1720v98H-60z" fill="#8c4a34" stroke={INK} strokeWidth="3" />
    <path d={range(18).map((i) => `M${-50 + i * 100}-60v98`).join('')} stroke={INK} strokeWidth="2" opacity=".5" />
    {/* floor */}
    <path d="M-60 592h1720v300H-60z" fill="#f1dfc0" stroke={INK} strokeWidth="3" />
    <path d={TILES} fill="#c9705a" />
    <path d="M-60 592h1720v16H-60z" fill={INK} opacity=".16" />
  </g>
);

const Left = () => (
  <g stroke={INK} strokeWidth="3">
    {/* the kopi counter */}
    <path d="M-60 520h440v230H-60z" fill="#b5553c" />
    <path d="M-60 506h456v18H-60z" fill="#fff6e4" />
    {range(4).map((i) => (
      <path key={i} d={`M${-34 + i * 104} 548h84v172h-84z`} fill="#c96a4d" />
    ))}
    {range(4).map((i) => (
      <path key={i} d={`M${8 + i * 104} 604l22 30-22 30-22-30z`} fill="#fff1d8" strokeWidth="2.5" />
    ))}
    {/* jars */}
    {range(3).map((i) => (
      <g key={i} transform={`translate(${6 + i * 62} 0)`}>
        <path d="M0 446c0-10 48-10 48 0v60H0z" fill="#dff1f2" />
        <path d="M3 468h42v35H3z" fill={['#e8a552', '#8a4b2a', '#f3c9d3'][i]} stroke="none" />
        <path d="M4 480h40M4 492h40" stroke="#fff" strokeWidth="2" opacity=".6" />
        <path d="M-2 432h52v10H-2z" fill="#e8412f" />
      </g>
    ))}
    {/* pot, kettle and the cloth strainer */}
    <path d="M222 506v-58h56v58zM278 462h14l12-16" fill="#c8ccd6" />
    <path d="M228 448h44l-6-12h-32z" fill="#c8ccd6" />
    <path className="kp-steam" d="M242 424c-9-12 9-18 0-32M262 420c-9-12 9-18 0-32" fill="none" stroke="#fff" strokeWidth="5" />
    <path d="M330 506v-44h34v44z" fill="#c8ccd6" />
    <path d="M326 448h52l22-4" fill="none" strokeWidth="5" />
    <path d="M330 452h34l-8 40c-4 8-14 8-18 0z" fill="#8a4b2a" />
  </g>
);

const Right = () => (
  <g stroke={INK} strokeWidth="3">
    {/* the menu */}
    <path d="M1206 38v70M1410 38v70" strokeWidth="4" />
    <path d="M1184 108h248v168h-248z" fill="#8a4b2a" />
    <path d="M1196 120h224v144h-224z" fill="#1f4a41" />
    {[
      ['Kopi O', '1.80'],
      ['Teh tarik', '2.20'],
      ['Roti bakar', '2.50'],
      ['Nasi lemak', '4.50'],
    ].map(([t, p], i) => (
      <g key={t} className="kp-menu">
        <text x="1212" y={152 + i * 32}>
          {t}
        </text>
        <text x="1404" y={152 + i * 32} textAnchor="end">
          {p}
        </text>
      </g>
    ))}
    {/* stools, stacked */}
    {range(3).map((i) => (
      <path key={i} d={`M1236 ${756 - i * 34}l14-70h70l14 70h-14l-6-30h-58l-6 30z`} fill={i % 2 ? '#e8412f' : '#2f6fd0'} />
    ))}
    <path d="M1244 616h82v12h-82z" fill="#2f6fd0" />
    {/* the big plant */}
    <path d="M1462 690c-60-20-84-80-74-130 44 12 66 50 72 96-4-70 6-130 50-170 28 56 16 126-28 172 26-34 62-48 98-42-10 46-56 76-108 74z" fill="#3f9d6b" />
    <path d="M1462 690c-20-50-40-90-70-124M1470 684c0-70 16-140 38-192M1482 684c30-30 60-50 92-60" fill="none" strokeWidth="2" />
    <path d="M1418 684h106l-14 84h-78z" fill="var(--amber)" />
  </g>
);

const Chairs = () => (
  <g stroke={INK} strokeWidth="3">
    <ellipse cx="800" cy="772" rx="340" ry="26" fill={INK} opacity=".18" stroke="none" />
    {/* chairs behind */}
    {[532, 838, 1080].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <path d="M-40 640v-96c0-30 80-30 80 0v96" fill="none" strokeWidth="13" />
        <path d="M-40 640v-96c0-30 80-30 80 0v96" fill="none" stroke="#9a5a34" strokeWidth="7" />
        <path d="M-18 530v90M0 526v94M18 530v90" strokeWidth="9" />
        <path d="M-18 530v90M0 526v94M18 530v90" stroke="#9a5a34" strokeWidth="4" />
      </g>
    ))}
  </g>
);

const Table = () => (
  <g stroke={INK} strokeWidth="3">
    {/* pedestal */}
    <path d="M782 660h36l8 74h-52z" fill="#6e3f28" />
    <path d="M774 730c-40 4-66 18-76 42h32c10-14 28-20 70-20s60 6 70 20h32c-10-24-36-38-76-42z" fill="#8a4b2a" />
    {/* marble top */}
    <path d="M466 606v14c0 34 150 64 334 64s334-30 334-64v-14z" fill="#8a4b2a" />
    <ellipse cx="800" cy="606" rx="334" ry="63" fill="#fdfbf7" />
    <path d="M520 622c40-14 60 4 104 24M590 590c60-6 70 14 130 10M920 652c30-16 70-6 110-26M1060 596c-30 8-40-4-70 2" fill="none" stroke="#c9cfdb" strokeWidth="3" />
  </g>
);

const Stool = () => (
  <g stroke={INK} strokeWidth="3">
    <path d="M572 786l12-84h80l12 84h-15l-6-36h-62l-6 36z" fill="#e8412f" />
    <path d="M574 692h100v14H574z" fill="#e8412f" />
    <path d="M610 720h28v12h-28z" fill={INK} opacity=".25" stroke="none" />
  </g>
);

const Kopitiam = ({ entries, open, onOpen, onAsk }) => {
  const [pose, next, setPose] = usePastime(DAY, 8000);
  const music = useRadio() === 'playing';
  const doing = music && pose === 'wave' ? 'music' : pose;
  const point = (art, on) => () => {
    document.getElementById(`kp-${art}`).classList.toggle('on', on);
    if (on && WITH[art]) setPose(WITH[art]);
  };
  return (
  <Scene view={VIEW} air="in" className="kp">
    {(box) => (
      <>
        <div className="sky" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <Layer box={box} depth={-6}>
          <g transform="translate(110 60) scale(1)">
            <Far />
          </g>
        </Layer>
        <Layer box={box} depth={-10}>
          <Mid />
          <Train />
        </Layer>
        <Layer box={box} depth={-16} className="kp-out">
          <Across />
        </Layer>
        <Rain />
        <Layer box={box} depth={-24} className="kp-room">
          <Room />
          <Fan x={283} />
          <Fan x={1317} />
          <Left />
          <Right />
          {/* the bracket the television sits on */}
          <path d="M522 292h176v10H522zM532 302l30 40" fill="#5c5f70" stroke={INK} strokeWidth="4" />
          {/* and the shelf for the photographs */}
          <path d="M906 292h166v10H906zM1062 302l-28 38" fill="#8a4b2a" stroke={INK} strokeWidth="4" />
        </Layer>
        <Layer box={box} depth={-32} className="kp-room">
          <Chairs />
          <Iz pose={doing} x={846} y={550} s={1.4} music={music} />
          <Table />
          <g transform="translate(50 0)">
            <Stool />
            <g transform="translate(-318 -118)">
              <Cat />
            </g>
          </g>
        </Layer>
        <Layer box={box} depth={-32} className="kp-things">
          {entries.map((e) => {
            const [x, y] = PLACE[e.art];
            return (
              <g key={e.art} transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="3" fill="none" className={open === e ? 'gone' : undefined}>
                <g className={`kp-t kp-${e.art} ${music && e.art === 'radio' ? 'tuned' : ''}`} id={`kp-${e.art}`}>
                  {THINGS[e.art].draw}
                </g>
              </g>
            );
          })}
        </Layer>
        <Layer box={box} depth={-28}>
          <g className="st-lit">
            <ellipse cx="800" cy="620" rx="380" ry="120" fill="url(#st-glow)" opacity=".45" />
            <ellipse cx="1310" cy="200" rx="200" ry="130" fill="url(#st-glow)" opacity=".3" />
          </g>
        </Layer>
        {entries.map((e) => {
          const [x, y] = PLACE[e.art];
          const { w, h } = THINGS[e.art];
          return (
            <Spot
              key={e.art}
              at={[x - 4, y - 4, w + 8, h + 8]}
              depth={-32}
              className="kp-spot"
              data-art={e.art}
              onPointerEnter={point(e.art, true)}
              onPointerLeave={point(e.art, false)}
              onFocus={point(e.art, true)}
              onBlur={point(e.art, false)}
              {...(e.art === 'radio'
                ? {
                    onClick: () => {
                      pressRadio();
                      stamp('kopi');
                    },
                  }
                : {
                    'aria-haspopup': 'dialog',
                    onClick: (ev) => {
                      play(e.sound);
                      onOpen(e, ev.currentTarget);
                    },
                  })}
            >
              <span>{e.art === 'radio' ? (music ? 'Pause the music' : 'Play my playlist') : e.label}</span>
            </Spot>
          );
        })}
        <Spot
          at={[784, 366, 124, 104]}
          depth={-32}
          className="kp-me"
          onClick={() => play(IS[next()][1])}
          aria-label={`Ing Zhen. ${IS[doing][0]}. Press to see something else`}
        >
          <span>{IS[doing][0]}</span>
        </Spot>
        <CatSpot at={[630, 630, 98, 66]} depth={-32} onAsk={onAsk} />
      </>
    )}
  </Scene>
  );
};

export default Kopitiam;

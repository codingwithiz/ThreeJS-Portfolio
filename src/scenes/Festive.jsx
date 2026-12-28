import Fireworks from './Fireworks.jsx';
import { range } from './range.js';
import './festive.css';

/* The street's decorations, in the street's own coordinates. Each festival in season.js can fill four places:
     sky     behind the towers
     wall    on the shops, darkened with them at night
     light   on the shops, but never darkened: lamps and flames
     floor   on the pavement, under Oyen, and what Oyen wears
   This file is only loaded when there is something to celebrate. */
const INK = 'var(--night)';
const { sin, cos, PI } = Math;

// One string along the front of every shop: where it starts and ends, and how high it hangs.
const SPANS = [
  [20, 260, 388],
  [260, 500, 388],
  [500, 700, 274],
  [700, 900, 274],
  [900, 1100, 274],
  [1100, 1340, 388],
  [1340, 1580, 388],
];
const SAG = 30;
/* `n` places on every string, as [x, y, number] */
const along = (n) =>
  SPANS.flatMap(([a, b, y], s) =>
    range(n).map((i) => {
      const t = (i + 0.5) / n;
      return [a + (b - a) * t, y + 4 * SAG * t * (1 - t), s * n + i];
    }),
  );
const Strings = ({ n, c = INK, children }) => (
  <g>
    <path d={SPANS.map(([a, b, y]) => `M${a} ${y}Q${(a + b) / 2} ${y + SAG * 2} ${b} ${y}`).join('')} fill="none" stroke={c} strokeWidth="2.5" />
    {along(n).map(([x, y, i]) => (
      <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
        <g className="fx-sway" style={{ '--i': i }}>
          {children(i)}
        </g>
      </g>
    ))}
  </g>
);

const Halo = ({ x, y, r = 30 }) => <circle cx={x} cy={y} r={r} fill="url(#st-glow)" className="fx-halo" />;

/* a flame on a wick at (x, y) */
const Flame = ({ x, y, s = 1, i = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Halo x={0} y={-8} />
    <g className="fx-flame" style={{ '--i': i }} stroke={INK} strokeWidth="2">
      <path d="M0 0c-9-3-7-12 0-21 7 9 9 18 0 21z" fill="#ffb02e" />
      <path d="M0-2c-4-2-3-6 0-10 3 4 4 8 0 10z" fill="#fff3b8" stroke="none" />
    </g>
  </g>
);

/* A bulb. `c` is its colour. */
const Bulb = ({ c, i }) => (
  <g className="fx-bulb" style={{ '--i': i }}>
    <Halo x={0} y={12} r={24} />
    <path d="M0 0v5" stroke={INK} strokeWidth="5" />
    <path d="M0 4c8 3 7 14 0 17-7-3-8-14 0-17z" fill={c} stroke={INK} strokeWidth="2" />
  </g>
);

/* ---------- Chinese New Year ---------- */
const Lantern = () => (
  <g stroke={INK} strokeWidth="2">
    <path d="M0 0v7" />
    <path d="M-15 19c0-9 7-12 15-12s15 3 15 12-7 12-15 12-15-3-15-12z" fill="#e8412f" />
    <path d="M-6 8c-4 6-4 16 0 22M6 8c4 6 4 16 0 22" fill="none" strokeWidth="1.4" />
    <path d="M-7 5h14v4H-7zM-7 29h14v4H-7z" fill="#ffd23f" />
    <path d="M0 33v12M-4 33v9M4 33v9" stroke="#ffd23f" strokeWidth="2.4" />
  </g>
);
const Couplet = ({ x, words }) => (
  <g stroke={INK} strokeWidth="2.5">
    <path d={`M${x - 17} 604h34v124h-34z`} fill="#d42a1e" />
    <path d={`M${x - 20} 598h40v8h-40zM${x - 20} 726h40v8h-40z`} fill="#ffd23f" />
    {[...words].map((w, i) => (
      <text key={i} x={x} y={630 + i * 28.5} className="fx-han">
        {w}
      </text>
    ))}
  </g>
);
const Mandarin = ({ x }) => (
  <g transform={`translate(${x} 812)`} stroke={INK} strokeWidth="2.5">
    <path d="M0-26v-24" strokeWidth="7" />
    <path d="M0-126c22 0 30 14 30 26 12 6 10 30-4 32-6 14-46 14-52 0-14-2-16-26-4-32 0-12 8-26 30-26z" fill="#2f8a5c" />
    {[[-16, -96], [8, -108], [20, -84], [-4, -82], [-22, -72], [10, -64], [28, -66]].map(([a, b]) => (
      <circle key={a} cx={a} cy={b} r="7" fill="#ff9b2e" strokeWidth="2" />
    ))}
    <path d="M-24-30h48l-6 30h-36z" fill="#d42a1e" />
    <path d="M-21-18h42" stroke="#ffd23f" strokeWidth="4" />
  </g>
);
/* Two dancers under one lion. It walks across the street, and rests in front of the photo studio when nothing may move. */
const Lion = () => (
  <g className="fx-lion">
    <g className="fx-jump" stroke={INK} strokeWidth="2.8">
      {[
        [1296, 0],
        [1322, 1],
        [1392, 1],
        [1418, 0],
      ].map(([x, odd]) => (
        <g key={x} className={odd ? 'fx-leg odd' : 'fx-leg'}>
          <path d={`M${x - 9} 768h18l3 34h-24z`} fill="#ffd23f" />
          <path d={`M${x - 13} 788h26l-2 9h-22z`} fill="#fff7e6" strokeWidth="2" />
          <path d={`M${x + 11} 812h-26c0-9 7-11 14-11h12z`} fill="#3b3f55" />
        </g>
      ))}
      {/* the cloth */}
      <path d="M1300 722c34-22 100-26 132 6 12 14 12 34 6 52-10 9-20 1-26-3-9 11-21 9-28 0-9 10-22 9-28 0-9 9-20 9-27 0-10 7-22 7-29-1z" fill="#e8412f" />
      <path d="M1330 714c-6 22-6 44-1 63M1358 707c-5 24-5 48-2 70M1388 710c5 22 3 46-4 67" fill="none" stroke="#ffd23f" strokeWidth="6" />
      <path d="M1330 714c-6 22-6 44-1 63M1358 707c-5 24-5 48-2 70M1388 710c5 22 3 46-4 67" fill="none" strokeWidth="1.4" />
      <path className="st-tail" d="M1434 738c18-6 26-22 18-34 16 4 20 26 6 40-6 6-14 8-20 6z" fill="#fff7e6" />
      {/* the head */}
      <g className="fx-nod">
        <path d="M1254 764c-22-20-22-62 6-76 26-13 62-4 70 24 6 24-4 50-26 58z" fill="#e8412f" />
        <path d="M1262 690c-4-16 6-30 16-32-2 10 4 18 12 22z" fill="#ffd23f" />
        <path d="M1318 690c12-10 26-8 32 2-10 0-16 8-18 18zM1300 682c6-14 20-18 30-12-8 4-12 10-12 18z" fill="#fff7e6" />
        <path d="M1322 716c10 14 6 40-12 54 16-2 28-14 30-30 0-12-8-22-18-24z" fill="#fff7e6" />
        <circle cx="1272" cy="712" r="13" fill="#fff" />
        <circle cx="1268" cy="713" r="6" fill={INK} stroke="none" />
        <circle cx="1303" cy="713" r="12" fill="#fff" />
        <circle cx="1299" cy="714" r="5.5" fill={INK} stroke="none" />
        <path d="M1256 700c6-8 20-10 28-3M1292 698c8-6 20-3 24 4" fill="none" stroke="#fff7e6" strokeWidth="6" />
        <path d="M1256 700c6-8 20-10 28-3M1292 698c8-6 20-3 24 4" fill="none" strokeWidth="1.4" />
        <circle cx="1287" cy="692" r="6" fill="#dff1f2" />
        <path d="M1276 730c0-8 18-8 18 0 0 6-18 6-18 0z" fill="#3ddc97" />
        <path d="M1244 742c18-9 52-9 68 0l-4 9c-18-7-42-7-60 0z" fill="#fff7e6" />
        <path className="fx-jaw" d="M1248 756c16-6 42-6 58 0-2 20-52 22-58 0z" fill="#ffd23f" />
      </g>
    </g>
  </g>
);

/* ---------- Hari Raya ---------- */
const Ketupat = ({ gold }) => (
  <g stroke={INK} strokeWidth="2">
    <path d="M0 0v6" />
    <path d="M0 5l17 17L0 39l-17-17z" fill={gold ? '#ffd23f' : '#6fc05a'} />
    <path d="M8.5 13.5l-17 17M-8.5 13.5l17 17M4.3 9.3l-17 17M12.7 17.7l-17 17M-4.3 9.3l17 17M-12.7 17.7l17 17" stroke={gold ? '#b98a12' : '#2f7a3d'} strokeWidth="2" />
    <path d="M0 39c-5 6-8 8-12 9M0 39c2 6 5 10 10 13M0 39v14" fill="none" stroke={gold ? '#b98a12' : '#2f7a3d'} strokeWidth="2.6" />
  </g>
);
const Lamps = ({ x }) => (
  <g>
    <g stroke={INK} strokeWidth="2.5">
      <path d={`M${x - 42} 812V726M${x + 42} 812V726M${x - 54} 748H${x + 54}M${x - 48} 778H${x + 48}`} strokeWidth="9" />
      <path d={`M${x - 42} 810V728M${x + 42} 810V728M${x - 52} 748H${x + 52}M${x - 46} 778H${x + 46}`} stroke="#d9b45a" strokeWidth="4" />
      {[-28, 0, 28].map((d) => (
        <path key={d} d={`M${x + d - 9} 734h18l-2 14h-14zM${x + d - 9} 764h18l-2 14h-14z`} fill="#b5553c" strokeWidth="2" />
      ))}
    </g>
  </g>
);
const LAMPS = [418, 1290];
/* the moon and its star, over the clock */
const Hilal = () => (
  <g stroke={INK} strokeWidth="3">
    <circle cx="800" cy="136" r="74" fill="url(#st-glow)" stroke="none" className="fx-halo" />
    <path d="M814 98a38 38 0 1 0 22 62 32 32 0 1 1-22-62z" fill="#ffd23f" />
    <path d="M832 112l5 11 12 1-9 8 3 12-11-6-10 6 2-12-9-8 12-1z" fill="#ffd23f" />
  </g>
);

/* ---------- Merdeka and Malaysia Day ---------- */
const star14 = (r, r2) => 'M' + range(28).map((i) => `${(sin((i * PI) / 14) * (i % 2 ? r2 : r)).toFixed(2)} ${(-cos((i * PI) / 14) * (i % 2 ? r2 : r)).toFixed(2)}`).join('L') + 'z';
/* The Jalur Gemilang, twice as wide as it is high: fourteen stripes, red first and white last, and the blue field over the
   first eight with the crescent and the star of fourteen points. It is drawn with the wave of cloth in the wind. */
const Flag = ({ h, i = 0, line = 2.5 }) => {
  const [w, s, a] = [h * 2, h / 14, h * 0.16];
  const band = (y, d) => `M0 ${y}q${w / 4} ${-a} ${w / 2} 0t${w / 2} 0v${d}q${-w / 4} ${a} ${-w / 2} 0t${-w / 2} 0z`;
  return (
    <g className="fx-wave" style={{ '--i': i }} stroke="none">
      <path d={band(0, h)} fill="#fff" />
      <path d={range(7).map((k) => band(k * 2 * s, s)).join('')} fill="#d81e2c" />
      <path d={`M0 0q${w / 4} ${-a} ${w / 2} 0v${8 * s}q${-w / 4} ${-a} ${-w / 2} 0z`} fill="#0a1f6b" />
      <g transform={`translate(${w * 0.25} ${4 * s - a * 0.5}) scale(${h / 60})`} fill="#ffcc00">
        <path d="M0-12.5a12.5 12.5 0 1 0 0 25 14 14 0 0 1 0-25z" transform="translate(-4 0)" />
        <path d={star14(9.5, 4.6)} transform="translate(8 0)" />
      </g>
      <path d={band(0, h)} fill="none" stroke={INK} strokeWidth={line} />
    </g>
  );
};
const Pole = ({ x, y, top, h, i }) => (
  <g>
    <path d={`M${x} ${y}V${top}`} stroke={INK} strokeWidth="8" />
    <path d={`M${x} ${y - 2}V${top + 2}`} stroke="#dfe4ee" strokeWidth="3.5" />
    <circle cx={x} cy={top - 4} r="5" fill="#ffd23f" stroke={INK} strokeWidth="2.5" />
    <g transform={`translate(${x + 3} ${top + 6})`}>
      <Flag h={h} i={i} />
    </g>
  </g>
);

/* ---------- Deepavali ---------- */
const Marigold = ({ c }) => (
  <g stroke={INK} strokeWidth="1.6">
    <path d={range(9).map((i) => `M0 6L${(sin((i / 9) * 2 * PI) * 11).toFixed(1)} ${(6 - cos((i / 9) * 2 * PI) * 11).toFixed(1)}`).join('')} stroke={c} strokeWidth="8" />
    <circle cy="6" r="13" fill="none" strokeDasharray="6.5 2.6" />
    <circle cy="6" r="5" fill="#fff" fillOpacity=".25" stroke="none" />
  </g>
);
const Leaf = () => <path d="M0 0c9 8 9 24 0 36-9-12-9-28 0-36zM0 4v26" fill="#3f9d6b" stroke={INK} strokeWidth="1.8" />;
/* The kolam: rings of petals, from the outside in. */
const RINGS = [
  [16, 100, 40, '#e8467c'],
  [16, 78, 34, '#ffd23f'],
  [12, 60, 30, '#2f8fd8'],
  [12, 42, 24, '#fff7e6'],
  [8, 26, 20, '#ff7a2e'],
];
const Kolam = ({ at: [x, y], sx, sy, w = 2, rings = RINGS.length }) => (
  <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} stroke={w ? INK : 'none'} strokeWidth={w}>
    {RINGS.slice(0, rings).map(([n, r, l, c]) => (
      <path
        key={r}
        d={range(n)
          .map((i) => {
            const a = (i / n) * 2 * PI;
            const p = (d, b) => `${(sin(a + b) * d).toFixed(1)} ${(-cos(a + b) * d).toFixed(1)}`;
            return `M${p(r - l, 0)}Q${p(r - l * 0.35, PI / n)} ${p(r, 0)}Q${p(r - l * 0.35, -PI / n)} ${p(r - l, 0)}z`;
          })
          .join('')}
        fill={c}
        vectorEffect="non-scaling-stroke"
      />
    ))}
    {rings === RINGS.length && <circle r="9" fill="#ffd23f" />}
  </g>
);
const Diya = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-15-9h30c0 7-6 11-15 11s-15-4-15-11zM15-9l7-4" fill="#c4572f" stroke={INK} strokeWidth="2.2" />;
const DIYAS = [
  ...range(9).map((i) => [540 + i * 65, 434, 0.86]),
  ...[296, 338, 380, 422, 1270, 1318, 1366, 1414, 1462, 1510].map((x) => [x, 808, 1]),
];

/* ---------- Christmas and New Year ---------- */
const COLOURS = ['#ff5a4d', '#3ddc97', '#ffd23f', '#6cc7ff'];
const Fir = () => (
  <g stroke={INK} strokeWidth="2.8" transform="translate(8 0)">
    <path d="M1084 812v-20" strokeWidth="13" />
    <path d="M1084 646l26 44h-14l26 42h-16l30 62h-104l30-62h-16l26-42h-14z" fill="#2f8a5c" />
    <path d="M1066 690c12 6 26 6 38 0M1054 732c18 9 44 9 62 0M1044 772c26 9 56 9 80 0" fill="none" stroke="#fff7e6" strokeWidth="3" />
    <path d="M1084 630l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd23f" />
    <path d="M1118 780h32v32h-32z" fill="#ff6b3d" />
    <path d="M1134 780v32M1118 794h32M1134 780c-14-2-12-12-4-10 4 2 4 6 4 10 0-4 2-8 6-10 8 0 6 10-6 10" fill="none" />
  </g>
);
const FIR = [[1086, 676], [1104, 702], [1078, 716], [1112, 742], [1086, 752], [1064, 780], [1102, 782], [1126, 768]];
const Wreath = () => (
  <g fill="none" stroke={INK}>
    <circle cx="800" cy="224" r="37" strokeWidth="19" />
    <circle cx="800" cy="224" r="37" stroke="#2f8a5c" strokeWidth="14" />
    <circle cx="800" cy="224" r="37" stroke="#7fd08f" strokeWidth="4" strokeDasharray="5 9" />
    {range(8).map((i) => (
      <circle key={i} cx={800 + 37 * sin(i * 0.785 + 0.4)} cy={224 - 37 * cos(i * 0.785 + 0.4)} r="4.5" fill="#ff5a4d" strokeWidth="1.6" />
    ))}
    <path d="M800 262c-16-14-28-6-24 6 4 8 14 4 24-6 10 10 20 14 24 6 4-12-8-20-24-6zM800 262l-9 22M800 262l10 22" fill="#e8412f" strokeWidth="2.4" />
  </g>
);
/* The number of the year, in bulbs, standing on the roof. */
const Year = ({ y }) => (
  <g className="fx-year">
    <path d="M536 206v-10h146v10M918 206v-10h146v10M560 206v-88M660 206v-88M940 206v-88M1040 206v-88" fill="none" stroke={INK} strokeWidth="6" />
    <circle cx="610" cy="150" r="96" fill="url(#st-glow)" className="fx-halo" />
    <circle cx="992" cy="150" r="96" fill="url(#st-glow)" className="fx-halo" />
    <text x="610" y="192">
      {String(y).slice(0, 2)}
    </text>
    <text x="992" y="192">
      {String(y).slice(2)}
    </text>
  </g>
);

/* What Oyen wears. The ears are at (902, 754) and (937, 754). */
const WEARS = {
  christmas: (
    <>
      <path d="M901 760c2-24 14-36 34-32 10 3 16 12 15 22-4-6-9-8-13-7 2 6 2 12 1 17z" fill="#e8412f" />
      <circle cx="950" cy="752" r="6" fill="#fff" />
      <path d="M898 757c12-6 32-6 44 0l-1 9c-13-5-29-5-42 0z" fill="#fff" />
    </>
  ),
  newyear: (
    <>
      <path d="M905 762l16-40 15 40c-10-5-22-5-31 0z" fill="#b9a5ff" />
      <path d="M911 748c7-3 13-3 20 1M916 735c4-2 7-2 10 0" fill="none" stroke="#ffd23f" strokeWidth="4" />
      <circle cx="921" cy="721" r="6" fill="#ff6b3d" />
    </>
  ),
  cny: (
    <>
      <path d="M902 762c0-32 37-32 37 0-12-5-25-5-37 0z" fill="#d42a1e" />
      <path d="M901 760c12-6 27-6 39 0v6c-12-5-27-5-39 0z" fill="#ffd23f" />
      <circle cx="920" cy="737" r="4.5" fill="#ffd23f" />
    </>
  ),
  raya: (
    <>
      <path d="M904 764l3-26c8-5 19-5 27 0l3 26c-11-5-22-5-33 0z" fill="#22307a" />
      <path d="M906 752c10-5 20-5 30 0" fill="none" stroke="#ffd23f" strokeWidth="2.6" />
    </>
  ),
  merdeka: (
    <>
      <path d="M962 782v-74" strokeWidth="5" />
      <g transform="translate(963 708)">
        <Flag h={22} line={1.6} />
      </g>
    </>
  ),
  deepavali: (
    <g strokeWidth="1.6">
      {range(7).map((i) => (
        <circle key={i} cx={901 + i * 6.4} cy={791 + 10 * sin((i / 6) * PI)} r="5" fill={i % 2 ? '#ffd23f' : '#ff7a2e'} />
      ))}
    </g>
  ),
};

const PARTS = {
  cny: {
    wall: () => (
      <>
        <Strings n={5}>{() => <Lantern />}</Strings>
        <Couplet x={500} words="恭喜发财" />
        <Couplet x={1100} words="万事如意" />
      </>
    ),
    light: () => along(5).map(([x, y, i]) => <Halo key={i} x={x} y={y + 18} r={34} />),
    floor: () => (
      <>
        <Mandarin x={546} />
        <Mandarin x={1086} />
      </>
    ),
    over: () => <Lion />,
  },
  raya: {
    wall: () => (
      <>
        <Strings n={6}>{(i) => <Ketupat gold={i % 2} />}</Strings>
        <path d="M526 426h548v10H526z" fill="#d9b45a" stroke={INK} strokeWidth="2.5" />
        <path d={range(9).map((i) => `M${531 + i * 65} 412h18l-2 14h-14z`).join('')} fill="#b5553c" stroke={INK} strokeWidth="2" />
      </>
    ),
    light: () => (
      <>
        <Hilal />
        {range(9).map((i) => (
          <Flame key={i} x={540 + i * 65} y={413} s={0.9} i={i} />
        ))}
      </>
    ),
    floor: () => LAMPS.map((x) => <Lamps key={x} x={x} />),
    flames: () => LAMPS.flatMap((x) => [-28, 0, 28].flatMap((d, i) => [736, 766].map((y) => <Flame key={`${x}${d}${y}`} x={x + d} y={y} s={0.8} i={i + y} />))),
  },
  merdeka: {
    wall: () => (
      <>
        <path d={SPANS.map(([a, b, y]) => `M${a} ${y}Q${(a + b) / 2} ${y + SAG * 2} ${b} ${y}`).join('')} fill="none" stroke={INK} strokeWidth="2.5" />
        {along(8).map(([x, y, i]) => (
          <path key={i} d={`M${x - 10} ${y}h20l-10 21z`} fill={['#d81e2c', '#fff', '#0a1f6b', '#ffcc00'][i % 4]} stroke={INK} strokeWidth="2" />
        ))}
        <Pole x={800} y={188} top={98} h={52} />
        <Pole x={380} y={330} top={232} h={40} i={1} />
        <Pole x={1220} y={330} top={232} h={40} i={2} />
        <Pole x={140} y={330} top={232} h={40} i={3} />
        <Pole x={1460} y={330} top={232} h={40} i={4} />
      </>
    ),
  },
  deepavali: {
    wall: () => (
      <>
        <Strings n={11}>{(i) => (i % 3 === 1 ? <Leaf /> : <Marigold c={i % 2 ? '#ff7a2e' : '#ffc02e'} />)}</Strings>
        {/* around the clock */}
        <Kolam at={[800, 224]} sx={0.74} sy={0.74} rings={2} />
        {DIYAS.slice(0, 9).map(([x, y, s]) => (
          <Diya key={x} x={x} y={y} s={s} />
        ))}
      </>
    ),
    light: () => DIYAS.slice(0, 9).map(([x, y, s], i) => <Flame key={x} x={x + 17 * s} y={y - 10 * s} s={s} i={i} />),
    floor: () => (
      <>
        <ellipse cx="770" cy="804" rx="150" ry="12" fill="#7a3b52" />
        <Kolam at={[770, 804]} sx={1.42} sy={0.115} w={0} />
        {DIYAS.slice(9).map(([x, y, s]) => (
          <Diya key={x} x={x} y={y} s={s} />
        ))}
      </>
    ),
    flames: () => DIYAS.slice(9).map(([x, y, s], i) => <Flame key={x} x={x + 17} y={y - 10} s={s} i={i} />),
  },
  christmas: {
    wall: () => <Wreath />,
    light: () => <Strings n={9}>{(i) => <Bulb c={COLOURS[i % 4]} i={i} />}</Strings>,
    floor: () => <Fir />,
    flames: () =>
      FIR.map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`} className="fx-bulb" style={{ '--i': i }}>
          <Halo x={0} y={0} r={20} />
          <circle r="5.5" fill={COLOURS[i % 4]} stroke={INK} strokeWidth="2" />
        </g>
      )),
  },
  newyear: {
    light: ({ year }) => (
      <>
        <Strings n={9}>{(i) => <Bulb c={i % 2 ? '#fff3b8' : '#ffd23f'} i={i} />}</Strings>
        <Year y={year} />
      </>
    ),
  },
};

/* One place of one festival. `wear` is Oyen's. */
const Festive = ({ season, part, year }) => {
  if (part === 'sky') return season === 'newyear' ? <Fireworks auto /> : null;
  if (part === 'wear')
    return (
      <g key={season} className="fx" stroke={INK} strokeWidth="2.5">
        {WEARS[season]}
      </g>
    );
  const Part = PARTS[season][part];
  return Part ? (
    <g key={season} className={`fx fx-${part}`}>
      <Part year={year} />
    </g>
  ) : null;
};

export default Festive;

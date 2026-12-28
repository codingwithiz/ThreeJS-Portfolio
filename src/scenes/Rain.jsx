import { flash } from '../sound/air.js';
import { useWeather } from './weather.js';
import './rain.css';

const INK = 'var(--night)';

/* The rain itself: two sheets of streaks sliding down. Put it in a Scene, after everything that is outdoors. */
const Rain = () =>
  useWeather().wet && (
    <div className="rain" aria-hidden="true">
      <i />
      <i />
    </div>
  );

/* What rain does to the street, in the street's coordinates. */
const PUDDLES = [
  [664, 806, 66, 7],
  [850, 809, 40, 5],
  [1330, 805, 72, 7],
  [1520, 809, 40, 5],
  [380, 808, 46, 6],
  [560, 868, 96, 11],
  [840, 888, 120, 11],
  [1090, 862, 84, 10],
  [1390, 884, 110, 11],
  [260, 880, 110, 11],
];
export const Puddles = () => (
  <g className="wet-in">
    {PUDDLES.map(([x, y, w, h], i) => (
      <g key={x}>
        <ellipse cx={x} cy={y} rx={w} ry={h} fill="#a9c6dd" />
        <path d={`M${x - w * 0.6} ${y - h * 0.3}h${w * 0.5}M${x + w * 0.1} ${y + h * 0.35}h${w * 0.4}`} stroke="#e4f1fa" strokeWidth="2" />
        <ellipse className="wet-ring" style={{ '--i': i }} cx={x - w * 0.2} cy={y} rx={w * 0.4} ry={h * 0.6} />
        <ellipse className="wet-ring" style={{ '--i': i + 0.5 }} cx={x + w * 0.35} cy={y} rx={w * 0.3} ry={h * 0.5} />
      </g>
    ))}
  </g>
);

/* drops off the edge of the awnings and the big sign */
const EDGES = [286, 330, 374, 418, 462, 1132, 1176, 1220, 1264, 1308, 1372, 1416, 1460, 1504, 1548];
export const Drips = () => (
  <g className="wet-in" fill="#d6ebf8" stroke={INK} strokeWidth="1.2">
    {EDGES.map((x, i) => (
      <path key={x} className="wet-drip" style={{ '--i': i }} d={`M${x} 638c4 6 4 10 0 10s-4-4 0-10z`} />
    ))}
  </g>
);

/* The scooter's cover, and an umbrella for Oyen. */
export const Cover = () => (
  <g className="wet-in" stroke={INK} strokeWidth="2.8">
    <path d="M1104 796c0-34 2-60 12-72 30-8 84-4 110-2 16 2 24 12 26 30l6 42c-14 8-22-2-34 2s-22 6-34 0-26 4-40 2-32 4-46-2z" fill="#8ecbe0" />
    <path d="M1134 726c-4 24-6 46-4 68M1172 722c2 26 0 50 2 74M1212 724c6 24 6 46 12 68" fill="none" strokeWidth="1.8" opacity=".6" />
  </g>
);
export const Umbrella = () => (
  <g className="wet-umb" stroke={INK} strokeWidth="2.8">
    <path d="M976 808V696" strokeWidth="6" />
    <path d="M976 806V700" stroke="#c9935c" strokeWidth="2.6" />
    <path d="M872 734c4-60 48-84 88-84s80 26 84 84c-14-14-32-14-42 0-14-16-30-16-42 0-12-16-30-16-42 0-12-14-32-14-46 0z" fill="#e8412f" />
    <path d="M918 734c2-40 20-72 42-84 22 12 40 44 42 84-14-16-30-16-42 0-12-16-28-16-42 0z" fill="#fff7e6" />
    <path d="M960 734v-84M960 650v-10" strokeWidth="2.6" />
  </g>
);

/* The stand by the door. In the rain one is out. */
export const Stand = ({ wet }) => (
  <g stroke={INK} strokeWidth="2.5">
    {[
      [600, '#e8412f', -7],
      [616, '#ffd23f', 0],
      [631, '#2f8f86', 8],
    ]
      .filter((u, i) => !(wet && i === 0))
      .map(([x, c, r]) => (
        <g key={x} transform={`translate(${x} 800) rotate(${r})`}>
          <path d="M0-20l-7-44c4-8 10-8 14 0z" fill={c} />
          <path d="M0-68v-14c0-9 12-9 11 0" fill="none" strokeWidth="3.4" />
        </g>
      ))}
    <path d="M592 770h47l-5 42h-37z" fill="#6f8fb3" />
    <path d="M594 782h43" strokeWidth="2" />
  </g>
);

/* A soft light behind the towers, now and then. The thunder comes after it. */
export const Bolt = () => (
  <g className="bolt" onAnimationStart={flash} onAnimationIteration={flash}>
    <ellipse cx="1130" cy="150" rx="420" ry="220" fill="url(#bolt)" />
    <path d="M1142 20l-34 82h26l-30 92 78-112h-32l34-62z" fill="#fff" />
  </g>
);
export const BoltDefs = () => (
  <radialGradient id="bolt">
    <stop offset="0" stopColor="#eaf3ff" stopOpacity=".95" />
    <stop offset="1" stopColor="#eaf3ff" stopOpacity="0" />
  </radialGradient>
);

export default Rain;

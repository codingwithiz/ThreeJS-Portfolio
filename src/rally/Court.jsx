import { Facade, Far, NB } from '../scenes/Street.jsx';
import { range } from '../scenes/range.js';

const INK = 'var(--night)';
const HOUSES = [
  ['#f6b6a4', '#2f8f86'],
  ['#a9dcd0', '#e9806b'],
  ['#f7cf8a', '#4a6fc4'],
  ['#cbb6f2', '#f2a03d'],
  ['#9fc9ee', '#e06a92'],
  ['#f3b8c6', '#2f7f86'],
  ['#c8dc9a', '#b8504a'],
  ['#f9c26b', '#4ba392'],
];

/* The lane behind the shophouses, with a court painted on it. 1000 by 1000: a phone sees the middle strip, a laptop the
   middle band, so everything that matters is within 270 to 730 across and 190 to 810 down. */
export const Lane = () => (
  <g>
    <g transform="translate(-110 60) scale(.72)" opacity=".9">
      <Far />
    </g>
    <g transform="scale(.62)">
      {HOUSES.map(([wall, shut], i) => (
        <Facade key={i} x={-160 + i * 244} w={244} {...NB} wall={wall} trim="#fff6e4" shut={shut}>
          <path d={`M${-144 + i * 244} 612h212v178h-212z`} fill="#aeb6c6" stroke={INK} strokeWidth="3" />
          <path d={range(10).map((k) => `M${-144 + i * 244} ${630 + k * 17}h212`).join('')} stroke={INK} strokeWidth="2" opacity=".5" />
        </Facade>
      ))}
    </g>
    <path d="M-600 206h2200v294H-600z" fill="#dfeaf2" opacity=".3" />
    {/* the name of the lane */}
    <g transform="translate(300 396)" stroke={INK} strokeWidth="2.5">
      <path d="M0 0h104v30H0z" fill="#1f6b4f" />
      <text x="52" y="21" className="st-road">
        Lorong IZ
      </text>
    </g>
  </g>
);

export const Floor = () => (
  <g>
    <path d="M-600 488h2200v600H-600z" fill="#2c7a84" />
    <path d="M318 500h364l330 560H-12z" fill="#3f9d6b" stroke="#fff7e6" strokeWidth="6" />
    <path d="M356 500L104 1060M644 500l252 560M500 640v420M262 596h476M238 640h524" stroke="#fff7e6" strokeWidth="5" fill="none" />
    <path d="M-600 488h2200" stroke={INK} strokeWidth="4" />
  </g>
);

export const Net = () => (
  <g>
    <path d={range(62).map((i) => `M${110 + i * 12.6} 446v64`).join('') + range(5).map((i) => `M110 ${456 + i * 12}h780`).join('')} stroke="#1b2a33" strokeWidth="1.4" opacity=".55" />
    <path d="M110 446h780" stroke={INK} strokeWidth="13" />
    <path d="M110 446h780" stroke="#fff" strokeWidth="8" />
    {[110, 890].map((x) => (
      <g key={x}>
        <path d={`M${x} 528v-88`} stroke={INK} strokeWidth="14" />
        <path d={`M${x} 526v-84`} stroke="var(--amber)" strokeWidth="8" />
      </g>
    ))}
  </g>
);

/* The shuttle, cork first, about 40 across when it is one unit large. */
export const Shuttle = () => (
  <g stroke={INK} strokeWidth="2.4">
    <path d="M-6-4l-14-34c12-6 28-6 40 0L6-4z" fill="#fff" />
    <path d="M-3-5l-7-34M3-5l7-34M0-5v-36M-13-22h26" strokeWidth="1.4" fill="none" />
    <path d="M-8-4h16c2 12-3 16-8 16s-10-4-8-16z" fill="var(--clay)" />
  </g>
);

/* The visitor's racket. (0, 0) is the middle of the strings. */
export const Racket = () => (
  <g stroke={INK}>
    <path d="M0 84v190" strokeWidth="22" />
    <path d="M0 84v90" stroke="#dfe4ee" strokeWidth="13" />
    <path d="M0 176v98" stroke="var(--accent)" strokeWidth="16" />
    <path d={range(7).map((i) => `M${-45 + i * 15} -62v124`).join('') + range(9).map((i) => `M-54 ${-60 + i * 15}h108`).join('')} strokeWidth="1.8" opacity=".55" />
    <ellipse rx="66" ry="84" fill="#fff" fillOpacity=".16" strokeWidth="19" />
    <ellipse rx="66" ry="84" fill="none" stroke="var(--amber)" strokeWidth="10" />
  </g>
);

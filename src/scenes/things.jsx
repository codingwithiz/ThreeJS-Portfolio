import { range } from './Street.jsx';

const INK = 'var(--night)';
const mix = (a, b, t) => a + (b - a) * t;

/* The six things on the table. Each is drawn in its own box (w by h) so the same drawing can stand in the kopitiam and
   on its card. A part with an `m-` class moves once when the thing is pointed at (kopitiam.css). An outline in ink means
   it can be opened. */
const Caps = () => {
  // a board of 6 by 4 squares, seen from the chair
  const at = (u, v) => [mix(mix(24, 0, v), mix(146, 170, v), u), mix(8, 58, v)];
  const quad = (c, r) => `M${[at(c / 6, r / 4), at((c + 1) / 6, r / 4), at((c + 1) / 6, (r + 1) / 4), at(c / 6, (r + 1) / 4)].map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}z`;
  const cap = (c, r, fill, cls) => {
    const [x, y] = at((c + 0.5) / 6, (r + 0.5) / 4);
    return (
      <g key={`${c}${r}`} className={cls}>
        <ellipse cx={x} cy={y + 1} rx="10" ry="5.5" fill={fill} strokeWidth="2" />
        <ellipse cx={x} cy={y - 2.5} rx="10" ry="5.5" fill={fill} strokeWidth="2" />
        <ellipse cx={x} cy={y - 2.5} rx="5" ry="2.5" fill="#fff7e6" stroke="none" />
      </g>
    );
  };
  return (
    <>
      <path d="M0 58h170v9H0z" fill="#8a4b2a" />
      <path d="M24 8h122l24 50H0z" fill="#fff1d8" />
      <path d={range(4).flatMap((r) => range(6).filter((c) => (r + c) % 2).map((c) => quad(c, r))).join('')} fill="#c0532f" strokeWidth="1" />
      {cap(0, 0, 'var(--aqua)')}
      {cap(2, 0, 'var(--aqua)')}
      {cap(5, 1, 'var(--aqua)')}
      {cap(1, 2, 'var(--amber)')}
      {cap(4, 3, 'var(--amber)')}
      {cap(3, 2, 'var(--amber)', 'm-hop')}
    </>
  );
};

export const THINGS = {
  books: {
    w: 116,
    h: 92,
    draw: (
      <>
        <path d="M6 74h100v18H6z" fill="var(--clay)" />
        <path d="M6 86h100v6H6z" fill={INK} opacity=".15" stroke="none" />
        <path d="M94 79h12M94 85h12" strokeWidth="2" />
        <path d="M14 56h92v18H14z" fill="var(--sage)" />
        <path d="M14 68h92v6H14z" fill={INK} opacity=".15" stroke="none" />
        <path d="M14 61h12M14 67h12" strokeWidth="2" />
        <path d="M4 38h92v18H4z" fill="var(--lilac)" />
        <path d="M4 50h92v6H4z" fill={INK} opacity=".15" stroke="none" />
        <path d="M20 38v18M27 38v18" strokeWidth="2" />
        <g className="m-lift">
          <path d="M18 38c18-16 32-16 40-6 8-10 22-10 40 6-18-8-32-8-40 2-8-10-22-10-40-2z" fill="#fff7e6" />
          <path d="M18 38V12C36-2 50 0 58 10v30c-8-10-22-10-40-2zM98 38V12C80-2 66 0 58 10v30c8-10 22-10 40-2z" fill="#fff7e6" />
          <path d="M25 18c10-6 20-6 27-1M25 26c10-6 20-6 27-1M65 17c7-5 17-5 27 1M65 25c7-5 17-5 27 1" fill="none" strokeWidth="2" />
          <path d="M72 3v20l5-4 5 5V5" fill="var(--clay)" strokeWidth="2" />
        </g>
      </>
    ),
  },
  radio: {
    w: 140,
    h: 104,
    draw: (
      <>
        <path d="M112 32L134 0" strokeWidth="3" fill="none" />
        <circle cx="134" cy="0" r="3.5" fill={INK} />
        <path d="M34 30v-9c0-6 4-9 9-9h50c5 0 9 3 9 9v9" fill="none" strokeWidth="6" />
        <path d="M14 104v-6M126 104v-6" strokeWidth="8" />
        <rect x="4" y="28" width="132" height="70" rx="12" fill="#d9674a" />
        <path d="M4 82h132v4c0 7-5 12-12 12H16c-7 0-12-5-12-12z" fill={INK} opacity=".16" stroke="none" />
        <circle cx="38" cy="63" r="25" fill="#fff1d8" />
        <path d="M20 53h36M16 60h44M16 67h44M20 74h36" strokeWidth="2.5" />
        <rect x="74" y="38" width="52" height="24" rx="4" fill="#ffe9b0" />
        <path d="M80 46v6M88 46v9M96 46v6M104 46v9M112 46v6M120 46v6" strokeWidth="1.8" />
        <path className="m-needle" d="M86 41v18" stroke="#e8412f" strokeWidth="3" />
        <circle cx="86" cy="78" r="8" fill="#fff1d8" />
        <circle cx="114" cy="78" r="8" fill="#fff1d8" />
        <path d="M86 78l4-5M114 78l-5-4" strokeWidth="2.5" />
        <g className="m-note" fill={INK} strokeWidth="2.5">
          <ellipse cx="10" cy="14" rx="5" ry="4" />
          <path d="M15 14V-6l12 4v8" fill="none" />
        </g>
        <g className="m-note m-late" fill={INK} strokeWidth="2.5">
          <ellipse cx="66" cy="-2" rx="5" ry="4" />
          <path d="M71-2v-20" fill="none" />
        </g>
      </>
    ),
  },
  tv: {
    w: 156,
    h: 128,
    draw: (
      <>
        <path d="M66 22L44-6M76 22l26-30" fill="none" />
        <circle cx="43" cy="-7" r="3.5" fill={INK} />
        <circle cx="103" cy="-9" r="3.5" fill={INK} />
        <rect x="4" y="22" width="148" height="98" rx="12" fill="#b5653a" />
        <path d="M4 102h148v6c0 7-5 12-12 12H16c-7 0-12-5-12-12z" fill={INK} opacity=".18" stroke="none" />
        <path d="M22 120l-5 8M134 120l5 8" strokeWidth="5" />
        <rect x="14" y="32" width="98" height="76" rx="16" fill="#17233f" />
        <g className="m-screen" stroke="none">
          <path d="M18 46c0-6 6-10 12-10h66c6 0 12 4 12 10v24H18z" fill="#8ee3f5" />
          <path d="M18 70h90v24c0 6-6 10-12 10H30c-6 0-12-4-12-10z" fill="#3f9d6b" />
          <path d="M60 72h6l20 32H40z" fill="#565468" />
          <path d="M62 78h2l1 6h-4zM60 90h6l2 9H58z" fill="#fff7e6" />
          <circle cx="92" cy="50" r="7" fill="#ffd23f" />
          <g className="tv-car">
            <path d="M42 86h28v-8l-6-10H50l-8 10z" fill="#e8412f" />
            <path d="M51 71h6v7h-9zM60 71h3l4 7h-7z" fill="#d8f1f5" />
            <circle cx="49" cy="87" r="4.5" fill="#14110f" />
            <circle cx="64" cy="87" r="4.5" fill="#14110f" />
          </g>
        </g>
        <path d="M24 44c4-5 10-6 16-6" stroke="#fff" strokeWidth="4" fill="none" opacity=".7" />
        <circle cx="132" cy="44" r="8" fill="#fff1d8" />
        <circle cx="132" cy="68" r="8" fill="#fff1d8" />
        <path d="M132 44l4-5M132 68l-5-4" strokeWidth="2.5" />
        <path d="M122 88h20M122 95h20M122 102h20" strokeWidth="2.5" />
      </>
    ),
  },
  kopi: {
    w: 172,
    h: 92,
    draw: (
      <>
        {/* kaya toast */}
        <ellipse cx="50" cy="74" rx="50" ry="14" fill="#fff" />
        <ellipse cx="50" cy="71" rx="38" ry="9" fill="#e4ecf5" strokeWidth="1.8" />
        <path d="M14 68l12-16h56l8 14v6H14z" fill="#c98243" />
        <path d="M14 67h76v5H14z" fill="#7fb356" strokeWidth="2" />
        <path d="M18 56l12-16h52l8 14v6H18z" fill="#e0a05a" />
        <path d="M30 45h44M27 51h52" stroke="#9a5a28" strokeWidth="3" />
        <path d="M40 40h22v7H40z" fill="#ffe27a" strokeWidth="2" />
        {/* the cup */}
        <path className="m-steam" d="M112 14c-7-8 7-12 0-22" fill="none" stroke="#fff" strokeWidth="5" />
        <path className="m-steam m-late" d="M130 12c-7-8 7-12 0-22" fill="none" stroke="#fff" strokeWidth="5" />
        <ellipse cx="122" cy="80" rx="46" ry="12" fill="#fff" />
        <ellipse cx="122" cy="78" rx="28" ry="6" fill="#d9e3ee" strokeWidth="1.8" />
        <path d="M150 36c22-6 24 26-6 26" fill="none" strokeWidth="11" />
        <path d="M150 36c22-6 24 26-6 26" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M88 26h66c2 28-6 44-18 52h-30C94 70 86 54 88 26z" fill="#fff" />
        <path d="M89 44c22 6 42 6 64 0" fill="none" stroke="#2f8f66" strokeWidth="3" />
        <path d="M112 58c4-6 14-6 18 0-4 6-14 6-18 0zM102 56l8 2-7 4zM140 56l-8 2 7 4z" fill="#2f8f66" strokeWidth="1.5" />
        <ellipse cx="121" cy="26" rx="33" ry="8.5" fill="#fff" />
        <ellipse cx="121" cy="27.5" rx="27" ry="5.5" fill="#6b3518" strokeWidth="2" />
      </>
    ),
  },
  caps: { w: 170, h: 68, draw: <Caps /> },
  case: {
    w: 150,
    h: 116,
    draw: (
      <>
        <path d="M54 18V8c0-5 4-8 8-8h26c4 0 8 3 8 8v10" fill="none" strokeWidth="8" />
        <path d="M54 18V8c0-5 4-8 8-8h26c4 0 8 3 8 8v10" fill="none" stroke="#c9935c" strokeWidth="3" />
        <rect x="3" y="18" width="144" height="94" rx="12" fill="#2f8f86" />
        <path d="M3 92h144v8c0 7-5 12-12 12H15c-7 0-12-5-12-12z" fill={INK} opacity=".18" stroke="none" />
        <path d="M28 18h14v94H28zM108 18h14v94h-14z" fill="#c9935c" />
        <path d="M30 56h10v12H30zM110 56h10v12h-10z" fill="var(--amber)" strokeWidth="2" />
        <circle cx="75" cy="46" r="17" fill="#fff7e6" strokeWidth="2" />
        <path className="m-fly" d="M64 48l22-9-6 17-5-6-3 6-1-7z" fill="var(--accent)" strokeWidth="1.5" />
        <path d="M54 74h26v20H54z" fill="var(--pink)" strokeWidth="2" transform="rotate(-8 67 84)" />
        <path d="M58 92l7-10 5 6 4-4 6 8" fill="none" strokeWidth="2" transform="rotate(-8 67 84)" />
        <path d="M94 74l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z" fill="var(--amber)" strokeWidth="1.8" />
      </>
    ),
  },
};

/* A thing on its own, for its card. */
export const Thing = ({ name, className }) => {
  const { w, h, draw } = THINGS[name];
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {draw}
    </svg>
  );
};

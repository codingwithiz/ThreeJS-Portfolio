const INK = 'var(--night)';

/* A head and shoulders for the photographs. */
const Face = ({ x, y, s = 1, shirt, hair, glasses }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth="2">
    <path d="M-15 30c0-14 6-18 15-18s15 4 15 18z" fill={shirt} />
    <circle r="11" fill="#f6cda4" />
    <path d={hair} fill={INK} />
    {glasses && <path d="M-9 1a4 4 0 1 0 8 0 4 4 0 1 0-8 0zM1 1a4 4 0 1 0 8 0 4 4 0 1 0-8 0z" fill="none" strokeWidth="1.4" />}
    <path d="M-3 6q3 2 6 0" fill="none" strokeWidth="1.6" />
  </g>
);
const SHORT = 'M-12-1c-2-18 26-18 24 0-4-6-20-6-24 0z';
const LONG = 'M-14 10c-4-34 32-34 28 0h-4c2-8 0-12-2-15-5-2-11-2-16 0-2 3-4 7-2 15z';
const CURLY = 'M-13 1c-5-6 0-15 6-14 4-5 14-3 14 1 7 1 8 9 5 13-3-6-21-8-25 0z';

/* The things in the kopitiam. Each is drawn in its own box (w by h) so the same drawing can stand in the scene and on its
   card. A part with an `m-` class moves once when the thing is pointed at (kopitiam.css). An outline in ink means it can
   be opened. */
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
        {/* tonight: a small ship, a long way from home */}
        <g className="m-screen" stroke="none">
          <path d="M18 48c0-7 6-12 13-12h64c7 0 13 5 13 12v44c0 7-6 12-13 12H31c-7 0-13-5-13-12z" fill="#1b2a63" />
          <path d="M30 48h3v3h-3zM52 42h2v2h-2zM98 60h3v3h-3zM88 44h2v2h-2zM26 76h2v2h-2zM70 96h3v3h-3zM46 92h2v2h-2z" fill="#fff7e6" />
          <circle cx="32" cy="92" r="17" fill="#e8a13a" />
          <circle cx="32" cy="92" r="11" fill="#ffd23f" />
          <circle cx="94" cy="50" r="7" fill="#7fd0c0" />
          <g className="tv-ship">
            <path d="M50 73l-13 7 5-10z" fill="#ff8a3c" />
            <path d="M44 62l22-6c8-2 16 2 18 8-2 6-10 10-18 8l-20-2z" fill="#f4f1ea" />
            <path d="M48 60l-6-9 14 5zM50 71l-2 10 10-8z" fill="#e8412f" />
            <circle cx="70" cy="63" r="4" fill="#8ee3f5" />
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
  food: {
    w: 178,
    h: 96,
    draw: (
      <>
        {/* dim sum, in its basket */}
        <path d="M2 58h84v26c0 6-18 11-42 11S2 90 2 84z" fill="#d9a05b" />
        <path d="M2 66c14 8 70 8 84 0M2 78c14 8 70 8 84 0" fill="none" strokeWidth="2" />
        <ellipse cx="44" cy="58" rx="42" ry="13" fill="#e8bd80" />
        <ellipse cx="44" cy="58" rx="35" ry="9.5" fill="#fff7e6" strokeWidth="2" />
        <path d="M14 58c0-14 26-14 26 0-4 5-22 5-26 0zM46 59c0-14 28-14 28 0-4 5-24 5-28 0z" fill="#fff" strokeWidth="2.2" />
        <path d="M27 48v6M22 50l2 5M32 50l-2 5M60 48v6M54 50l2 5M66 50l-2 5" strokeWidth="1.8" />
        <path d="M30 63c0-13 26-13 26 0-4 5-22 5-26 0z" fill="var(--amber)" strokeWidth="2.2" />
        <circle cx="43" cy="57" r="3.4" fill="var(--clay)" strokeWidth="1.6" />
        <path className="m-steam" d="M34 38c-7-8 7-12 0-22" fill="none" stroke="#fff" strokeWidth="5" />
        {/* bak kut teh, in its claypot */}
        <path className="m-steam m-late" d="M126 24c-7-8 7-12 0-22M144 26c-7-8 7-12 0-22" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M94 52h84c0 26-14 42-28 42h-28c-14 0-28-16-28-42z" fill="#8a4b2a" />
        <path d="M100 74h72" strokeWidth="2" opacity=".5" />
        <path d="M94 54l-10-4M178 54l10-4" strokeWidth="9" />
        <ellipse cx="136" cy="51" rx="43" ry="12" fill="#a35f38" />
        <ellipse cx="136" cy="51" rx="35" ry="8.5" fill="#5a2a14" strokeWidth="2" />
        <path d="M112 50c4-8 16-8 20-1-6 6-16 6-20 1z" fill="#c98a6a" strokeWidth="2" />
        <path d="M142 53c0-8 16-10 20-3-4 6-14 7-20 3z" fill="#b87353" strokeWidth="2" />
        <path d="M118 45h-10M158 47h9" stroke="#fff7e6" strokeWidth="4" />
        <path d="M134 46l6-4 3 5M150 56l6-3" fill="none" stroke="#6fbf62" strokeWidth="3.4" />
      </>
    ),
  },
  play: {
    w: 186,
    h: 84,
    draw: (
      <>
        {/* a badminton racket, lying down */}
        <path d="M78 38l78 26" strokeWidth="8" />
        <path d="M78 38l78 26" stroke="var(--clay)" strokeWidth="3" />
        <path d="M130 55l34 11" strokeWidth="13" />
        <path d="M130 55l34 11" stroke="#22307a" strokeWidth="7" />
        <g transform="rotate(14 42 28)">
          <ellipse cx="42" cy="28" rx="40" ry="20" fill="#fff" fillOpacity=".6" strokeWidth="9" />
          <path d="M14 16v24M24 11v34M34 9v38M44 9v38M54 10v36M64 13v30M5 22h74M4 30h76M10 38h64" strokeWidth="1.1" />
          <ellipse cx="42" cy="28" rx="40" ry="20" stroke="var(--clay)" strokeWidth="4" />
        </g>
        {/* the shuttle */}
        <g className="m-hop">
          <path d="M104 34L96 8c8-6 22-6 30 0l-8 26z" fill="#fff" />
          <path d="M106 32l-3-25M111 33V5M116 32l3-25M99 18h24" strokeWidth="1.8" />
          <path d="M103 32h16c0 14-16 14-16 0z" fill="var(--amber)" />
        </g>
        {/* a dumbbell */}
        <path d="M30 70h48" strokeWidth="10" />
        <path d="M30 70h48" stroke="#c8ccd6" strokeWidth="4" />
        <path d="M14 56h9v28h-9zM85 56h9v28h-9z" fill="#4a5266" />
        <path d="M23 52h10v32H23zM75 52h10v32H75z" fill="#646d84" />
        {/* a phone with a match on */}
        <path d="M108 60h56l12 22h-62z" fill={INK} />
        <path d="M113 63h48l8 16h-52z" fill="#3f9d6b" strokeWidth="1.6" />
        <path d="M137 63l3 16M124 63l1 5h8l-1-5M150 79l-2-6h9l3 6" fill="none" stroke="#fff" strokeWidth="1.6" />
        <circle cx="146" cy="69" r="2.4" fill="#fff" stroke="none" />
      </>
    ),
  },
  frame: {
    w: 134,
    h: 98,
    draw: (
      <>
        <path d="M2 6h84v90H2z" fill="#b5653a" />
        <path d="M11 15h66v72H11z" fill="#fff7e6" strokeWidth="2" />
        <path d="M16 20h56v62H16z" fill="#bfe6f2" strokeWidth="2" />
        <Face x={31} y={43} s={0.86} shirt="var(--clay)" hair={CURLY} />
        <Face x={57} y={43} s={0.86} shirt="var(--sage)" hair={SHORT} />
        <Face x={44} y={57} s={0.86} shirt="#24306f" hair={SHORT} glasses />
        <path d="M16 82h56v5H16z" fill="#fff7e6" stroke="none" />
        <path d="M84 36h48v60H84z" fill="var(--amber)" />
        <path d="M90 42h36v48H90z" fill="#ffd9e6" strokeWidth="2" />
        <Face x={101} y={69} s={0.68} shirt="#24306f" hair={SHORT} glasses />
        <Face x={116} y={71} s={0.68} shirt="var(--pink)" hair={LONG} />
        <path className="m-beat" d="M108 57c-10-7-6-14 0-9 6-5 10 2 0 9z" fill="#e8412f" strokeWidth="1.8" />
        <path d="M84 91h48v5H84z" fill={INK} opacity=".15" stroke="none" />
      </>
    ),
  },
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

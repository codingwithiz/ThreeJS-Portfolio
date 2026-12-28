/* The objects on the shelf. Each one stands on y=120 in a 120 by 120 box, in the cards' ink and colours.
   Parts with an `m-` class make one small move when the object is pointed at (Loves.css). */
const ART = {
  books: (
    <>
      <path d="M14 98h92v20H14z" fill="var(--clay)" />
      <path d="M94 103h12M94 108h12M94 113h12" strokeWidth="2" />
      <path d="M22 78h82v20H22z" fill="var(--sage)" />
      <path d="M22 83h12M22 88h12M22 93h12" strokeWidth="2" />
      <path d="M12 60h84v18H12z" fill="var(--lilac)" />
      <path d="M28 60v18M34 60v18" strokeWidth="2" />
      <g className="m-lift">
        <path d="M26 43h76v17H26z" fill="var(--amber)" />
        <path d="M90 48h12M90 54h12" strokeWidth="2" />
        <path d="M44 43v26l5-5 5 5V43z" fill="var(--pink)" />
      </g>
    </>
  ),
  headphones: (
    <>
      <path d="M56 40h8v70h-8zM36 110h48v8H36z" fill="var(--paper)" />
      <path d="M26 70V58a34 34 0 0 1 68 0v12" fill="none" strokeWidth="12" />
      <path d="M26 70V58a34 34 0 0 1 68 0v12" fill="none" stroke="var(--lilac)" strokeWidth="6" />
      <rect x="14" y="62" width="20" height="36" rx="9" fill="var(--clay)" />
      <rect x="86" y="62" width="20" height="36" rx="9" fill="var(--clay)" />
      <path d="M34 66v28M86 66v28" strokeWidth="5" />
      <g className="m-note" fill="var(--night)" strokeWidth="2.5">
        <ellipse cx="98" cy="35" rx="4.5" ry="3.5" />
        <path d="M102.5 35V18l9 3" fill="none" />
      </g>
      <g className="m-note m-late" fill="var(--night)" strokeWidth="2.5">
        <ellipse cx="13" cy="40" rx="4.5" ry="3.5" />
        <path d="M17.5 40V25" fill="none" />
      </g>
    </>
  ),
  tv: (
    <>
      <path d="M60 46 42 24M60 46l22-26" fill="none" />
      <circle cx="42" cy="23" r="3" fill="var(--night)" />
      <circle cx="82" cy="19" r="3" fill="var(--night)" />
      <path d="M30 108l-5 11M90 108l5 11" fill="none" />
      <rect x="10" y="44" width="100" height="66" rx="10" fill="var(--clay)" />
      <rect x="20" y="53" width="62" height="48" rx="8" fill="var(--cream)" />
      <g className="m-screen" stroke="none">
        <path d="M27 54.5h9v45h-9q-5.5-1-5.5-7V62q0-6 5.5-7.5z" fill="var(--amber)" />
        <path d="M36 54.5h10v45H36z" fill="var(--aqua)" />
        <path d="M46 54.5h10v45H46z" fill="var(--sage)" />
        <path d="M56 54.5h10v45H56z" fill="var(--pink)" />
        <path d="M66 54.5h8.5q6 1.5 6 7.5v30q0 6-6 7.5H66z" fill="var(--lilac)" />
      </g>
      <circle cx="96" cy="62" r="5" fill="var(--cream)" />
      <circle cx="96" cy="78" r="5" fill="var(--cream)" />
      <path d="M90 92h12M90 98h12" strokeWidth="2" />
    </>
  ),
  cup: (
    <>
      <path className="m-steam" d="M46 44c-6-7 6-11 0-19" fill="none" />
      <path className="m-steam m-late" d="M64 44c-6-7 6-11 0-19" fill="none" />
      <path d="M84 62h9a11 11 0 0 1 0 25H80" fill="none" strokeWidth="10" />
      <path d="M84 62h9a11 11 0 0 1 0 25H80" fill="none" stroke="var(--cream)" strokeWidth="4.5" />
      <path d="M24 54h62c0 26-6 44-18 52H42C30 98 24 80 24 54z" fill="var(--cream)" />
      <path d="M24 54h62l-.8 9H24.8z" fill="#8a4b2a" />
      <path d="M12 106h86c-3 8-9 12-18 12H30c-9 0-15-4-18-12z" fill="var(--sage)" />
      <g strokeWidth="2">
        <circle cx="55" cy="82" r="4" fill="var(--amber)" />
        <circle cx="55" cy="74" r="4" fill="var(--sage)" />
        <circle cx="63" cy="82" r="4" fill="var(--sage)" />
        <circle cx="55" cy="90" r="4" fill="var(--sage)" />
        <circle cx="47" cy="82" r="4" fill="var(--sage)" />
      </g>
    </>
  ),
  pad: (
    <>
      <path d="M60 54c0-14 10-8 12-20" fill="none" />
      <path
        d="M34 54h52c14 0 20 12 23 32 3 19 1 32-9 32-9 0-13-9-19-18H39c-6 9-10 18-19 18-10 0-12-13-9-32 3-20 9-32 23-32z"
        fill="var(--aqua)"
      />
      <path d="M31 66h8v7h7v8h-7v7h-8v-7h-7v-8h7z" fill="var(--cream)" strokeWidth="2.5" />
      <g className="m-press">
        <circle cx="85" cy="68" r="5" fill="var(--clay)" strokeWidth="2.5" />
        <circle cx="85" cy="86" r="5" fill="var(--amber)" strokeWidth="2.5" />
        <circle cx="76" cy="77" r="5" fill="var(--sage)" strokeWidth="2.5" />
        <circle cx="94" cy="77" r="5" fill="var(--pink)" strokeWidth="2.5" />
      </g>
      <path d="M54 66h12" strokeWidth="4" />
    </>
  ),
  camera: (
    <>
      <g className="m-flash" strokeWidth="3">
        <path d="M28 38V26M16 42 8 33M40 42l8-9" fill="none" />
      </g>
      <path d="M44 56l6-13h26l6 13z" fill="var(--cream)" />
      <rect x="18" y="48" width="18" height="10" rx="2" fill="var(--amber)" />
      <rect x="8" y="56" width="104" height="62" rx="9" fill="var(--pink)" />
      <path d="M8 72h104M8 103h104" strokeWidth="2" />
      <circle cx="63" cy="87" r="24" fill="var(--cream)" />
      <circle cx="63" cy="87" r="15" fill="var(--night)" />
      <path d="M55 83a9 9 0 0 1 6-5" fill="none" stroke="var(--aqua)" />
      <circle cx="98" cy="64" r="3.5" fill="var(--clay)" strokeWidth="2" />
    </>
  ),
};

const ShelfArt = ({ name, className }) => (
  <svg
    className={className}
    viewBox="0 0 120 120"
    stroke="var(--night)"
    strokeWidth="3"
    strokeLinejoin="round"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {ART[name]}
  </svg>
);

export default ShelfArt;

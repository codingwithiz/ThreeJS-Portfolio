import { forwardRef } from 'react';

import './oyen.css';

const INK = 'var(--night)';
const FUR = '#f3a255';
const DARK = '#d97b2e';

/* The head, front on. Every mood is drawn; oyen.css shows the one named on the svg (is-idle, is-listen, is-think,
   is-talk, is-happy, is-nap). --ex and --ey, from -1 to 1, are where the eyes look. */
const Head = () => (
  <g className="oy-head">
    <path
      d="M46 84C44 66 46 40 49 17c1-7 7-8 12-3l21 20c11-3 25-3 36 0l21-20c5-5 11-4 12 3 3 23 5 49 3 67 0 28-24 42-54 42S46 112 46 84z"
      fill={FUR}
    />
    <g className="oy-ear" fill="#f7b9a4" strokeWidth="2">
      <path d="M57 27l3 19 13-9z" />
      <path d="M143 27l-3 19-13-9z" />
    </g>
    <path d="M100 32v17M88 34l2 12M112 34l-2 12M47 82l14 4M49 96l13-1M153 82l-14 4M151 96l-13-1" fill="none" stroke={DARK} strokeWidth="5" />
    <path d="M100 98c-6-9-27-5-27 8 0 12 16 17 27 11 11 6 27 1 27-11 0-13-21-17-27-8z" fill="#fff4df" stroke="none" />

    <g className="oy-open">
      <g className="oy-lid">
        <ellipse cx="75" cy="76" rx="12.5" ry="13.5" fill="#d4ec7e" />
        <ellipse cx="125" cy="76" rx="12.5" ry="13.5" fill="#d4ec7e" />
        <g className="oy-pupil" stroke="none">
          <ellipse cx="75" cy="76" rx="6.5" ry="10" fill={INK} />
          <ellipse cx="125" cy="76" rx="6.5" ry="10" fill={INK} />
          <circle cx="78" cy="71" r="2.8" fill="#fff" />
          <circle cx="128" cy="71" r="2.8" fill="#fff" />
        </g>
      </g>
    </g>
    <path className="oy-smile" d="M64 80c4-11 18-11 22 0M114 80c4-11 18-11 22 0" fill="none" strokeWidth="4" />
    <path className="oy-shut" d="M64 76c4 8 18 8 22 0M114 76c4 8 18 8 22 0" fill="none" strokeWidth="4" />

    <path className="oy-mouth" d="M92 107c0 13 16 13 16 0z" fill="#8f2d22" strokeWidth="2.5" />
    <path className="oy-lip" d="M100 101v5c-3 6-11 6-14 2M100 106c3 6 11 6 14 2" fill="none" strokeWidth="2.5" />
    <path d="M94 94h12c1 4-4 8-6 8s-7-4-6-8z" fill="#e8695a" strokeWidth="2.5" />
    <path d="M44 100l-24-5M45 108l-23 3M156 100l24-5M155 108l23 3" fill="none" strokeWidth="2" />
  </g>
);

/* Oyen, the orange cat who lives on the street and answers questions about it. `pose`: sit, or peek (over an edge). */
const Oyen = forwardRef(({ pose = 'sit', mood = 'idle', className = '' }, ref) => (
  <svg
    ref={ref}
    className={`oy oy-${pose} is-${mood} ${className}`}
    viewBox={pose === 'sit' ? '14 2 172 192' : '14 2 172 134'}
    stroke={INK}
    strokeWidth="4"
    strokeLinejoin="round"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {pose === 'sit' && (
      <>
        <g className="oy-tail" fill="none">
          <path d="M142 182c26-3 38 8 36 26-2 14-16 16-18 5" strokeWidth="20" />
          <path d="M142 182c26-3 38 8 36 26-2 14-16 16-18 5" stroke={FUR} strokeWidth="12" />
          <path d="M160 214c1 4 3 6 6 6" stroke={DARK} strokeWidth="12" />
        </g>
        <path d="M64 112c-16 24-22 54-20 80h112c2-26-4-56-20-80z" fill={FUR} />
        <path d="M84 122c-8 22-8 46-2 70h36c6-24 6-48-2-70z" fill="#fff4df" stroke="none" />
        <path d="M50 146l14 4M46 164l15 2M150 146l-14 4M154 164l-15 2" fill="none" stroke={DARK} strokeWidth="5" />
        <path d="M66 192c0-14 26-14 26 0zM108 192c0-14 26-14 26 0z" fill={FUR} />
        <path d="M66 119c20 12 48 12 68 0l3 8c-22 13-52 13-74 0z" fill="#2338c4" strokeWidth="3" />
        <circle cx="100" cy="138" r="8" fill="#ffd23f" strokeWidth="3" />
        <path d="M100 139v5" strokeWidth="3" />
      </>
    )}
    <Head />
    {pose === 'peek' && (
      <g className="oy-paws">
        <path d="M44 138v-10c0-15 30-15 30 0v10z" fill={FUR} />
        <path d="M126 138v-10c0-15 30-15 30 0v10z" fill={FUR} />
        <path d="M54 130v6M64 130v6M136 130v6M146 130v6" strokeWidth="3" />
      </g>
    )}
    <g className="oy-zzz" fill={INK} stroke="none">
      <text x="146" y="34">z</text>
      <text x="162" y="18">z</text>
    </g>
  </svg>
));
Oyen.displayName = 'Oyen';

export default Oyen;

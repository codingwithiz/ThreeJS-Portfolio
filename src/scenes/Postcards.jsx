import { range } from './range.js';

const INK = 'var(--night)';

/* One drawn postcard per trip, 240 by 160. The name is in the list beside it, so the drawing is scenery. */
const CARDS = {
  japan: (
    <>
      <path d="M0 0h240v160H0z" fill="#ffd9e1" stroke="none" />
      <circle cx="186" cy="40" r="19" fill="#e8412f" strokeWidth="2.5" />
      <path d="M22 118L92 34h26l72 84z" fill="#6f86c9" />
      <path d="M72 58l20-24h26l21 25-12-4-9 9-10-9-11 10-9-10z" fill="#fff" />
      <path d="M0 116h240v44H0z" fill="#8ec9e0" />
      <path d="M14 130h34M70 140h28M196 132h30M150 148h40" stroke="#fff" />
      {/* the gate in the water */}
      <path d="M150 88h8v54h-8zM190 88h8v54h-8z" fill="#e8412f" />
      <path d="M142 100h64v7h-64zM170 86h8v14h-8z" fill="#e8412f" />
      <path d="M134 76c24 7 56 7 80 0l3 9c-28 6-58 6-86 0z" fill="#c93324" />
      {/* April */}
      <path d="M0 14c30 0 52 8 76 26M34 18c10-2 18-8 24-14" fill="none" stroke="#5a3a2c" strokeWidth="5" />
      {[[14, 14], [34, 20], [52, 28], [56, 6], [74, 40], [24, 32], [44, 10]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`} fill="#ff9fc0" strokeWidth="1.4">
          {range(5).map((i) => (
            <ellipse key={i} cy="-5" rx="3.6" ry="5" transform={`rotate(${i * 72})`} />
          ))}
          <circle r="2.2" fill="#ffd23f" />
        </g>
      ))}
    </>
  ),
  shanxi: (
    <>
      <path d="M0 0h240v160H0z" fill="#f7d9a4" stroke="none" />
      <circle cx="46" cy="42" r="17" fill="#fff3d0" />
      <path d="M0 104l40-34 30 24 34-40 44 46 34-30 58 40v50H0z" fill="#c99a68" />
      <path d="M0 126h240v34H0z" fill="#fff" />
      {/* the wooden pagoda: each roof a little wider than the one above */}
      {range(4).map((i) => {
        const w = 26 + i * 9;
        const y = 34 + i * 25;
        return (
          <g key={i}>
            <path d={`M${128 - w + 6} ${y}h${2 * w - 12}v18h-${2 * w - 12}z`} fill="#b0482f" />
            <path d={range(3).map((k) => `M${128 - w * 0.5 + k * w * 0.5 - 4} ${y + 5}h8v13h-8z`).join('')} fill="#ffe39a" strokeWidth="1.6" />
            <path d={`M${128 - w - 8} ${y + 1}c8-2 14-8 18-14h${2 * w - 20}c4 6 10 12 18 14z`} fill="#4b5a6b" />
          </g>
        );
      })}
      <path d="M128 21V4M122 12h12" strokeWidth="4" />
      <path d="M84 127h88v10H84z" fill="#8b7f78" />
      {/* lanterns for the winter */}
      {[22, 214].map((x) => (
        <g key={x}>
          <path d={`M${x} 0v66`} />
          <ellipse cx={x} cy="78" rx="13" ry="12" fill="#e8412f" />
          <path d={`M${x} 66v24M${x - 7} 68c-4 6-4 14 0 20M${x + 7} 68c4 6 4 14 0 20`} fill="none" strokeWidth="1.6" />
          <path d={`M${x} 90v12`} stroke="var(--amber)" strokeWidth="4" />
        </g>
      ))}
      <path d="M60 20h1M88 60h1M180 24h1M196 96h1M70 100h1M160 12h1M104 16h1M58 76h1" stroke="#fff" strokeWidth="6" />
    </>
  ),
  genting: (
    <>
      <path d="M0 0h240v160H0z" fill="#33407f" stroke="none" />
      <path d="M22 20h1M60 38h1M116 14h1M150 30h1M208 18h1M190 50h1M88 60h1" stroke="#fff" strokeWidth="4" />
      {/* the hotels in the cloud */}
      <path d="M150 58h26v80h-26zM180 44h30v94h-30z" fill="#e0725a" />
      <path d={range(4).flatMap((r) => [156, 166, 187, 197].map((x) => `M${x} ${66 + r * 14}h5v7h-5z`)).join('')} fill="#ffe39a" strokeWidth="1" />
      <path d="M0 112c30-26 60-26 92-8s70 14 148-10v66H0z" fill="#2f7a5d" />
      <path d="M-6 126c20-18 46-16 58-4 14-14 44-12 54 4 18-12 44-8 52 4 16-12 60-12 92 2v32H-6z" fill="#fff" stroke="none" opacity=".88" />
      {/* the cable car */}
      <path d="M-4 34L244 6" strokeWidth="3" />
      <path d="M76 25v17" strokeWidth="4" />
      <path d="M52 42h48c5 0 7 3 7 8v28c0 6-4 10-10 10H55c-6 0-10-4-10-10V50c0-5 2-8 7-8z" fill="#e8412f" />
      <path d="M52 50h20v20H52zM80 50h20v20H80z" fill="#cdeffa" />
      <path d="M57 70c0-14 12-14 12 0zM84 70c0-14 12-14 12 0z" fill={INK} strokeWidth="1.5" />
      {/* Christmas */}
      <path d="M196 148h8v10h-8z" fill="#8a4b2a" />
      <path d="M200 82l17 25h-9l15 21h-9l14 22h-56l14-22h-9l15-21h-9z" fill="#3f9d6b" />
      <circle cx="194" cy="118" r="3.4" fill="#ffd23f" strokeWidth="1.5" />
      <circle cx="207" cy="130" r="3.4" fill="#ff9fc0" strokeWidth="1.5" />
      <circle cx="190" cy="140" r="3.4" fill="#e8412f" strokeWidth="1.5" />
      <path d="M200 72l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd23f" strokeWidth="1.8" />
    </>
  ),
};

const Postcard = ({ name }) => (
  <svg className="pc" viewBox="0 0 240 160" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {CARDS[name]}
  </svg>
);

export default Postcard;

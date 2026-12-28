import { range } from './range.js';
import { calm } from './Scene.jsx';
import { useStill } from './still.js';

const INK = 'var(--night)';

/* Drawn cards for the picks on the kopitiam's table, 240 by 160: a trip, a dish or a game. The name is in the list beside it,
   so the drawing is scenery. The food steams and the games play until motion is paused (`pc-` in kopitiam.css). */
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
  bakkutteh: (
    <>
      <path d="M0 0h240v160H0z" fill="#ffd08a" stroke="none" />
      <path d="M0 0h240v34H0z" fill="#c8543a" stroke="none" />
      <path d={range(9).map((i) => `M${i * 30} 34a15 11 0 0 0 30 0z`).join('')} fill="#fff7e6" />
      <path d="M0 112h240v48H0z" fill="#b5703f" />
      {/* you tiao, for dipping */}
      <path d="M22 118c-6-12 4-18 10-30s14-14 20-6-2 18-8 28-14 18-22 8z" fill="#e8a94a" />
      <path d="M34 114c2-10 12-16 14-30" fill="none" strokeWidth="2" />
      <path d="M10 114h52c0 14-10 20-26 20s-26-6-26-20z" fill="#fff" />
      {/* the claypot */}
      <g className="pc-steam" fill="none" stroke="#fff" strokeWidth="6">
        <path d="M102 60c-8-9 8-14 0-26" />
        <path d="M126 56c-8-9 8-14 0-26" />
        <path d="M150 60c-8-9 8-14 0-26" />
      </g>
      <path d="M72 84L58 78M180 84l14-6" strokeWidth="13" />
      <path d="M72 82h108c0 38-18 58-38 58h-32c-20 0-38-20-38-58z" fill="#8a4b2a" />
      <path d="M80 110h92" strokeWidth="2" opacity=".5" />
      <ellipse cx="126" cy="80" rx="55" ry="16" fill="#a35f38" />
      <ellipse cx="126" cy="80" rx="46" ry="11.5" fill="#5a2a14" />
      <g strokeWidth="2.2">
        <path d="M92 78c6-12 24-12 30-1-8 9-22 9-30 1z" fill="#cf8f6e" />
        <path d="M91 77l-9-6" stroke="#fff7e6" strokeWidth="6" />
        <path d="M128 83c6-12 24-12 30-2-8 9-22 9-30 2z" fill="#cf8f6e" />
        <circle cx="128" cy="73" r="5" fill="#fff7e6" />
        <path d="M146 72c5-4 10-4 13 0M102 86c5 3 10 3 14 0" fill="none" stroke="#6fbf6a" strokeWidth="4" />
      </g>
      {/* a small tea */}
      <path d="M200 116h26l-3 20h-20z" fill="#fff" />
      <ellipse cx="213" cy="116" rx="13" ry="4" fill="#d98a3a" />
    </>
  ),
  dimsum: (
    <>
      <path d="M0 0h240v160H0z" fill="#ffc6dc" stroke="none" />
      <path d="M0 118h240v42H0z" fill="#d8566f" />
      {/* the stack */}
      {[124, 100].map((y) => (
        <g key={y}>
          <path d={`M44 ${y - 6}h112v20c0 8-24 13-56 13s-56-5-56-13z`} fill="#d9a05b" />
          <path d={`M44 ${y + 4}c18 11 94 11 112 0`} fill="none" strokeWidth="2" />
        </g>
      ))}
      <ellipse cx="100" cy="93" rx="56" ry="17" fill="#e8bd80" />
      <ellipse cx="100" cy="93" rx="47" ry="12.5" fill="#fff7e6" strokeWidth="2" />
      <g className="pc-steam" fill="none" stroke="#fff" strokeWidth="6">
        <path d="M74 66c-8-9 8-14 0-26" />
        <path d="M98 60c-8-9 8-14 0-26" />
      </g>
      <g strokeWidth="2.4">
        <path d="M58 93c0-18 34-18 34 0-6 6-28 6-34 0z" fill="#fff" />
        <path d="M75 80v7M68 82l3 6M82 82l-3 6" strokeWidth="2" />
        <path d="M80 100c0-18 34-18 34 0-6 6-28 6-34 0z" fill="var(--amber)" />
        <circle cx="97" cy="91" r="4.4" fill="var(--clay)" strokeWidth="1.8" />
      </g>
      {/* one on its way up */}
      <g className="pc-pick">
        <path d="M112 78c0-18 34-18 34 0-6 6-28 6-34 0z" fill="#fff" strokeWidth="2.4" />
        <path d="M129 65v7M122 67l3 6M136 67l-3 6" strokeWidth="2" />
        <path d="M108 74L232 14M116 82L240 38" strokeWidth="8" />
        <path d="M108 74L232 14M116 82L240 38" stroke="#b5553c" strokeWidth="3.5" />
      </g>
      {/* chilli */}
      <ellipse cx="200" cy="132" rx="26" ry="9" fill="#fff" />
      <ellipse cx="200" cy="131" rx="17" ry="5" fill="#e8412f" strokeWidth="2" />
    </>
  ),
  gym: (
    <>
      <path d="M0 0h240v160H0z" fill="#5b4a9e" stroke="none" />
      {/* early */}
      <path d="M20 16h84v64H20z" fill="#ffb37a" />
      <circle className="pc-sun" cx="62" cy="74" r="18" fill="#ffe39a" strokeWidth="2" />
      <path d="M20 80V64h14v-10h12v14h16V50h10v18h14v-8h18v20z" fill="#7a4a86" strokeWidth="2" />
      <path d="M20 16h84v64H20zM62 16v64" fill="none" />
      <path d="M0 124h240v36H0z" fill="#2b2440" />
      {/* the rack and the bar */}
      <path d="M92 146V62M178 146V62" strokeWidth="13" />
      <path d="M92 146V62M178 146V62" stroke="#c8ccd6" strokeWidth="7" />
      <path d="M78 148h28M164 148h28" strokeWidth="9" />
      <g className="pc-press">
        <path d="M34 68h202" strokeWidth="10" />
        <path d="M34 68h202" stroke="#e9ecf3" strokeWidth="4" />
        <path d="M54 34h15v68H54zM201 34h15v68h-15z" fill="#e8412f" />
        <path d="M42 46h12v44H42zM216 46h12v44h-12z" fill="var(--amber)" />
        <path d="M61 44v48M208 44v48" stroke="#fff" strokeWidth="2.5" opacity=".7" />
      </g>
    </>
  ),
  badminton: (
    <>
      <path d="M0 0h240v160H0z" fill="#bfe9ff" stroke="none" />
      <path d="M0 108h240v52H0z" fill="#2f8f6a" />
      <path d="M-4 138h248M30 108l-22 52M210 108l22 52" stroke="#fff" fill="none" />
      {/* the net */}
      <path d="M120 62v86" strokeWidth="6" />
      <path d="M108 66h24v40h-24z" fill="#fff" fillOpacity=".75" strokeWidth="2" />
      <path d="M114 66v40M120 66v40M126 66v40M108 76h24M108 86h24M108 96h24" strokeWidth="1.2" />
      <path d="M106 64h28" stroke="#fff" strokeWidth="6" />
      {[
        [40, 'pc-hit', 'var(--clay)', 24],
        [200, 'pc-hit pc-hit2', '#22307a', -24],
      ].map(([x, c, f, a]) => (
        <g key={x} transform={`rotate(${a} ${x} 120)`}>
          <g className={c}>
            <path d={`M${x} 92v46`} strokeWidth="10" />
            <path d={`M${x} 92v46`} stroke={f} strokeWidth="4.5" />
            <ellipse cx={x} cy="68" rx="19" ry="25" fill="#fff" fillOpacity=".7" strokeWidth="9" />
            <path d={`M${x - 8} 47v42M${x} 44v48M${x + 8} 47v42M${x - 17} 58h34M${x - 18} 68h36M${x - 17} 78h34`} strokeWidth="1.1" />
            <ellipse cx={x} cy="68" rx="19" ry="25" fill="none" stroke={f} strokeWidth="4" />
          </g>
        </g>
      ))}
      <g className="pc-shuttle">
        <g className="pc-turn">
          <path d="M-5 5L-13-13h26L5 5z" fill="#fff" strokeWidth="2.4" />
          <path d="M-2 4l-4-16M2 4l4-16" strokeWidth="1.5" />
          <path d="M-6 4H6c0 11-12 11-12 0z" fill="var(--amber)" strokeWidth="2.4" />
        </g>
      </g>
    </>
  ),
  fcmobile: (
    <>
      <path d="M0 0h240v160H0z" fill="#ffd23f" stroke="none" />
      <path d="M0 60L70 0H0zM240 90v70h-84z" fill="#ff9d5c" stroke="none" />
      {/* the phone, held sideways */}
      <path d="M30 22h180c8 0 13 5 13 13v90c0 8-5 13-13 13H30c-8 0-13-5-13-13V35c0-8 5-13 13-13z" fill={INK} />
      <path d="M30 32h180v96H30z" fill="#3fae6a" strokeWidth="2" />
      <path d="M30 32h30v96H30zM90 32h30v96H90zM150 32h30v96h-30z" fill="#379d5e" stroke="none" />
      <path d="M120 32v96M210 56h-26v48h26M30 56h26v48H30" fill="none" stroke="#fff" strokeWidth="2.5" />
      <circle cx="120" cy="80" r="17" fill="none" stroke="#fff" strokeWidth="2.5" />
      <path d="M92 32h56v14H92z" fill="#fff7e6" strokeWidth="2" />
      <path d="M100 39h12M128 39h12" stroke="#e8412f" strokeWidth="5" />
      <path d="M120 35v8" strokeWidth="2" />
      {/* the thumb pads */}
      <circle cx="54" cy="106" r="15" fill="#fff" fillOpacity=".45" strokeWidth="2" />
      <circle className="pc-pad" cx="54" cy="106" r="7" fill="#fff" strokeWidth="2" />
      <circle cx="188" cy="112" r="10" fill="#e8412f" strokeWidth="2" />
      <circle cx="168" cy="106" r="7" fill="#8ec9e0" strokeWidth="2" />
      {/* players and the ball */}
      <g className="pc-run" strokeWidth="2.2">
        <circle cx="92" cy="66" r="6" fill="#ffd6b0" />
        <path d="M86 74h12l2 14H84z" fill="#e8412f" />
        <path d="M88 88l-4 10M96 88l5 9" strokeWidth="4" />
      </g>
      <g className="pc-ball">
        <circle cx="112" cy="96" r="6" fill="#fff" strokeWidth="2.2" />
        <path d="M110 94h4l1 3-3 2-3-2z" fill={INK} strokeWidth="1" />
      </g>
    </>
  ),
};

const Postcard = ({ name }) => {
  const still = useStill();
  return (
    <svg className={`pc ${still || calm() ? '' : 'live'}`} viewBox="0 0 240 160" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {CARDS[name]}
    </svg>
  );
};

export default Postcard;

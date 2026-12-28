import Scene, { Layer } from './Scene.jsx';
import { Facade, NB } from './Street.jsx';
import { range } from './range.js';
import './posters.css';

const INK = 'var(--night)';
const VIEW = [0, 0, 800, 520];

/* One picture per project, 800 by 520, in the street's hand. Each shows what the project does, from its case page. */

/* ---------- five agents and the one that directs them ---------- */
export const Bot = ({ x, y, c, s = 1, i = 0, tool }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="bot" style={{ '--i': i }}>
      <path d="M0-62v-16" strokeWidth="4" />
      <circle cx="0" cy="-82" r="6" fill="#fff7e6" />
      <path d="M-34 6h68l8 84h-84z" fill={c} />
      <path d="M-42 70h84v20h-84z" fill={INK} opacity=".14" stroke="none" />
      <rect x="-42" y="-62" width="84" height="62" rx="18" fill={c} />
      <rect x="-32" y="-48" width="64" height="32" rx="14" fill="#17233f" />
      <g className="bot-eye" fill="#8ee3f5" stroke="none">
        <circle cx="-13" cy="-32" r="6" />
        <circle cx="13" cy="-32" r="6" />
      </g>
      {tool}
    </g>
  </g>
);
const TOOLS = [
  <path key="a" d="M-20 24h40v30h-40zM-14 48l10-12 8 8 5-5 9 9" fill="#fff7e6" strokeWidth="2.5" />,
  <path key="b" d="M-20 26h24l16 13-16 13h-24zM-12 39h.1" fill="#fff7e6" strokeWidth="2.5" />,
  <path key="c" d="M0 20a19 19 0 1 0 .1 0M-9 39l7 7 12-14" fill="#fff7e6" strokeWidth="3" />,
  <path key="d" d="M-4 20a14 14 0 1 0 .1 0M7 45l12 11" fill="#fff7e6" strokeWidth="4" />,
  <path key="e" d="M-20 24h16v32h-16zM4 24h16v32H4zM-15 32h6M-15 40h6M9 32h6M9 40h6" fill="#fff7e6" strokeWidth="2.5" />,
];
const Paper = ({ i }) => (
  <g className="doc" style={{ '--i': i }}>
    <path d="M0 352h42v50H0z" fill="#fff" />
    <path d="M8 364h26M8 374h26M8 384h16" strokeWidth="2.5" />
  </g>
);
const Maxis = (box) => (
  <>
    <Layer box={box} depth={-5}>
      <path d="M-40-40h880v600H-40z" fill="#ff9468" />
      <path d="M-40 0h880v70H-40z" fill="#ffb08c" opacity=".6" />
      <circle cx="400" cy="190" r="170" fill="#ffb999" />
      <g stroke={INK} strokeWidth="3" fill="none">
        <path d="M400 210C400 250 112 220 112 262M400 210C400 250 256 226 256 262M400 210v52M400 210C400 250 544 226 544 262M400 210C400 250 688 220 688 262" strokeDasharray="2 10" strokeWidth="4" className="wire" />
      </g>
    </Layer>
    <Layer box={box} depth={-9}>
      <g stroke={INK} strokeWidth="3.5" fill="none">
        <Bot x={400} y={128} c="#fff7e6" s={1.08} i={5} tool={<path d="M-20 24h40v30h-40zM-20 34h40M-8 54V24" fill="var(--amber)" strokeWidth="2.5" />} />
        <path d="M446 146l44-46" strokeWidth="7" className="baton" />
        {['var(--amber)', 'var(--aqua)', 'var(--sage)', 'var(--pink)', 'var(--lilac)'].map((c, i) => (
          <Bot key={c} x={112 + i * 144} y={322} c={c} s={0.86} i={i} tool={TOOLS[i]} />
        ))}
      </g>
    </Layer>
    <Layer box={box} depth={-13}>
      <g stroke={INK} strokeWidth="3.5" fill="none">
        {range(5).map((i) => (
          <Paper key={i} i={i} />
        ))}
        <path d="M-40 402h880v44H-40z" fill="#3c3a52" />
        <path d="M-40 446h880v90H-40z" fill="#8f3a22" />
        {range(12).map((i) => (
          <circle key={i} cx={-4 + i * 74} cy="424" r="14" fill="#c8ccd6" />
        ))}
        <path d={range(12).map((i) => `M${-4 + i * 74} 414v20`).join('')} strokeWidth="2.5" />
      </g>
    </Layer>
  </>
);

/* ---------- payments that sort themselves: 40, 20, 40 ---------- */
const Jar = ({ x, c, f, icon }) => (
  <g transform={`translate(${x} 250)`}>
    <path d="M0 26c0-14 12-18 12-26h106c0 8 12 12 12 26v154c0 10-6 16-16 16H16c-10 0-16-6-16-16z" fill="#fff" opacity=".85" />
    <path d={`M3 ${190 - f * 160}h124v${f * 160 - 12}c0 9-5 15-13 15H16c-8 0-13-6-13-15z`} fill={c} stroke="none" className="jar-f" />
    <path d={`M3 ${190 - f * 160}h124`} strokeWidth="2.5" />
    <path d="M0 26c0-14 12-18 12-26h106c0 8 12 12 12 26v154c0 10-6 16-16 16H16c-10 0-16-6-16-16z" />
    <path d="M6-16h118V0H6z" fill={c} />
    <path d="M30 92h70v52H30z" fill="#fff7e6" strokeWidth="2.5" />
    <g transform="translate(65 118)">{icon}</g>
    <path d="M14 40v60" stroke="#fff" strokeWidth="6" />
  </g>
);
const Coin = ({ x, i }) => (
  <g className="coin" style={{ '--i': i, '--to': `${x}px` }}>
    <circle cx="400" cy="106" r="17" fill="var(--amber)" />
    <text x="400" y="111" className="rm">RM</text>
  </g>
);
const Finance = (box) => (
  <>
    <Layer box={box} depth={-5}>
      <path d="M-40-40h880v600H-40z" fill="#ffd95c" />
      <path d={range(9).map((i) => `M${-60 + i * 110}-40h55l-70 600h-55z`).join('')} fill="#ffe487" />
      <path d="M-40 446h880v120H-40z" fill="#c9702f" stroke={INK} strokeWidth="4" />
      <path d="M-40 446h880v14H-40z" fill="#e8914a" stroke={INK} strokeWidth="3" />
    </Layer>
    <Layer box={box} depth={-9}>
      <g stroke={INK} strokeWidth="4" fill="none">
        {[-230, 0, 230, -230, 0, 230].map((x, i) => (
          <Coin key={i} x={x} i={i} />
        ))}
        <rect x="326" y="-40" width="148" height="172" rx="22" fill="#17233f" />
        <rect x="338" y="-40" width="124" height="158" rx="12" fill="#fff" />
        <path d="M350 20h100v36H350z" fill="var(--sage)" strokeWidth="3" />
        <path d="M360 32h44M360 43h28M424 44v-10M432 44V30M440 44v-6" strokeWidth="3" />
        <path d="M350 66h100v36H350z" fill="var(--pink)" strokeWidth="3" />
        <path d="M360 78h54M360 89h34" strokeWidth="3" />
      </g>
    </Layer>
    <Layer box={box} depth={-13}>
      <g stroke={INK} strokeWidth="4" fill="none">
        <Jar x={105} c="var(--sage)" f={0.8} icon={<path d="M-16 14V-2L0-16 16-2v16zM-5 14V4H5v10" strokeWidth="3" />} />
        <Jar x={335} c="var(--pink)" f={0.4} icon={<path d="M-14-6h22v12c0 6-4 8-11 8s-11-2-11-8zM8-4c9-2 9 10 0 10M-8-12v-4M0-12v-4" strokeWidth="3" />} />
        <Jar x={565} c="var(--lilac)" f={0.8} icon={<path d="M-18 14h36M-14 8l9-9 7 5L14-12M14-12H6M14-12v8" strokeWidth="3" />} />
      </g>
    </Layer>
  </>
);

/* ---------- every quote checked against its source ---------- */
const Lines = ({ y, w, hit }) => <path d={`M0 ${y}h${w}`} stroke={hit ? 'var(--amber)' : '#c9cfdb'} strokeWidth={hit ? 20 : 9} />;
const Crux = (box) => (
  <>
    <Layer box={box} depth={-5}>
      <path d="M-40-40h880v600H-40z" fill="#fff1d2" />
      <circle cx="600" cy="150" r="230" fill="#d9ccff" />
      <path d="M-40 420c200-60 500-40 880 10v140H-40z" fill="#f2b79a" />
    </Layer>
    <Layer box={box} depth={-9}>
      <g stroke={INK} strokeWidth="4" fill="none">
        <g transform="translate(110 50) rotate(-6)">
          <path d="M14 14h330v430H14z" fill={INK} opacity=".16" stroke="none" />
          <path d="M0 0h330v430H0z" fill="#fff" />
          <g transform="translate(34 0)" stroke="none">
            <path d="M0 48h170" stroke={INK} strokeWidth="16" />
            <Lines y={96} w={262} />
            <Lines y={124} w={240} />
            <Lines y={166} w={250} hit />
            <path d="M0 166h250" stroke={INK} strokeWidth="5" />
            <Lines y={208} w={262} />
            <Lines y={236} w={190} />
            <Lines y={278} w={214} hit />
            <path d="M0 278h214" stroke={INK} strokeWidth="5" />
            <Lines y={320} w={262} />
            <Lines y={348} w={228} />
            <Lines y={376} w={120} />
          </g>
        </g>
      </g>
    </Layer>
    <Layer box={box} depth={-14}>
      <g stroke={INK} strokeWidth="5" fill="none" className="lens">
        <path d="M612 344l104 122" strokeWidth="38" />
        <path d="M612 344l104 122" stroke="#c0532f" strokeWidth="27" />
        <circle cx="520" cy="240" r="136" fill="#e3f7fb" />
        <circle cx="520" cy="240" r="136" strokeWidth="24" />
        <circle cx="520" cy="240" r="136" stroke="#5c5f70" strokeWidth="14" />
        <path d="M424 262c-4-44 12-70 44-82v22c-14 8-20 18-20 28h20v44h-44zM492 262c-4-44 12-70 44-82v22c-14 8-20 18-20 28h20v44h-44z" fill="var(--accent)" strokeWidth="4" />
        <g className="tick">
          <circle cx="594" cy="286" r="40" fill="var(--sage)" />
          <path d="M576 287l13 14 24-29" strokeWidth="9" />
        </g>
        <path d="M430 170c18-22 42-34 68-36" stroke="#fff" strokeWidth="11" />
      </g>
    </Layer>
  </>
);

/* ---------- one recipe, two phones, no signal ---------- */
const Palm = ({ x, y, s = 1, f = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`} stroke={INK} strokeWidth="3.5">
    <path d="M-7 0c4-60 6-110 22-160l12 4C14-110 12-60 11 0z" fill="#a8693c" />
    <g className="palm">
      <path d="M20-160c-34-30-74-26-96 6 34-8 62-6 96-6zM20-160c-20-40-4-70 34-84-8 30-14 54-34 84zM20-160c30-34 76-32 98 2-36-10-64-8-98-2zM20-160c-40 0-70 24-74 60 26-28 46-46 74-60zM20-160c40 2 64 26 66 62-20-28-38-48-66-62z" fill="#2f8f5f" />
    </g>
    <circle cx="14" cy="-152" r="8" fill="#8a4b2a" />
    <circle cx="29" cy="-150" r="8" fill="#8a4b2a" />
  </g>
);
const Phone = ({ x, y, r, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth="4">
    <rect x="0" y="0" width="124" height="216" rx="20" fill="#17233f" />
    <rect x="10" y="12" width="104" height="190" rx="11" fill="#fff7e6" />
    {children}
  </g>
);
const Bina = (box) => (
  <>
    <Layer box={box} depth={-5}>
      <path d="M-40-40h880v600H-40z" fill="#a5e6f4" />
      <circle cx="640" cy="96" r="48" fill="#fff6c9" />
      <path d="M-40 250C60 150 150 170 230 226 320 120 440 130 520 220c70-60 180-60 320 20v320H-40z" fill="#79cfa8" />
      <path d="M-40 290c160-60 330-40 460-10 140-40 290-30 420 0v280H-40z" fill="#4db884" />
    </Layer>
    <Layer box={box} depth={-9}>
      <g stroke={INK} strokeWidth="3.5" fill="none">
        <path d="M-40 330c260-30 560-30 880 0v230H-40z" fill="#a8d85a" />
        <path d={range(9).map((i) => `M${-160 + i * 140} 560L${300 + i * 26} 312`).join('')} stroke="#5f9e34" strokeWidth="7" />
        <Palm x={70} y={352} s={1.15} />
        <Palm x={742} y={346} s={0.95} f={-1} />
        {/* the house on stilts */}
        <path d="M206 356v-60M266 356v-60M330 356v-60M392 356v-60" strokeWidth="8" />
        <path d="M190 206h218v92H190z" fill="#e39a55" />
        <path d="M190 228h218M190 252h218M190 276h218" strokeWidth="1.8" opacity=".5" />
        <path d="M168 210l54-90h154l54 90z" fill="#8f4a2c" />
        <path d="M222 120l-10-18M376 120l10-18" strokeWidth="5" />
        <path d="M214 226h42v44h-42zM344 226h42v44h-42z" fill="#ffe08a" />
        <path d="M235 226v44M365 226v44" strokeWidth="2.5" />
        <path d="M280 222h42v76h-42z" fill="#2f8f86" />
        <path d="M280 298l-16 58M322 298l-10 58M276 316h44M270 336h46" strokeWidth="4" />
      </g>
    </Layer>
    <Layer box={box} depth={-14}>
      <g fill="none">
        <path className="wave" d="M452 366c22-30 66-30 88 0M436 346c32-46 88-46 120 0M420 326c42-60 110-60 152 0" stroke={INK} strokeWidth="7" />
        <Phone x={308} y={296} r={-7}>
          <path d="M62 92c-34-2-44 30-24 48 30 6 46-18 40-58-6 6-10 9-16 10z" fill="var(--sage)" />
          <path d="M34 150c8-16 20-30 36-44" />
          <path d="M22 28h80v26H22z" fill="var(--amber)" strokeWidth="3" />
          <path d="M22 168h80v22H22z" fill="var(--sage)" strokeWidth="3" />
        </Phone>
        <Phone x={556} y={284} r={7}>
          <path d="M24 30h32v32H24zM68 30h32v32H68zM24 74h32v32H24z" fill="#fff" strokeWidth="6" />
          <path d="M35 41h10v10H35zM79 41h10v10H79zM35 85h10v10H35zM68 74h12v12H68zM88 86h12v20H88zM68 96h10v10H68z" fill={INK} stroke="none" />
          <path d="M24 124h76M24 140h52" strokeWidth="5" />
          <path d="M24 168h76v22H24z" fill="var(--sage)" strokeWidth="3" />
        </Phone>
      </g>
    </Layer>
  </>
);

/* ---------- which manhole fills first ---------- */
const Shaft = ({ x, f, i }) => (
  <g>
    <path d={`M${x} 300h58v150h-58z`} fill="#4a4168" stroke="none" />
    <g className="lvl" style={{ '--f': f, '--i': i }}>
      <path d={`M${x} 300h58v150h-58z`} fill={f > 0.9 ? 'var(--clay)' : '#39a7e0'} stroke="none" />
    </g>
    <path d={`M${x} 300v150M${x + 58} 300v150`} strokeWidth="5" />
    <path d={`M${x - 8} 292h74v10h-74z`} fill="#c8ccd6" />
  </g>
);
const Flood = (box) => (
  <>
    <Layer box={box} depth={-5}>
      <path d="M-40-40h880v600H-40z" fill="#8f86b8" />
      <path d="M-40-40h880v200H-40z" fill="#6f689c" />
      <g fill="#c9c4e4">
        <path d="M90 96a44 44 0 0 1 74-34 62 62 0 0 1 114 10 42 42 0 0 1 50 42H70a26 26 0 0 1 20-18zM470 80a44 44 0 0 1 74-34 62 62 0 0 1 114 10 42 42 0 0 1 50 42H450a26 26 0 0 1 20-18z" />
      </g>
    </Layer>
    <Layer box={box} depth={-8}>
      <g transform="translate(-30 -164) scale(.58)" className="wet">
        <Facade x={0} w={240} {...NB} wall="#f7a8c6" trim="#fff1de" shut="#2f8f86" />
        <Facade x={240} w={240} {...NB} wall="#a9dcd0" trim="#fff6e4" shut="#e9806b" />
        <Facade x={480} w={240} {...NB} wall="#f9c26b" trim="#fff1d8" shut="#4a6fc4" />
        <Facade x={720} w={240} {...NB} wall="#9fc9ee" trim="#f4f8ff" shut="#e06a92" />
        <Facade x={960} w={240} {...NB} wall="#cbb6f2" trim="#fbf3ff" shut="#f2a03d" />
        <Facade x={1200} w={240} {...NB} wall="#c8dc9a" trim="#fff6e4" shut="#b8504a" />
      </g>
      <path className="rain" d={range(70).map((i) => `M${(i * 97) % 880 - 20} ${((i * 61) % 340) - 60}l-9 30`).join('')} stroke="#dff1ff" strokeWidth="3" strokeLinecap="round" />
    </Layer>
    <Layer box={box} depth={-12}>
      <g stroke={INK} strokeWidth="4" fill="none">
        <path d="M-40 294h880v260H-40z" fill="#a4583c" />
        <path d="M-40 294h880v26H-40z" fill="#565468" />
        <path d={range(26).map((i) => `M${(i * 137) % 820} ${344 + ((i * 53) % 150)}h${10 + (i % 3) * 8}`).join('')} stroke="#7d3e28" strokeWidth="7" />
        <path d="M-40 448h880v40H-40z" fill="#39a7e0" />
        <path className="flow" d="M-80 462h960M-60 476h940" stroke="#bfe8ff" strokeWidth="4" strokeDasharray="40 50" />
        <path d="M-40 448h138M156 448h162M376 448h162M596 448h244M-40 488h880" strokeWidth="6" />
        <Shaft x={98} f={0.42} i={0} />
        <Shaft x={318} f={0.96} i={1} />
        <Shaft x={538} f={0.66} i={2} />
        <path className="spill" d="M262 294c20-18 40-6 56-14 22-14 40-10 58 0 20 10 34-2 56 14z" fill="#39a7e0" />
        <g className="warn">
          <path d="M347 196l34 58h-68z" fill="var(--amber)" />
          <path d="M347 216v18M347 243v1" strokeWidth="6" />
        </g>
      </g>
    </Layer>
  </>
);

/* ---------- where to open the shop ---------- */
const Hex = ({ x, y, h, c, side, children }) => (
  <g transform={`translate(${x} ${y - h})`}>
    <path d={`M-62 0v${h}l31 27h62l31-27V0z`} fill={side} />
    <path d={`M-31 27v${h}M31 27v${h}`} strokeWidth="2.5" />
    <path d="M-62 0l31-27h62l31 27-31 27h-62z" fill={c} />
    {children}
  </g>
);
const HEX = range(5).flatMap((r) => range(7).map((c) => [c, r]));
const Niaga = (box) => (
  <>
    <Layer box={box} depth={-5}>
      <path d="M-40-40h880v600H-40z" fill="#c9b9ff" />
      <circle cx="400" cy="210" r="260" fill="#d9ccff" />
    </Layer>
    <Layer box={box} depth={-10}>
      <g stroke={INK} strokeWidth="3.5" fill="none">
        {HEX.map(([c, r]) => {
          const x = 116 + c * 95;
          const y = 236 + r * 56 + (c % 2 ? 28 : 0);
          const best = c === 4 && r === 1;
          const v = best ? 5 : (c * 3 + r * 7 + c * r) % 5;
          return { x, y, r, c, best, v };
        })
          .sort((a, b) => a.y - b.y)
          .map(({ x, y, r, c, best, v }) => (
            <Hex key={`${c}${r}`} x={x} y={y} h={best ? 84 : 14 + v * 9} c={best ? 'var(--amber)' : ['#f4efff', '#ddd1ff', '#b9a5ff', '#9a82f2', '#7f66dd'][v]} side={best ? '#d98f1d' : '#5c47ad'}>
              {!best && v === 0 && (
                <g transform="translate(0 -4)" strokeWidth="2.5">
                  <path d="M0 6v-10" strokeWidth="5" />
                  <circle cx="0" cy="-15" r="14" fill="#4db884" />
                </g>
              )}
              {!best && v === 2 && r % 2 === 0 && <path d="M-16 6v-22L0-28l16 12V6zM-5 6V-7H5V6" fill="#fff7e6" strokeWidth="2.5" />}
              {best && (
                <g>
                  <path d="M-30 8v-40h60V8z" fill="#fff7e6" />
                  <path d="M-34-32h68l6 16h-80z" fill="var(--clay)" />
                  <path d="M-20-16l-3 0M-8 8v-18H8V8" strokeWidth="3" />
                  <g className="pin">
                    <path d="M0-46c-20-24-34-38-34-58 0-44 68-44 68 0 0 20-14 34-34 58z" fill="#e8412f" />
                    <circle cx="0" cy="-104" r="13" fill="#fff" />
                  </g>
                </g>
              )}
            </Hex>
          ))}
      </g>
    </Layer>
  </>
);

/* ---------- money that puts down roots ---------- */
const Akar = (box) => (
  <>
    <Layer box={box} depth={-5}>
      <path d="M-40-40h880v600H-40z" fill="#9fe6f6" />
      <circle cx="620" cy="100" r="46" fill="#fff6c9" />
      <path d="M-40 270h880v290H-40z" fill="#8a4b2a" />
      <path d="M-40 270h880v24H-40z" fill="#4db884" />
      <path d="M-40 270h880M-40 294h880" stroke={INK} strokeWidth="4" />
    </Layer>
    <Layer box={box} depth={-10}>
      <g stroke={INK} strokeWidth="4" fill="none">
        {['M400 280C400 380 210 330 170 440', 'M400 280C400 390 310 380 300 470', 'M400 280v200', 'M400 280C400 390 490 380 500 470', 'M400 280C400 380 590 330 630 440'].map((d) => (
          <g key={d}>
            <path d={d} strokeWidth="22" />
            <path d={d} stroke="#e8b06a" strokeWidth="14" />
          </g>
        ))}
        {[[170, 448, 'var(--sage)'], [300, 476, 'var(--pink)'], [400, 482, 'var(--amber)'], [500, 476, 'var(--lilac)'], [630, 448, 'var(--clay)']].map(([x, y, c]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="30" fill={c} />
            <text x={x} y={y + 7} className="rm" fontSize="20">
              RM
            </text>
          </g>
        ))}
        <path d="M376 290c8-50 4-90-6-130h60c-10 40-14 80-6 130z" fill="#a8693c" />
        <g className="palm">
          <path d="M400 190c-60 16-122-10-112-62-40-60 40-106 84-74 30-50 114-36 108 20 60 6 66 92 6 102-20 24-54 26-86 14z" fill="#3fae74" />
          <circle cx="350" cy="112" r="13" fill="var(--amber)" />
          <circle cx="424" cy="80" r="13" fill="var(--amber)" />
          <circle cx="462" cy="136" r="13" fill="var(--amber)" />
          <circle cx="392" cy="150" r="13" fill="var(--amber)" />
        </g>
      </g>
    </Layer>
  </>
);

const ART = {
  'maxis-agents': Maxis,
  'iz-finance': Finance,
  crux: Crux,
  bina: Bina,
  urbanfloodbench: Flood,
  niagamap: Niaga,
  akarswarm: Akar,
};

const Poster = ({ slug, className = '' }) =>
  ART[slug] ? (
    <Scene view={VIEW} className={`poster ${className}`} aria-hidden="true">
      {ART[slug]}
    </Scene>
  ) : null;

export default Poster;

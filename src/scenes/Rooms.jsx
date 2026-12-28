import { useCallback, useEffect, useRef, useState } from 'react';

import { play } from '../sound/sound.js';
import { useRadio } from '../sound/radio.js';
import Iz from './Iz.jsx';
import { Bot } from './Posters.jsx';
import Rain from './Rain.jsx';
import Scene, { Layer, Spot, calm } from './Scene.jsx';
import { Cat, CatSpot, Far } from './Street.jsx';
import { usePastime } from './pastime.js';
import { range } from './range.js';
import './rooms.css';

const INK = 'var(--night)';

/* The inside of each shop, 900 by 600: what a visitor sees after walking in from the street. The box on the page has the
   same shape, so nothing is ever cut off. Things that matter stay 40 units away from the edges. */
const VIEW = [0, 0, 900, 600];

const Sky = () => (
  <div className="sky" aria-hidden="true">
    <i />
    <i />
    <i />
  </div>
);

/* A wall with a window cut into it, a skirting board and a floor of planks. */
const Wall = ({ c, floor, y = 486, hole }) => (
  <g stroke={INK} strokeWidth="3">
    <path d={`M-60-60h1020v${y + 60}H-60z${hole ?? ''}`} fillRule="evenodd" fill={c} />
    <path d={`M-60 ${y - 16}h1020v16H-60z`} fill="#fff6e4" />
    <path d={`M-60 ${y}h1020v200H-60z`} fill={floor} />
    <path d={range(9).map((i) => `M${450 + (i - 4) * 90} ${y}l${(i - 4) * 70} 200`).join('')} strokeWidth="2" opacity=".28" />
  </g>
);
const box = (x, y, w, h) => `M${x} ${y}v${h}h${w}v-${h}z`;
const Frame = ({ x, y, w, h }) => (
  <g fill="none" stroke={INK}>
    <path d={box(x, y, w, h)} strokeWidth="15" />
    <path d={box(x, y, w, h)} stroke="#fff6e4" strokeWidth="9" />
    <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.42}h${w}`} strokeWidth="9" />
    <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.42}h${w}`} stroke="#fff6e4" strokeWidth="4" />
  </g>
);
/* Oyen, asleep wherever there is room. (x, y) is the left end of what it lies on. */
const Nap = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) scale(1.25) translate(-898 -811)`}>
    <Cat />
  </g>
);
const napAt = (x, y) => [x, y - 76, 124, 80];

/* ---------- Work: the workshop. A robot is on the bench. ---------- */
const WORK = ['fix', 'kopi', 'fix', 'type', 'music', 'stretch'];
export const Workshop = ({ onAsk }) => {
  const [pose, , setPose] = usePastime(WORK, 9000);
  const [awake, setAwake] = useState(false);
  const radio = useRadio() === 'playing';
  const start = () => {
    play('robot');
    setAwake(!awake);
    setPose(awake ? 'fix' : 'wave');
  };
  return (
    <Scene view={VIEW} air="in" className={`rm ${awake ? 'awake' : ''}`}>
      {(b) => (
        <>
          <Sky />
          <Layer box={b} depth={-5}>
            <g transform="translate(300 46) scale(.6)">
              <Far />
            </g>
          </Layer>
          <Rain />
          <Layer box={b} depth={-12} className="rm-in">
            <Wall c="#f8dba6" floor="#c98d5a" hole={box(604, 74, 246, 198)} />
            <Frame x={604} y={74} w={246} h={198} />
            {/* tools on their board */}
            <g stroke={INK} strokeWidth="3">
              <path d="M50 70h232v150H50z" fill="#c9935c" />
              <path d={range(9).flatMap((i) => range(5).map((k) => `M${70 + i * 24} ${88 + k * 28}h.1`)).join('')} strokeWidth="4" opacity=".35" />
              <path d="M82 98h44v18H82z" fill="#c8ccd6" />
              <path d="M98 116h11v76H98z" fill="var(--clay)" />
              <path d="M150 96a15 15 0 1 1 18 15v64a9 9 0 0 1-18 0v-64a15 15 0 0 1 0-15z" fill="#aeb6c6" transform="translate(4 0)" />
              <path d="M202 104h58l-6 34h-34z" fill="#c8ccd6" />
              <path d="M202 104l-10 34h28l-2-34z" fill="var(--amber)" />
              <path d="M204 164h24v11h-24zM228 167h30v5h-30z" fill="var(--sage)" />
            </g>
            {/* the lamp */}
            <g stroke={INK} strokeWidth="3">
              <path d="M446-60v96" strokeWidth="4" />
              <path d="M400 74c0-52 92-52 92 0z" fill="var(--clay)" />
              <path d="M430 74h32c0 18-32 18-32 0z" fill="var(--win)" />
            </g>
            {/* the plan for the robot */}
            <g stroke={INK} strokeWidth="3">
              <path d="M318 112h98v124h-98z" fill="#2f55c8" />
              <path d="M346 142h42v26h-42zM350 176h34v36h-34zM336 182h14M384 182h14M356 152h.1M378 152h.1" fill="none" stroke="#dfe9ff" />
              <path d="M330 224h40M330 126h20" stroke="#dfe9ff" strokeWidth="2" />
            </g>
          </Layer>
          <Layer box={b} depth={-18} className="rm-in">
            <Iz pose={pose} x={398} y={404} s={1.35} music={radio} />
          </Layer>
          <Layer box={b} depth={-18} className="rm-in">
            {/* the bench and what is on it */}
            <g stroke={INK} strokeWidth="3">
              <path d="M78 424h46v116H78zM776 424h46v116h-46z" fill="#a56f42" />
              <path d="M124 430h652v74H124z" fill="#b98350" />
              {range(3).map((i) => (
                <g key={i}>
                  <path d={`M${146 + i * 210} 442h188v50H${146 + i * 210}z`} fill="#c9935c" />
                  <path d={`M${222 + i * 210} 467h36`} strokeWidth="7" />
                </g>
              ))}
              <path d="M50 400h800v26H50z" fill="#d9a869" />
              {/* a screen with the plan of five agents */}
              <path d="M136 398l8-22h44l8 22z" fill="#aeb6c6" />
              <path d="M92 278h148v100H92z" fill="#17233f" />
              <path d="M166 306v14M122 320h88M122 320v14M144 320v14M166 320v14M188 320v14M210 320v14" stroke="#8ee3f5" strokeWidth="2.5" fill="none" />
              <path d="M156 292h20v14h-20z" fill="var(--amber)" strokeWidth="2" />
              {['var(--amber)', 'var(--aqua)', 'var(--sage)', 'var(--pink)', 'var(--lilac)'].map((c, i) => (
                <path key={c} className="rm-dot" style={{ '--i': i }} d={`M${114 + i * 22} 334h16v14h-16z`} fill={c} strokeWidth="2" />
              ))}
              <path d="M264 400v-32h30v32z" fill="var(--pink)" />
              <path d="M270 368v-26M279 368v-34M288 368v-22" strokeWidth="5" />
            </g>
            <g className="rm-bot" stroke={INK} strokeWidth="3.2" fill="none">
              <path className="rm-arm" d="M548 336c-18 8-22 26-14 44" strokeWidth="9" />
              <path className="rm-arm rm-r" d="M632 336c18 8 22 26 14 44" strokeWidth="9" />
              <Bot x={590} y={316} c="var(--aqua)" s={0.94} tool={<path d="M-22 22h44v34h-44zM-13 32h.1M0 32h.1M13 32h.1M-13 45h26" fill="#fff7e6" strokeWidth="4" />} />
              <path d="M604 398c30 0 24-14 50-14" stroke="#e8412f" strokeWidth="4" />
            </g>
            <Nap x={690} y={402} />
          </Layer>
          <Layer box={b} depth={-26} className="rm-in">
            {/* finished ones, packed */}
            <g stroke={INK} strokeWidth="3">
              {[
                [250, 'var(--sage)'],
                [324, 'var(--lilac)'],
              ].map(([x, c], i) => (
                <Bot key={c} x={x} y={522} c={c} s={0.62} i={i + 1} />
              ))}
              <path d="M200 520h176v64H200z" fill="#d9a869" />
              <path d="M200 520h176M200 552h176M288 520v64" strokeWidth="2.5" />
              <path d="M222 562h40v14h-40z" fill="#fff7e6" strokeWidth="2" />
            </g>
          </Layer>
          <Spot at={[540, 226, 102, 172]} depth={-18} className="rm-toy" onClick={start} aria-pressed={awake} aria-label="The robot on the bench">
            <span>{awake ? 'Switch it off' : 'Switch it on'}</span>
          </Spot>
          <CatSpot at={napAt(690, 402)} depth={-18} up onAsk={onAsk} />
        </>
      )}
    </Scene>
  );
};

/* ---------- Writing: the press room ---------- */
const PRESS = ['type', 'kopi', 'type', 'read', 'stretch', 'type'];
const Sheet = ({ x, y, i }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="rm-sheet" style={{ '--i': i }} stroke={INK} strokeWidth="2.6">
      <path d="M-30 4h60v78h-60z" fill="#fff" />
      <path d="M-20 18h40" strokeWidth="5" />
      {i % 2 ? <path d="M-20 28h40v20h-40z" fill={['var(--amber)', 'var(--aqua)', 'var(--pink)', 'var(--sage)'][i % 4]} strokeWidth="2" /> : <path d="M-20 30h40M-20 39h32M-20 48h38" strokeWidth="2" opacity=".6" />}
      <path d="M-20 58h40M-20 67h28" strokeWidth="2" opacity=".6" />
      <path d="M-4-6h8v18h-8z" fill="#c9935c" strokeWidth="2" />
    </g>
  </g>
);
export const PressRoom = ({ onAsk }) => {
  const [pose, , setPose] = usePastime(PRESS, 9000);
  const [ding, setDing] = useState(0);
  const radio = useRadio() === 'playing';
  const type = () => {
    play('type');
    setPose('type');
    setDing((n) => n + 1);
  };
  return (
    <Scene view={VIEW} air="in" className="rm">
      {(b) => (
        <>
          <Sky />
          <Layer box={b} depth={-5}>
            <g transform="translate(-236 116) scale(.56)">
              <Far />
            </g>
          </Layer>
          <Rain />
          <Layer box={b} depth={-12} className="rm-in">
            <Wall c="#cfe7f3" floor="#b98a62" hole={box(56, 178, 190, 196)} />
            <Frame x={56} y={178} w={190} h={196} />
            {/* the shelves */}
            <g stroke={INK} strokeWidth="3">
              <path d="M622 142h230v330H622z" fill="#a56f42" />
              {range(4).map((r) => (
                <g key={r}>
                  <path d={`M636 ${156 + r * 78}h202v66H636z`} fill="#6e4527" />
                  {range(10)
                    .filter((i) => (i * 3 + r * 5) % 11 !== 0)
                    .map((i) => {
                      const h = 44 + ((i * 7 + r * 3) % 4) * 5;
                      return <path key={i} d={`M${640 + i * 19} ${222 + r * 78 - h}h16v${h}h-16z`} fill={['var(--clay)', 'var(--sage)', '#fff7e6', 'var(--lilac)', 'var(--amber)', 'var(--aqua)', 'var(--pink)'][(i * 5 + r * 3) % 7]} strokeWidth="2.2" />;
                    })}
                </g>
              ))}
            </g>
            {/* drafts, drying */}
            <path d="M-40 60C200 96 420 104 640 74S880 40 940 44" fill="none" stroke={INK} strokeWidth="3.5" />
            {[
              [96, 78],
              [196, 88],
              [300, 94],
              [410, 95],
              [520, 88],
            ].map(([x, y], i) => (
              <Sheet key={x} x={x} y={y} i={i} />
            ))}
          </Layer>
          <Layer box={b} depth={-18} className="rm-in">
            <Iz pose={pose} x={404} y={398} s={1.35} music={radio} />
          </Layer>
          <Layer box={b} depth={-18} className="rm-in">
            <g stroke={INK} strokeWidth="3">
              {/* the desk */}
              <path d="M250 430h314v88H250z" fill="#277a72" />
              <path d="M112 430h146v116H112zM556 430h146v116H556z" fill="#2f8f86" />
              <path d="M126 444h118v40H126zM126 494h118v40H126zM570 444h118v40H570zM570 494h118v40H570z" fill="#46a99b" />
              <path d="M172 464h26M172 514h26M616 464h26M616 514h26" strokeWidth="7" />
              <path d="M84 406h646v26H84z" fill="#e4b06c" />
              {/* the typewriter, from behind */}
              <g key={ding} className={ding ? 'rm-ding' : undefined}>
                <g className="rm-paper">
                  <path d="M366 332h76v40h-76z" fill="#fff" />
                  <path d="M376 342h44M376 351h54" strokeWidth="2.4" opacity=".6" />
                </g>
                <path d="M340 360h128v12H340z" fill="#3b3f55" />
                <path d="M330 355h12v22h-12zM466 355h12v22h-12z" fill="#c8ccd6" />
                <path d="M478 364l18-9" strokeWidth="5" />
                <path d="M334 406l9-34h122l9 34z" fill="#e0725a" />
                <path d="M370 382h68v14h-68z" fill="#fff7e6" strokeWidth="2.4" />
              </g>
              {/* a lamp */}
              <path d="M142 406v-8h44v8zM164 398v-46c0-14 8-20 18-24" fill="#d9a441" />
              <path d="M164 398v-46c0-14 8-20 18-24" fill="none" strokeWidth="6" />
              <path d="M150 338c4-30 62-34 76-6l-10 14z" fill="#2f8f66" />
              {/* the papers */}
              {range(4).map((i) => (
                <g key={i}>
                  <path d={`M${552 + (i % 2) * 5} ${392 - i * 13}h136v13H${552 + (i % 2) * 5}z`} fill={i % 2 ? '#fff' : '#e9e3d6'} />
                  <path d={`M${564 + (i % 2) * 5} ${398.5 - i * 13}h50`} strokeWidth="2" opacity=".55" />
                </g>
              ))}
            </g>
            <Nap x={562} y={354} />
          </Layer>
          <Layer box={b} depth={-26} className="rm-in">
            <g stroke={INK} strokeWidth="3">
              {/* what did not work */}
              <path d="M314 520h72l-8 62h-56z" fill="#aeb6c6" />
              <path d="M320 532h60M322 546h56M324 560h52" strokeWidth="2" opacity=".5" />
              <path d="M326 520l6-16 14 4 8-12 14 8 12 16z" fill="#fff" />
              <path d="M424 566l12-14 18 2 8 16-12 12-20-2zM286 566l10-10 14 6 2 14-16 6z" fill="#fff" />
            </g>
          </Layer>
          <Spot at={[326, 326, 172, 82]} depth={-18} className="rm-toy" onClick={type} aria-label="The typewriter. Type a line">
            <span>Type a line</span>
          </Spot>
          <CatSpot at={napAt(562, 354)} depth={-18} up onAsk={onAsk} />
        </>
      )}
    </Scene>
  );
};

/* ---------- About: the photo studio. Oyen takes the pictures. ---------- */
const SHOTS = ['peace', 'read', 'kopi', 'stand', 'lift', 'wave', 'music'];
export const Studio = ({ onAsk }) => {
  const [pose, next] = usePastime(SHOTS, 4600);
  const radio = useRadio() === 'playing';
  const flash = useRef(null);
  const first = useRef(true);
  const pop = useCallback(() => {
    if (first.current || calm()) {
      first.current = false;
      return;
    }
    flash.current?.animate([{ opacity: 0.55 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
  }, []);
  useEffect(pop, [pose, pop]);
  return (
    <Scene view={VIEW} air="in" className="rm">
      {(b) => (
        <>
          <Layer box={b} depth={-8} className="rm-in">
            <Wall c="#d9cbf5" floor="#b08a74" y={470} />
            {/* earlier pictures */}
            <g stroke={INK} strokeWidth="3">
              <path d="M54 72h86v86H54z" fill="#fff7e6" />
              <path d="M66 84h62v62H66z" fill="var(--amber)" />
              <path d="M82 100h30v14c0 8-7 13-15 13s-15-5-15-13zM82 104c-10-2-10 13 2 13M112 104c10-2 10 13-2 13M97 127v9M88 138h18" fill="#fff7e6" strokeWidth="2.6" />
              <path d="M162 92h72v58h-72z" fill="#fff7e6" />
              <path d="M172 102h52v38h-52z" fill="var(--aqua)" strokeWidth="2.6" />
              <path d="M174 138l16-20 12 13 8-8 12 15" fill="none" strokeWidth="2.6" />
            </g>
            {/* the paper backdrop, painted with the city at dusk */}
            <g stroke={INK} strokeWidth="3">
              <path d="M284 40h400" strokeWidth="13" />
              <path d="M284 40h400" stroke="#c8ccd6" strokeWidth="6" />
              <path d="M304 42h360v428l34 74H270l34-74z" fill="#f6a06b" />
              <path d="M305.500 43.500h357v120h-357z" fill="#a8488f" stroke="none" />
              <path d="M305.500 163h357v110h-357z" fill="#e0727a" stroke="none" />
              <circle cx="592" cy="212" r="36" fill="#ffe08a" stroke="none" />
              <g fill="#5f3380" stroke="none">
                <path d="M306 330h44v-60h38v40h30v160H306zM548 470V318h34v-46h40v70h40v128z" />
                <path d="M418 470V206l12-26 12 26v264zM462 470V206l12-26 12 26v264zM440 296h24v9h-24z" />
              </g>
              <path d="M304 470h360" strokeWidth="2" opacity=".4" />
              <path d="M304 42h360v428l34 74H270l34-74z" fill="none" />
            </g>
          </Layer>
          <Layer box={b} depth={-16} className="rm-in">
            <ellipse cx="484" cy="520" rx="78" ry="10" fill={INK} opacity=".2" />
            <Iz pose={pose} x={484} y={380} s={1.55} legs music={radio} />
          </Layer>
          <Layer box={b} depth={-22} className="rm-in">
            <g stroke={INK} strokeWidth="3">
              {/* the big light */}
              <path d="M790 270v270M790 500l-44 48M790 500l44 48" fill="none" strokeWidth="7" />
              <path d="M736 116l106 40-26 124-100-54z" fill="#3b3f55" />
              <path d="M736 116l-20 110 100 54 8-42-72-38z" fill="#fff3c4" />
              <path d="M736 116l-20 110 100 54" fill="none" />
              {/* the camera */}
              <path d="M206 360L160 552M212 360l4 196M218 360l48 184" fill="none" strokeWidth="8" />
              <path d="M206 360L160 552M212 360l4 196M218 360l48 184" fill="none" stroke="#c9935c" strokeWidth="3" />
              <path d="M150 276h96v78h-96z" fill="#b5553c" />
              <path d="M246 288h26v54h-26z" fill="#3b3f55" />
              <path d="M272 296h16v38h-16z" fill="#8ee3f5" />
              <path d="M172 262h40v14h-40z" fill="#3b3f55" />
              <circle cx="180" cy="314" r="13" fill="var(--amber)" />
              <circle cx="180" cy="314" r="4" fill={INK} />
              {/* a stool for the photographer */}
              <path d="M48 552l12-118h68l12 118h-14l-7-52H69l-7 52z" fill="#e8412f" />
              <path d="M44 422h100v14H44z" fill="#e8412f" />
            </g>
            <Nap x={32} y={424} />
          </Layer>
          <i ref={flash} className="rm-flash" aria-hidden="true" />
          <Spot
            at={[146, 258, 146, 100]}
            depth={-22}
            className="rm-toy"
            onClick={() => {
              play('camera');
              next();
            }}
            aria-label="The camera. Take a picture of Ing Zhen">
            <span>Take a picture</span>
          </Spot>
          <CatSpot at={napAt(32, 424)} depth={-22} up onAsk={onAsk} />
        </>
      )}
    </Scene>
  );
};

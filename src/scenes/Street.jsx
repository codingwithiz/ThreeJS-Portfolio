import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

import { play, remembered } from '../sound/sound.js';
import SoundButton from '../sound/SoundButton.jsx';
import { StreetRadio } from '../sound/RadioDock.jsx';
import { useRadio } from '../sound/radio.js';
import { StampButton } from '../stamps/StampCard.jsx';
import { useStamps } from '../stamps/stamps.js';
import Iz from './Iz.jsx';
import StillButton from './StillButton.jsx';
import Rain, { Bolt, BoltDefs, Cover, Drips, Puddles, Stand, Umbrella } from './Rain.jsx';
import Scene, { Layer, Spot, calm } from './Scene.jsx';
import { usePastime } from './pastime.js';
import { resetPhase, usePhase } from './phase.js';
import { range } from './range.js';
import { resetSeason, useSeason } from './season.js';
import { THINGS } from './things.jsx';
import { resetWeather, useWeather } from './weather.js';

// The decorations load only when the street is dressed for something.
const Festive = lazy(() => import('./Festive.jsx'));

const INK = 'var(--night)';
const G = 790; // the ground

/* ---------- far away ---------- */
const FAR = [[-60, 330, 90], [40, 262, 70], [120, 300, 80], [212, 236, 56], [276, 286, 88], [372, 214, 50], [430, 262, 66], [742, 178, 46], [796, 222, 70], [872, 160, 40], [918, 236, 56], [1092, 226, 66], [1262, 262, 60], [1330, 204, 54], [1392, 288, 90], [1490, 240, 60], [1556, 306, 110]];
const NEARER = [[-60, 372, 120], [70, 322, 92], [172, 352, 70], [250, 300, 74], [334, 336, 96], [438, 290, 70], [1096, 300, 80], [1184, 344, 92], [1284, 312, 72], [1366, 350, 100], [1476, 296, 70], [1552, 340, 120]];

const Petronas = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-1.5 86h3v34h-3zM-6 120h12l3 22H-9zM-11 142h22l3 26h-28zM-16 168h32l3 34h-38zM-21 202h42l3 40h-48zM-26 242h52v400h-52z" />
    <path d="M-26 262h52M-26 282h52M-26 302h52M-22 222h44M-17 184h34M-12 154h24" stroke="var(--far-l)" strokeWidth="2.5" fill="none" />
    <path d="M-8 170v300M8 170v300" stroke="var(--far-l)" strokeWidth="1.5" fill="none" />
  </g>
);

export const Far = () => (
  <g fill="var(--far)">
    {FAR.map(([x, y, w]) => (
      <path key={x} d={`M${x} ${y}h${w}v420h-${w}z`} />
    ))}
    <Petronas x={574} />
    <Petronas x={664} />
    <path d="M598 258h42v9h-42zM604 292l15-25 15 25" stroke="var(--far)" strokeWidth="4" />
    {/* Merdeka 118 */}
    <path d="M1021 78l5 74 24 40 10 60-8 400h-66l-10-380 14-90 26-30z" />
    <path d="M1026 152l-22 100 14 400M1026 152l12 96-20 100M1050 192l-12 56 12 120" stroke="var(--far-l)" strokeWidth="2" fill="none" />
    {/* KL Tower */}
    <path d="M1208 134h4l2 44h-8zM1196 178h28l8 12-10 16h-24l-10-16zM1204 206h12l5 440h-22z" />
  </g>
);

export const Mid = () => (
  <g>
    <g fill="var(--blk)">
      {NEARER.map(([x, y, w]) => (
        <path key={x} d={`M${x} ${y}h${w}v420h-${w}z`} />
      ))}
    </g>
    <g fill="url(#st-win)">
      {NEARER.map(([x, y, w]) => (
        <path key={x} d={`M${x + 8} ${y + 10}h${w - 16}v180h-${w - 16}z`} />
      ))}
    </g>
    {/* the elevated line */}
    <path d="M-60 322h1720v9H-60z" fill="var(--blk-d)" />
    <path d={range(12).map((i) => `M${-20 + i * 150} 330h12v200h-12z`).join('')} fill="var(--blk-d)" />
  </g>
);

export const Train = () => (
  <g className="st-train">
    {range(3).map((i) => (
      <g key={i} transform={`translate(${i * 122} 0)`}>
        <rect x="0" y="288" width="118" height="33" rx={i === 2 ? 12 : 5} fill="#f4f1ea" />
        <path d="M0 311h118" stroke="var(--accent)" strokeWidth="5" />
        <path d={range(5).map((k) => `M${10 + k * 21} 295h14v10h-14z`).join('')} fill="var(--win)" />
      </g>
    ))}
  </g>
);

/* ---------- a shophouse: every page is one of these ---------- */
const Window = ({ x, y, w = 44, h = 92, c, frame }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M-5 ${h + 5}V${w / 2}a${w / 2 + 5} ${w / 2 + 5} 0 0 1 ${w + 10} 0v${h + 5 - w / 2}z`} fill={frame} stroke={INK} strokeWidth="2.5" />
    <path d={`M0 ${w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0z`} fill="var(--win)" stroke={INK} strokeWidth="2" />
    <path d={`M${w / 2} ${w / 2}V0M${w / 2} ${w / 2}L${w * 0.16} ${w * 0.16}M${w / 2} ${w / 2}L${w * 0.84} ${w * 0.16}`} stroke={INK} strokeWidth="1.5" />
    <path d={`M0 ${w / 2}h${w}v${h - w / 2}h-${w}z`} fill={c} stroke={INK} strokeWidth="2" />
    <path d={`M${w / 2} ${w / 2}V${h}` + range(Math.floor((h - w / 2 - 8) / 7)).map((i) => `M4 ${w / 2 + 7 + i * 7}h${w / 2 - 8}M${w / 2 + 4} ${w / 2 + 7 + i * 7}h${w / 2 - 8}`).join('')} stroke={INK} strokeWidth="1.5" opacity=".75" />
  </g>
);

export const Facade = ({ x, w, ridge, eave, up, open, wall, trim, shut, roof = '#d9674a', n = 3, winH = 92, children }) => {
  const gap = (w - 36) / n;
  return (
    <g>
      <path d={`M${x} ${eave}h${w}V${G}h-${w}z`} fill={wall} stroke={INK} strokeWidth="3" />
      {/* roof */}
      <path d={`M${x - 8} ${eave}L${x + 8} ${ridge}h${w - 16}L${x + w + 8} ${eave}z`} fill={roof} stroke={INK} strokeWidth="3" />
      <path d={range(Math.floor(w / 13)).map((i) => `M${x + 10 + i * 13} ${ridge + 3}l${((i * 13 + 10) / w - 0.5) * 14} ${eave - ridge - 5}`).join('')} stroke="#8f3524" strokeWidth="2" opacity=".55" />
      <path d={`M${x + 4} ${ridge}h${w - 8}`} stroke={INK} strokeWidth="7" />
      <path d={`M${x + 6} ${ridge}h${w - 12}`} stroke="#f0937a" strokeWidth="2.5" />
      {/* cornice, shaded below the eave */}
      <path d={`M${x} ${eave}h${w}v13h-${w}z`} fill={trim} stroke={INK} strokeWidth="2.5" />
      <path d={`M${x + 2} ${eave + 14.5}h${w - 4}v13h-${w - 4}z`} fill={INK} opacity=".14" />
      {/* pilasters */}
      <path d={`M${x} ${eave + 13}h16v${up - eave - 13}h-16zM${x + w - 16} ${eave + 13}h16v${up - eave - 13}h-16z`} fill={trim} stroke={INK} strokeWidth="2.5" />
      {range(n).map((i) => (
        <Window key={i} x={x + 18 + gap * i + gap / 2 - 22} y={eave + 34} h={winH} c={shut} frame={trim} />
      ))}
      {/* glazed tiles under the windows */}
      <g transform={`translate(${x + 20} ${up - 27})`}>
        <path d={`M0 0h${w - 40}v18H0z`} fill={trim} stroke={INK} strokeWidth="2" />
        <path d={range(Math.floor((w - 44) / 18)).map((i) => `M${11 + i * 18} 3l6 6-6 6-6-6z`).join('')} fill={shut} />
      </g>
      {/* what the open shop is cut into */}
      <path d={`M${x} ${up}h${w}v${open - up}h-${w}z`} fill={trim} stroke={INK} strokeWidth="2.5" />
      <path d={`M${x + 16} ${open}h${w - 32}V${G}h-${w - 32}z`} fill="#3a2a35" stroke={INK} strokeWidth="2.5" />
      {children}
    </g>
  );
};

export const NB = { ridge: 330, eave: 370, up: 546, open: 612 };

const Awning = ({ x, w, y, c }) => {
  const n = Math.round(w / 22);
  const s = w / n;
  return (
    <g>
      {range(n).map((i) => (
        <path key={i} d={`M${x + i * s} ${y}h${s}l${(i + 1 - n / 2) * 1.6} 30a${s / 2 + 0.8} 9 0 0 1 ${-(s + 1.6)} 0z`} fill={i % 2 ? '#fff7e6' : c} stroke={INK} strokeWidth="2" />
      ))}
    </g>
  );
};

/* Work: a workshop with a robot arm on the bench */
const WorkShop = () => (
  <g stroke={INK} strokeWidth="2.5">
    <path d="M276 612h208v178H276z" fill="var(--room)" />
    <path d="M292 648h80v52h-80z" fill="#c9935c" strokeWidth="2" />
    <path d="M304 660v18M300 660h8M322 658v26l-5 6h10l-5-6M342 658l10 24M352 658l-10 24M360 664a5 5 0 1 1 .1 0v24" fill="none" />
    <path d="M396 640h66v46h-66z" fill="#22307a" />
    <path d="M404 652h26M404 662h40M404 672h18" stroke="var(--sage)" strokeWidth="3" />
    <path d="M284 734h192v12H284z" fill="#c9935c" />
    <path d="M294 746v44M466 746v44" strokeWidth="7" />
    <path d="M326 734v-10h36v10z" fill="var(--amber)" />
    <g className="st-arm">
      <path d="M344 724l-12-36 34-18" fill="none" strokeWidth="13" />
      <path d="M344 724l-12-36 34-18" fill="none" stroke="var(--amber)" strokeWidth="7" />
      <circle cx="332" cy="688" r="6" fill="#fff7e6" />
      <path d="M366 670l10-7M366 670l12 4" strokeWidth="4" />
    </g>
    <path d="M394 716h30v18h-30z" fill="var(--clay)" />
    <path d="M434 710a12 12 0 1 1 .1 0" fill="var(--aqua)" transform="translate(4 24)" />
    <Awning x={270} w={220} y={604} c="var(--clay)" />
  </g>
);

/* Writing: a news stand */
const NewsStand = () => (
  <g stroke={INK} strokeWidth="2.5">
    <path d="M1116 612h208v178h-208z" fill="var(--room)" />
    {range(3).map((r) => (
      <g key={r}>
        {range(9).map((i) => (
          <path key={i} d={`M${1126 + i * 21 + (i % 3)} ${682 - (r === 0 ? 34 : 30) + r * 0}h16v32h-16z`} transform={`translate(0 ${r * 38})`} fill={['var(--pink)', 'var(--aqua)', '#fff7e6', 'var(--amber)', 'var(--sage)', 'var(--lilac)', 'var(--clay)'][(i * 3 + r * 2) % 7]} strokeWidth="1.8" />
        ))}
        <path d={`M1120 ${682 + r * 38}h200`} strokeWidth="5" />
      </g>
    ))}
    <path d="M1132 764h110v26h-110z" fill="#c9935c" />
    <path d="M1140 744h42v20h-42zM1190 750h42v14h-42z" fill="#fff7e6" />
    <path d="M1145 750h32M1145 756h22M1195 756h30" strokeWidth="1.5" />
    <Awning x={1110} w={220} y={604} c="var(--aqua)" />
  </g>
);

/* About: a photo studio with portraits in the window */
const Studio = () => (
  <g stroke={INK} strokeWidth="2.5">
    <path d="M1356 612h208v178h-208z" fill="var(--room)" />
    <path d="M1368 648h120v104h-120z" fill="#fff7e6" />
    <path d="M1380 660h42v54h-42z" fill="var(--aqua)" />
    <path d="M1390 714v-9c0-12 22-12 22 0v9z" fill="#22307a" />
    <circle cx="1401" cy="686" r="10" fill="#f2c39b" />
    <path d="M1390 685c-1-15 23-16 22 0-5-6-14-7-22 0z" fill={INK} />
    <path d="M1434 662h42v26h-42zM1434 698h42v26h-42z" fill="var(--pink)" />
    <path d="M1438 684l10-12 8 8 6-6 10 10M1442 718l8-10 6 6 8-10 8 14" fill="none" strokeWidth="2" />
    <path d="M1368 732h120v20h-120z" fill="var(--lilac)" />
    <path d="M1500 640h52v150h-52z" fill="#7a3b52" />
    <path d="M1508 640c10 50 4 100-4 150M1528 640c4 60 4 90 0 150M1546 640c-6 50-2 100 4 150" fill="none" strokeWidth="2" />
    <Awning x={1350} w={220} y={604} c="var(--lilac)" />
  </g>
);

/* 2026: a small cinema, which plays my year */
const Cinema = () => (
  <g stroke={INK} strokeWidth="2.5">
    <path d="M36 612h208v178H36z" fill="#3a1f33" />
    {/* the screen */}
    <path d="M78 640h124v84H78z" fill="#fff7e6" />
    <circle cx="140" cy="682" r="24" fill="var(--clay)" />
    <path d="M132 669l22 13-22 13z" fill="#fff7e6" />
    {/* the curtains */}
    <path d="M36 612h50c-4 60-14 118-30 178H36zM244 612h-50c4 60 14 118 30 178h20z" fill="#c2304a" />
    <path d="M52 612c2 60-2 120-10 178M70 612c0 60-6 110-18 160M228 612c-2 60 2 120 10 178M210 612c0 60 6 110 18 160" fill="none" strokeWidth="1.8" />
    <path d="M36 612h208v16c-17 14-35 14-52 0-17 14-35 14-52 0-17 14-35 14-52 0-17 14-35 14-52 0z" fill="#e8506a" />
    {/* two rows of heads */}
    <path d="M70 790v-20c0-14 24-14 24 0v20zM108 790v-20c0-14 24-14 24 0v20zM148 790v-20c0-14 24-14 24 0v20zM186 790v-20c0-14 24-14 24 0v20z" fill={INK} />
    {/* washing */}
    <path d="M36 474h208" strokeWidth="2" />
    <g className="st-wash">
      <path d="M56 475h34l-4 34H60z" fill="var(--amber)" />
      <path d="M108 475h14v36h-14zM124 475h14v36h-14z" fill="#22307a" />
      <path d="M158 475h40v26h-40z" fill="var(--pink)" />
      <path d="M212 475h22l-3 28h-16z" fill="#fff7e6" />
    </g>
  </g>
);

/* The wall calendar every kopitiam has: a page a day. Pressing it turns to the next festival. */
const Calendar = ({ date, season }) => (
  <g stroke={INK} strokeWidth="2.5">
    <path d="M818 588l-20 10h40z" fill="none" strokeWidth="2" />
    <path d="M788 596h60v84h-60z" fill="#fff" />
    <path d="M788 596h60v20h-60z" fill="#d42a1e" />
    <path d="M791 683h54M793 686h50" strokeWidth="1.6" />
    <g key={`${date.getTime()}${season}`} className="st-page">
      <path d="M790 617h56v61h-56z" fill="#fff" stroke="none" />
      <text x="818" y="611" className="st-mon">
        {MONTHS[date.getUTCMonth()]}
      </text>
      <text x="818" y="660" className="st-date" fill={season ? '#d42a1e' : INK}>
        {date.getUTCDate()}
      </text>
      <path d="M800 670h36" stroke={season ? '#d42a1e' : '#8b93a3'} strokeWidth="3" />
    </g>
  </g>
);
const MONTHS = ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGOS', 'SEP', 'OKT', 'NOV', 'DIS'];

const Lantern = ({ x, i }) => (
  <g className="st-lan" style={{ '--i': i }} stroke={INK} strokeWidth="2.2">
    <path d={`M${x} 540v14`} />
    <path d={`M${x - 15} 566c0-9 7-12 15-12s15 3 15 12-7 13-15 13-15-4-15-13z`} fill="#e8412f" />
    <path d={`M${x - 6} 555c-4 6-4 17 0 23M${x + 6} 555c4 6 4 17 0 23`} fill="none" strokeWidth="1.5" />
    <path d={`M${x} 579v13`} stroke="var(--amber)" strokeWidth="3" />
  </g>
);

/* The shop in the middle. Its sign is the page's heading. */
const Kopitiam = ({ pose, music, calendar }) => (
  <g>
    <g stroke={INK} strokeWidth="2.5">
      <path d="M540 556h520v234H540z" fill="var(--room)" />
      <path d="M540 556h520v30H540z" fill={INK} opacity=".16" stroke="none" />
      <path d="M540 700h520v90H540z" fill="var(--room-d)" />
      <path d={range(26).map((i) => `M${540 + i * 20} 700v90`).join('') + 'M540 722h520M540 744h520M540 766h520'} strokeWidth="1" opacity=".22" />
      {/* menu board */}
      <path d="M560 604h92v76h-92z" fill="#214a43" />
      <path d="M572 620h44M572 634h58M572 648h36M572 662h50" stroke="#fff7e6" strokeWidth="3.5" />
      <path d="M636 620h6M636 648h6M636 662h6" stroke="var(--amber)" strokeWidth="3.5" />
      {/* shelves of jars */}
      <path d="M862 640h180M862 690h180" strokeWidth="6" />
      {range(6).map((i) => (
        <g key={i} transform={`translate(${868 + i * 29} 0)`}>
          <path d="M0 614h22v23H0z" fill={['var(--clay)', 'var(--amber)', 'var(--sage)', 'var(--pink)', '#fff7e6', 'var(--aqua)'][i]} strokeWidth="2" />
          <path d="M3 608h16v6H3z" fill={INK} />
          <path d="M1 664h20v23H1z" fill={['#fff7e6', 'var(--aqua)', 'var(--clay)', 'var(--lilac)', 'var(--amber)', 'var(--sage)'][i]} strokeWidth="2" />
          <path d="M4 658h14v6H4z" fill={INK} />
        </g>
      ))}
      {/* counter with the kopi pots */}
      <path d="M850 726h206v64H850z" fill="#b5553c" />
      <path d="M844 716h216v12H844z" fill="#fff7e6" />
      <path d="M862 738h182v40H862z" fill="none" strokeWidth="2" />
      <path d="M880 716v-22h26v22zM906 700h10l6-8M884 694h18l-4-8h-10z" fill="#c8ccd6" />
      <path d="M940 716v-28h30v28zM970 696h10l6-8M944 688h22l-4-8h-14z" fill="#c8ccd6" />
      <path className="st-steam" d="M893 680c-5-7 5-10 0-18M955 674c-5-7 5-10 0-18" fill="none" stroke="#fff7e6" strokeWidth="3" />
    </g>
    {calendar}
    <Iz pose={pose} x={717} y={752} music={music} />
    {/* the radio on the counter */}
    <g transform="translate(988 674) scale(.42)" stroke={INK} strokeWidth="5" fill="none" className={music ? 'tuned' : undefined}>
      {THINGS.radio.draw}
    </g>
    {/* the marble table and the laptop */}
    <g stroke={INK} strokeWidth="2.5">
      <path d="M716 760v30M690 790c4-12 14-18 26-18s22 6 26 18" fill="none" strokeWidth="7" />
      <path d="M624 750h188v11H624z" fill="#fff" />
      <path d="M686 750l6-34h52l6 34z" fill="#dfe4ee" />
      <path d="M715 730h7l-3.5 5z" fill="var(--accent)" stroke="none" />
      {pose !== 'kopi' && <path d="M640 750v-13h20v13zM660 740h5v6h-5" fill="#fff7e6" />}
      <path d="M770 750c0-5 30-5 30 0zM774 744h22l3 4h-28z" fill="var(--amber)" />
    </g>
  </g>
);

const Near = ({ pose, music, calendar }) => (
  <g>
    <Facade x={-190} w={210} {...NB} wall="#f3b8c6" trim="#fff1de" shut="#4a6fc4" />
    <Facade x={20} w={240} {...NB} wall="#a9dcd0" trim="#fff6e4" shut="#e9806b">
      <Cinema />
    </Facade>
    <Facade x={1580} w={240} {...NB} wall="#f7cf8a" trim="#fff6e4" shut="#4ba392" />
    <Facade x={260} w={240} {...NB} wall="#f9c26b" trim="#fff1d8" shut="#2f8f86" n={3}>
      <WorkShop />
    </Facade>
    <Facade x={1100} w={240} {...NB} wall="#9fc9ee" trim="#f4f8ff" shut="#f2a03d">
      <NewsStand />
    </Facade>
    <Facade x={1340} w={240} {...NB} wall="#cbb6f2" trim="#fbf3ff" shut="#e06a92">
      <Studio />
    </Facade>
    {/* the tall one */}
    <g>
      <Facade x={500} w={600} ridge={206} eave={256} up={430} open={548} wall="#f58f73" trim="#fff1de" shut="#2f7f86" n={7} winH={92}>
        <Kopitiam pose={pose} music={music} calendar={calendar} />
      </Facade>
      <path d="M700 258c0-16 14-18 24-20 2-32 32-54 76-54s74 22 76 54c10 2 24 4 24 20z" fill="#fff1de" stroke={INK} strokeWidth="3" />
      <path d="M738 252c2-32 26-54 62-54s60 22 62 54" fill="none" stroke="#f58f73" strokeWidth="5" />
    </g>
  </g>
);

/* The cinema's own sign, the brightest thing on the street: a yellow box with bulbs that run around it. */
const BULBS = [
  ...range(12).map((i) => [28 + i * 20.4, 543]),
  ...range(3).map((i) => [252.4, 559 + i * 16]),
  ...range(12).map((i) => [252.4 - i * 20.4, 607]),
  ...range(3).map((i) => [28, 591 - i * 16]),
];
const Marquee = () => (
  <g>
    <ellipse className="st-halo" cx="140" cy="576" rx="230" ry="130" fill="url(#st-glow)" />
    <g stroke={INK} strokeWidth="3">
      {/* the round part on top */}
      <path d="M102 540c0-50 76-50 76 0z" fill="#e8412f" />
      <circle cx="140" cy="524" r="13" fill="#fff7e6" strokeWidth="2.5" />
      <path d="M136 517l11 7-11 7z" fill="#e8412f" strokeWidth="1.5" />
      <path d="M16 532h248v86H16z" fill="#ffc53d" />
      <path d="M40 554h200v42H40z" fill="#fff7e6" strokeWidth="2.5" />
    </g>
    <text x="140" y="588" className="st-sign st-2026">
      My 2026
    </text>
    {BULBS.map(([x, y], i) => (
      <circle key={i} className="st-bulb" style={{ '--i': i % 3 }} cx={x} cy={y} r="5" />
    ))}
  </g>
);
/* and the lights of a first night, which can be seen from the other end of the street */
const Beams = () => (
  <g className="st-beams">
    <path d="M120 372L-30-560h250z" fill="url(#st-beam)" />
    <path d="M190 372L40-560h250z" fill="url(#st-beam)" />
  </g>
);

const Signs = () =>
  [
    [380, 'Work', '#b8402a'],
    [1220, 'Writing', '#1d5a86'],
    [1460, 'About', '#5a3d9e'],
  ].map(([x, t, c]) => (
    <g key={t}>
      <path d={`M${x - 104} 552h208v48h-208z`} fill={c} stroke={INK} strokeWidth="3" />
      <text x={x} y="588" className="st-sign">
        {t}
      </text>
    </g>
  ));

const Carpet = () => (
  <g stroke={INK} strokeWidth="2.5">
    <path d="M100 790h80l24 40H76z" fill="#d8344a" />
    <path d="M108 790l-20 40M172 790l20 40" stroke="var(--amber)" strokeWidth="2.5" />
    {[58, 222].map((x) => (
      <g key={x}>
        <path d={`M${x} 818v-42`} strokeWidth="7" />
        <path d={`M${x} 818v-42`} stroke="#ffc53d" strokeWidth="3" />
        <path d={`M${x - 10} 820h20`} strokeWidth="6" />
        <circle cx={x} cy="773" r="5.5" fill="#ffc53d" />
      </g>
    ))}
  </g>
);

/* The way up to the roof, for whoever has filled the kopi card: a hut on the roof with its light on. */
const Hatch = () => (
  <g className="st-hatch" stroke={INK} strokeWidth="2.5">
    <circle cx="990" cy="204" r="78" fill="url(#st-glow)" stroke="none" />
    <path d="M952 172h76v72h-76z" fill="#ffe0b0" />
    <path d="M944 160h92v14h-92z" fill="#2f7f86" />
    <path d="M974 188h32v56h-32z" fill="#ffd23f" />
    <path d="M978 236h24M978 226h24M978 216h24M978 206h24" strokeWidth="1.8" opacity=".55" />
    <path d="M1006 188l15 7v47l-15 2z" fill="#3f6f86" />
    <path d="M1036 164c26 18 40 34 56 46M944 164c-30 26-52 34-74 34" fill="none" strokeWidth="1.8" />
    {[
      [1052, 175],
      [1069, 190],
      [1084, 203],
      [926, 178],
      [906, 190],
      [885, 197],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y + 5} r="5" fill="#ffe08a" strokeWidth="1.8" />
    ))}
  </g>
);

const Scooter = () => (
  <g className="st-moto" stroke={INK} strokeWidth="3">
    <g className="st-wheel">
      <circle cx="1140" cy="800" r="19" fill="#4a4550" />
      <circle cx="1140" cy="800" r="8" fill="#dfe4ee" />
    </g>
    <g className="st-wheel">
      <circle cx="1236" cy="800" r="19" fill="#4a4550" />
      <circle cx="1236" cy="800" r="8" fill="#dfe4ee" />
    </g>
    <path d="M1236 800l-14-52" fill="none" strokeWidth="7" />
    <path d="M1128 780c4-22 24-24 44-22l12 24h22l10-32 14 6-10 42h-60c0-12-14-20-32-18z" fill="var(--accent)" />
    <path d="M1130 756c14-6 40-6 52-2l2 9h-52z" fill={INK} />
    <path d="M1212 742l22-10M1226 738l4 12" fill="none" strokeWidth="5" />
    <circle cx="1234" cy="752" r="6" fill="var(--amber)" />
    <path d="M1112 728h38v28h-38z" fill="var(--sage)" />
  </g>
);

export const Pot = ({ x, s = 1, c = 'var(--clay)' }) => (
  <g transform={`translate(${x} 808) scale(${s})`} stroke={INK} strokeWidth="2.5">
    <path d="M0-22c-26-6-34-26-30-44 18 4 28 18 30 36 0-28 6-46 22-58 12 20 4 44-14 58 10-10 24-14 38-10-6 16-24 24-46 18z" fill="#3f9d6b" />
    <path d="M-18-24h38l-5 26h-28z" fill={c} />
  </g>
);

export const Cat = () => (
  <g className="st-cat" stroke={INK} strokeWidth="2.5">
    <path className="st-tail" d="M968 806c26 4 34-10 26-24" fill="none" strokeWidth="9" />
    <path className="st-tail" d="M968 806c26 4 34-10 26-24" fill="none" stroke="#f3a255" strokeWidth="4.5" />
    <path d="M918 810c-4-24 8-40 30-40s34 18 30 40z" fill="#f3a255" />
    <path d="M950 771l-4 12M962 774l-2 11M972 784l-6 9" fill="none" />
    <path d="M900 776l2-22 11 9h12l11-9 2 22c0 12-8 18-19 18s-19-6-19-18z" fill="#f3a255" />
    <g className="st-eye">
      <path d="M910 777c2 3 5 3 7 0M922 777c2 3 5 3 7 0" fill="none" strokeWidth="2" />
    </g>
    <g className="st-eye2" fill={INK} stroke="none">
      <circle cx="913" cy="776" r="3" />
      <circle cx="926" cy="776" r="3" />
    </g>
    <path d="M917 783h5l-2.5 3z" fill={INK} strokeWidth="1" />
    <path className="st-heart" d="M920 742c-10-9-14-14-9-19 4-4 8-1 9 3 1-4 5-7 9-3 5 5 1 10-9 19z" fill="#e8412f" />
  </g>
);

/* The cat is Oyen, who answers questions: this puts a real button and a speech bubble on the drawn one. */
export const CatSpot = ({ at, depth = -28, up, onAsk }) => {
  useEffect(() => {
    window.dispatchEvent(new Event('oyen')); // so that the one in the corner goes away (oyen/Corner.jsx)
  }, []);
  return (
    <Spot at={at} depth={depth} className={up ? 'st-pet up' : 'st-pet'} onClick={onAsk} aria-haspopup="dialog" aria-label="Ask me about Ing Zhen. Opens a chat with Oyen, the AI cat.">
      <span className="oy-b">Ask me</span>
    </Spot>
  );
};

export const Front = ({ bare }) => (
  <g>
    <path d="M-80 790h1760v26H-80z" fill="#e6d8c3" />
    <path d={range(30).map((i) => `M${-80 + i * 60} 790l-8 26`).join('')} stroke="#c4b198" strokeWidth="2" />
    <path d="M-80 816h1760v11H-80z" fill="#b9a88f" />
    <path d="M-80 790h1760M-80 816h1760M-80 827h1760" stroke={INK} strokeWidth="2.5" />
    <path d="M-80 828h1760v160H-80z" fill="#565468" />
    <path d={range(14).map((i) => `M${-60 + i * 130} 872h70`).join('')} stroke="#e8e2d4" strokeWidth="6" />
    {!bare && (
      <>
    <Pot x={546} s={0.9} />
    <Pot x={1086} s={0.8} c="var(--amber)" />
    <Pot x={36} s={0.9} c="var(--aqua)" />
    <Pot x={1572} c="var(--pink)" />
    {/* street lamp and the name of the street */}
    <g transform="translate(1080 0)" stroke={INK} strokeWidth="2.5">
      <path d="M260 812V486M246 812h28" strokeWidth="9" />
      <path d="M260 810V488" stroke="#3d7a6d" strokeWidth="4" />
      <path d="M260 498c-4-22-20-26-40-22" fill="none" strokeWidth="6" />
      <path d="M208 476h26l-4 22h-18z" fill="var(--win)" />
      <path d="M204 470h34v7h-34z" fill="#3d7a6d" />
      <path d="M184 514h84v28h-84z" fill="#1f6b4f" />
      <text x="226" y="534" className="st-road">
        Jalan IZ
      </text>
    </g>
    {/* the post box */}
    <g stroke={INK} strokeWidth="2.5">
      <path d="M470 812v-62c0-22 40-22 40 0v62z" fill="#e8412f" />
      <path d="M478 756h24v6h-24zM480 772h20v16h-20z" fill="#fff7e6" strokeWidth="2" />
    </g>
    {/* the board by the door */}
    <g stroke={INK} strokeWidth="2.5">
      <path d="M996 808l8-74h50l8 74z" fill="#c9935c" />
      <path d="M1007 742h44l5 56h-54z" fill="#22362f" />
      <text x="1029" y="766" className="st-chalk">
        Come
      </text>
      <text x="1029" y="786" className="st-chalk">
        in
      </text>
    </g>
      </>
    )}
  </g>
);

const Lights = () => (
  <g className="st-lit">
    <path d="M1301 498l-74 320h148z" fill="url(#st-cone)" />
    <circle cx="1301" cy="488" r="46" fill="url(#st-glow)" />
    <ellipse cx="800" cy="668" rx="330" ry="170" fill="url(#st-glow)" opacity=".5" />
    <ellipse cx="800" cy="806" rx="330" ry="44" fill="url(#st-glow)" opacity=".8" />
    {[140, 380, 1220, 1460].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy="700" rx="130" ry="120" fill="url(#st-glow)" opacity=".55" />
        <ellipse cx={x} cy="806" rx="130" ry="30" fill="url(#st-glow)" opacity=".7" />
      </g>
    ))}
    {/* the screen lights up the pavement in front of the cinema */}
    <ellipse cx="140" cy="690" rx="150" ry="150" fill="url(#st-glow)" />
    <ellipse cx="140" cy="810" rx="190" ry="40" fill="url(#st-glow)" />
    {[590, 700, 900, 1010].map((x) => (
      <circle key={x} cx={x} cy="566" r="42" fill="url(#st-glow)" />
    ))}
  </g>
);

/* On a narrow window the street is wider than the screen. This starts it at the middle shop, says which way there is more
   to see, and rocks it once so that it is clear it can be swiped. */
export const usePan = () => {
  const pan = useRef(null);
  const [more, setMore] = useState([false, false]);
  useLayoutEffect(() => {
    const el = pan.current;
    let mid = 0.5; // which part of the street is in the middle of the window
    const room = () => el.scrollWidth - el.clientWidth;
    const look = () => {
      const [l, r] = [el.scrollLeft > 24, el.scrollLeft < room() - 24];
      setMore((was) => (was[0] === l && was[1] === r ? was : [l, r]));
    };
    const place = () => {
      el.scrollLeft = mid * el.scrollWidth - el.clientWidth / 2;
      look();
    };
    const scrolled = () => {
      mid = (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth;
      look();
    };
    const size = new ResizeObserver(place);
    size.observe(el);
    place();
    el.addEventListener('scroll', scrolled, { passive: true });

    let touched = false;
    const touch = () => {
      touched = true;
    };
    el.addEventListener('pointerdown', touch, { passive: true });
    const hint = setTimeout(() => {
      if (touched || calm() || room() < 24 || window.scrollY > 80) return;
      const s = el.firstElementChild;
      s.animate([{ translate: '0' }, { translate: '-34px' }, { translate: '26px' }, { translate: '0' }], { duration: 1500, easing: 'ease-in-out' });
    }, 2600);
    return () => {
      clearTimeout(hint);
      size.disconnect();
      el.removeEventListener('scroll', scrolled);
      el.removeEventListener('pointerdown', touch);
    };
  }, []);
  const go = (way) => pan.current.scrollBy({ left: way * pan.current.clientWidth * 0.8, behavior: calm() ? 'auto' : 'smooth' });
  return [pan, more, go];
};

const VIEW = [0, 0, 1600, 900];
// What he does at the table: hello first, then mostly work.
const DAY = ['wave', 'type', 'kopi', 'type', 'stretch', 'type', 'game', 'lift', 'read'];

// The sound a festival arrives with. The others turn a page.
const CHEER = { cny: 'drums', newyear: 'firework' };

const hands = (min) => [((min / 60) % 12) * 30, (min % 60) * 6];
const clock = (min) => `${Math.floor(min / 60) % 12 || 12}:${String(min % 60).padStart(2, '0')} ${min < 720 ? 'am' : 'pm'}`;

/* The street, which is the home page's header. It carries the name, the shops' links and the clock. */
const Street = ({ name, onAsk }) => {
  const navigate = useNavigate();
  const walking = useRef(false);
  // Walk into a shop: the view closes in on its door, then its page opens.
  const walk = (e, to, x) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || calm()) return;
    e.preventDefault();
    if (walking.current) return;
    walking.current = true;
    const el = e.currentTarget.closest('.scene');
    const r = el.getBoundingClientRect();
    const u = Math.max(r.width / 1600, r.height / 900);
    el.style.transformOrigin = `${r.width / 2 + (x - 800) * u}px ${r.height / 2 + (690 - 450) * u}px`;
    el.classList.add('walk');
    play('door');
    setTimeout(() => navigate(to), 430);
  };
  const { min, turn, next, live, phase } = usePhase();
  const cal = useSeason();
  const { season } = cal;
  const year = new Date(cal.date.getTime() + 3 * 86_400_000).getUTCFullYear();
  const dress = (part) =>
    season && (
      <Suspense fallback={null}>
        <Festive season={season} part={part} year={year} />
      </Suspense>
    );
  // Whatever the visitor has turned by hand, in words. Nothing means the street is as it is in Kuala Lumpur.
  const w = useWeather();
  const turned = [!live && phase, !w.live && w.word, !cal.live && cal.name].filter(Boolean).join(', ');
  const now = () => {
    play('page');
    resetPhase();
    resetSeason();
    resetWeather();
  };
  const [h, m] = hands(min);
  const [pose, , setPose] = usePastime(DAY, 7000);
  const music = useRadio() === 'playing';
  const [pan, [left, right], go] = usePan();
  const roof = useStamps().full;
  const [fresh] = useState(() => remembered('iz-wrapped') !== '1');
  return (
    <div className={`st-w ${phase}`}>
    <div className="st-pan" ref={pan}>
    <Scene view={VIEW} air="out" className={`st in-${season}`}>
      {(box) => (
        <>
          <div className="sky" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <Layer box={box} depth={-4} className="st-sky">
            <defs>
              <pattern id="st-win" width="16" height="20" patternUnits="userSpaceOnUse">
                <path d="M2 3h7v10H2z" fill="var(--win-far)" />
              </pattern>
              <linearGradient id="st-cone" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffe3a1" stopOpacity=".6" />
                <stop offset="1" stopColor="#ffe3a1" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="st-glow">
                <stop offset="0" stopColor="#ffd98a" stopOpacity=".85" />
                <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="st-beam" gradientUnits="userSpaceOnUse" x1="0" y1="372" x2="0" y2="-560">
                <stop offset="0" stopColor="#fff3c4" stopOpacity=".8" />
                <stop offset=".7" stopColor="#fff3c4" stopOpacity=".16" />
                <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
              </linearGradient>
              <BoltDefs />
            </defs>
            <g className="st-stars" fill="#fff7e6">
              {range(60).map((i) => (
                <circle key={i} cx={(i * 397) % 1600} cy={60 + ((i * 173) % 260)} r={i % 5 ? 1.4 : 2.4} />
              ))}
            </g>
            <circle className="st-sun" cx="1130" cy="168" r="54" />
            <g className="st-moon">
              <circle cx="430" cy="150" r="40" fill="#fff3cf" />
              <circle cx="446" cy="140" r="34" className="st-moon-c" />
            </g>
            <g className="st-clouds" fill="#fff">
              <path d="M150 190a24 24 0 0 1 40-18 34 34 0 0 1 62 4 24 24 0 0 1 28 24H140a14 14 0 0 1 10-10z" />
              <path d="M1330 150a20 20 0 0 1 34-14 30 30 0 0 1 56 4 20 20 0 0 1 24 20h-124a12 12 0 0 1 10-10z" />
              <path d="M800 124a14 14 0 0 1 24-10 22 22 0 0 1 40 3 15 15 0 0 1 18 15h-90a9 9 0 0 1 8-8z" />
            </g>
            {w.wet && (
              <g className="st-clouds more" fill="#fff">
                <path d="M330 118a34 34 0 0 1 58-26 50 50 0 0 1 92 6 36 36 0 0 1 42 34H316a20 20 0 0 1 14-14z" />
                <path d="M930 104a38 38 0 0 1 66-28 56 56 0 0 1 102 8 40 40 0 0 1 48 36H914a22 22 0 0 1 16-16z" />
                <path d="M590 88a26 26 0 0 1 44-20 38 38 0 0 1 70 5 28 28 0 0 1 33 26H579a15 15 0 0 1 11-11z" />
              </g>
            )}
            {w.sky === 'storm' && <Bolt />}
          </Layer>
          {dress('sky')}
          <Layer box={box} depth={-9} className="rise r1">
            <Far />
          </Layer>
          <Layer box={box} depth={-14} className="rise r2">
            <Mid />
          </Layer>
          <Layer box={box} depth={-14} className="rise r2">
            <Train />
            <Beams />
          </Layer>
          <Layer box={box} depth={-20} className="rise r3 st-near">
            <Near pose={pose} music={music} calendar={<Calendar date={cal.date} season={season} />} />
          </Layer>
          <Layer box={box} depth={-20} className="rise r3 st-near">
            {[590, 700, 900, 1010].map((x, i) => (
              <Lantern key={x} x={x} i={i} />
            ))}
            <g transform="translate(800 224)" stroke={INK}>
              <circle r="25" fill="#fff" strokeWidth="3.5" />
              <path d="M0-20v4M20 0h-4M0 20v-4M-20 0h4" strokeWidth="2.5" />
              <path d="M0 0v-11" strokeWidth="4" className="st-hand" style={{ rotate: `${h}deg` }} />
              <path d="M0 0v-17" strokeWidth="2.5" className="st-hand" style={{ rotate: `${m}deg` }} />
            </g>
          </Layer>
          <Layer box={box} depth={-20} className="rise r3 st-near">
            {dress('wall')}
          </Layer>
          {roof && (
            <Layer box={box} depth={-20} className="rise r4">
              <Hatch />
            </Layer>
          )}
          <Layer box={box} depth={-20} className="rise r3">
            <Signs />
            <Marquee />
            {dress('light')}
          </Layer>
          <Layer box={box} depth={-28} className="rise r4 st-front">
            <Front />
            <Carpet />
            {w.wet && <Puddles />}
            {dress('floor')}
            <Stand wet={w.wet} />
            <Cat />
            {dress('wear')}
            {w.wet && <Umbrella />}
            <Scooter />
            {w.wet && <Cover />}
          </Layer>
          <Layer box={box} depth={-24} className="rise r4">
            <Lights />
          </Layer>
          <Layer box={box} depth={-28} className="rise r4">
            {w.wet && <Drips />}
            {dress('flames')}
            {dress('over')}
          </Layer>
          <Rain />

                        <Spot as="div" at={[516, 436, 568, 106]} depth={-20} className="st-name">
                <h1>{name}</h1>
              </Spot>
              {[
                ['/wrapped', 'My 2026, wrapped', 140],
                ['/work', 'Work', 380],
                ['/blog', 'Writing', 1220],
                ['/about', 'About', 1460],
              ].map(([to, label, x]) => (
                <Spot key={to} as={Link} to={to} at={[x - 116, 372, 232, 418]} depth={-20} className="st-door" aria-label={label} onClick={(e) => walk(e, to, x)}>
                  <span>{to === '/wrapped' ? 'My year, wrapped' : 'Walk in'}</span>
                </Spot>
              ))}
              <Spot at={[772, 196, 56, 56]} depth={-20} className="st-clock" onClick={() => {
                play(next);
                turn();
              }} aria-label={`Turn the clock to ${next}`} />
              <Spot
                at={[788, 594, 60, 92]}
                depth={-20}
                className="st-cal"
                onClick={() => {
                  play(CHEER[cal.next.id] ?? 'page');
                  cal.turn();
                }}
                aria-label={`Turn the calendar to ${cal.next.name}`}
              >
                <span>{cal.next.name}</span>
              </Spot>
              <Spot
                at={[588, 714, 56, 100]}
                depth={-28}
                className="st-umb"
                onClick={() => {
                  play(w.wet ? 'latch' : 'rain');
                  w.turn();
                }}
                aria-label={w.wet ? 'Stop the rain' : 'Make it rain'}
              >
                <span>{w.wet ? 'Stop the rain' : 'Make it rain'}</span>
              </Spot>
              <Spot as={Link} to="/about" at={[664, 618, 106, 134]} depth={-20} className="st-me" aria-label="That’s me. About Ing Zhen" onPointerEnter={() => setPose('wave')} onFocus={() => setPose('wave')}>
                <span>That’s me</span>
              </Spot>
              {roof && (
                <Spot as={Link} to="/roof" at={[944, 158, 92, 88]} depth={-20} className="st-up" onClick={() => play('door')}>
                  <span>Up to the roof</span>
                </Spot>
              )}
              <CatSpot at={[898, 748, 98, 66]} onAsk={onAsk} />
              <Spot as="a" href="#things" at={[994, 730, 72, 80]} depth={-28} className="st-in" aria-label="Come in: things I love" />
        </>
      )}
    </Scene>
    </div>
      <button type="button" className={`st-go l ${left ? '' : 'off'}`} disabled={!left} onClick={() => go(-1)} aria-label="Walk left, to Work and my 2026">
        <ChevronLeft size={22} aria-hidden="true" />
        {fresh && <b aria-hidden="true">My 2026</b>}
      </button>
      <button type="button" className={`st-go r ${right ? '' : 'off'}`} disabled={!right} onClick={() => go(1)} aria-label="Walk right, to Writing and About">
        <ChevronRight size={22} aria-hidden="true" />
      </button>
              <StreetRadio />
              <StampButton className="st-stamps" up />
              <div className="st-bar">
                <SoundButton ask={w.sky === 'storm' ? 'Hear the storm' : w.wet ? 'Hear the rain' : null} />
                <StillButton />
                {turned ? (
                  <button type="button" onClick={now} aria-label={`${turned} on Jalan IZ. Back to now, in Kuala Lumpur`}>
                    {turned[0].toUpperCase() + turned.slice(1)}{' '}
                    <span className="st-long">on Jalan IZ</span> <RotateCcw width="14" height="14" aria-hidden="true" />
                  </button>
                ) : (
                  <p>
                    {[clock(min), w.known && `${w.temp}°`, w.known && w.now].filter(Boolean).join(', ')} in{' '}
                    <span className="st-long">Kuala Lumpur</span>
                    <span className="st-short">KL</span>
                  </p>
                )}
              </div>
    </div>
  );
};

export default Street;

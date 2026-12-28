import Scene, { Layer } from './Scene.jsx';
import { Facade, NB, Pot } from './Street.jsx';
import { Bot } from './Posters.jsx';
import { range } from './range.js';

const INK = 'var(--night)';
const VIEW = [0, 300, 240, 530];

/* What stands in the doorway, by the `shop.art` of the entry in constants/index.js. PLACES below are whole buildings. */
const DOORS = {
  // a podium and two posters
  mic: (
    <>
      <path d="M36 640h168v150H36z" fill="#5a3d9e" />
      <path d="M48 652h42v58H48zM150 652h42v58h-42z" fill="#fff7e6" />
      <path d="M56 664h26M56 674h18M158 696h26" />
      <circle cx="171" cy="674" r="10" fill="var(--amber)" strokeWidth="2" />
      <path d="M56 684h26v18H56z" fill="var(--aqua)" strokeWidth="2" />
      <path d="M92 726h56l8 64H84z" fill="#c9935c" />
      <path d="M86 716h68v12H86z" fill="#e4b06c" />
      <path d="M120 716v-26" strokeWidth="4" />
      <path d="M112 672c0-14 16-14 16 0v12c0 10-16 10-16 0z" fill="#c8ccd6" />
    </>
  ),
  // a hackathon at night: two screens, a clock and a cup to win
  code: (
    <>
      <path d="M36 640h168v150H36z" fill="#22307a" />
      <circle cx="120" cy="668" r="17" fill="#fff7e6" />
      <path d="M120 668v-10M120 668l8 5" />
      <path d="M46 750h148v12H46z" fill="#e4b06c" />
      <path d="M58 762v28M182 762v28" strokeWidth="6" />
      {[54, 138].map((x) => (
        <g key={x}>
          <path d={`M${x} 712h48v38h-48z`} fill="#17233f" />
          <path d={`M${x + 8} 722l7 6-7 6M${x + 20} 736h16`} fill="none" stroke={x === 54 ? 'var(--sage)' : 'var(--amber)'} strokeWidth="3" />
        </g>
      ))}
      <path d="M110 726h20v10c0 7-5 10-10 10s-10-3-10-10zM120 746v4M112 750h16" fill="var(--amber)" />
    </>
  ),
  // students teaching students
  board: (
    <>
      <path d="M36 640h168v150H36z" fill="var(--room)" />
      <path d="M50 650h140v68H50z" fill="#214a43" />
      <path d="M62 668h30M62 682h48M62 696h22M132 700l16-30 16 30zM132 700h32" fill="none" stroke="#fff7e6" strokeWidth="3" />
      {[76, 120, 164].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 16} 790c0-24 6-32 16-32s16 8 16 32z`} fill={['var(--clay)', 'var(--sage)', 'var(--lilac)'][i]} />
          <circle cx={x} cy="746" r="11" fill="#f2c39b" />
          <path d={`M${x - 11} 744c0-16 22-16 22 0-6-5-16-5-22 0z`} fill={INK} />
        </g>
      ))}
    </>
  ),
  books: (
    <>
      <path d="M36 640h168v150H36z" fill="var(--room)" />
      {range(3).map((r) =>
        range(8).map((i) => (
          <path key={`${r}${i}`} d={`M${44 + i * 19} ${648 + r * 46 + (i % 3) * 3}h15v${32 - (i % 3) * 3}h-15z`} fill={['var(--clay)', 'var(--sage)', '#fff7e6', 'var(--lilac)', 'var(--amber)', 'var(--aqua)'][(i * 5 + r * 2) % 6]} strokeWidth="2" />
        )),
      )}
      <path d="M36 681h168M36 727h168M36 773h168" strokeWidth="5" />
    </>
  ),
  globe: (
    <>
      <path d="M36 640h168v150H36z" fill="#24306f" />
      <circle cx="120" cy="696" r="44" fill="var(--aqua)" />
      <path d="M92 676c10-14 26-18 34-10 6 8-10 12-8 22 2 8-10 12-18 6-8-4-14-10-8-18zM130 704c12-8 28-4 28 6-4 14-16 22-24 20-8-6-12-18-4-26z" fill="#4db884" strokeWidth="2" />
      <path d="M76 696c0 60 88 60 88 0M120 740v24M92 768h56" fill="none" strokeWidth="5" />
      {[60, 180].map((x) => (
        <g key={x}>
          <path d={`M${x - 16} 790c0-22 8-30 16-30s16 8 16 30z`} fill="var(--amber)" />
          <circle cx={x} cy="748" r="11" fill="#f2c39b" />
        </g>
      ))}
    </>
  ),
  plants: (
    <>
      <path d="M36 640h168v150H36z" fill="#d9f2e2" />
      {range(3).map((r) => (
        <g key={r}>
          <path d={`M44 ${682 + r * 44}h152v10H44z`} fill="#fff" />
          {range(5).map((i) => (
            <path key={i} d={`M${60 + i * 30} ${681 + r * 44}c-14-4-14-16-10-22 8 2 12 10 10 22 0-12 6-20 14-20 2 12-4 20-14 20z`} fill="#4db884" strokeWidth="2" />
          ))}
        </g>
      ))}
      <path d="M200 650v130" stroke="#39a7e0" strokeWidth="6" />
    </>
  ),
  robots: (
    <>
      <path d="M36 640h168v150H36z" fill="var(--room)" />
      <path d="M50 648h140v34H50z" fill="#22307a" />
      <path d="M60 660h40M60 670h70" stroke="var(--sage)" strokeWidth="3" />
      <Bot x={84} y={738} c="var(--amber)" s={0.58} i={0} />
      <Bot x={156} y={738} c="var(--aqua)" s={0.58} i={2} />
    </>
  ),
  shut: (
    <>
      <path d="M22 616h196v174H22z" fill="#aeb6c6" />
      <path d={range(13).map((i) => `M22 ${628 + i * 13}h196`).join('')} strokeWidth="2" />
      <path d="M58 660h124v56H58z" fill="#fff7e6" />
      <text x="120" y="698" className="tr-let">
        To let
      </text>
      <Pot x={176} s={0.8} c="var(--amber)" />
    </>
  ),
};

/* Places that are not shophouses. Each fills the same plot. */
const Sign = ({ y, c, children, small }) => (
  <>
    <path d={`M18 ${y}h204v48H18z`} fill={c} strokeWidth="3" />
    <text x="120" y={y + 36} className="st-sign" style={small ? { fontSize: 28 } : undefined}>
      {children}
    </text>
  </>
);
const PLACES = {
  // a hall in concrete, like the one everybody graduates in
  campus: (sign) => (
    <>
      <path d="M2 384h236v28H2z" fill="#fff6e4" />
      <path d="M12 412h216v146H12z" fill="#e6dac2" />
      {range(4).map((r) =>
        range(6).map((c) => (
          <g key={`${r}${c}`}>
            <path d={`M${20 + c * 34} ${420 + r * 34}h30v30h-30z`} fill="#8b7f78" strokeWidth="2" />
            <path d={`M${26 + c * 34} ${426 + r * 34}h24v24h-24z`} fill={(r * 5 + c * 3) % 4 ? 'var(--win)' : '#4a6fc4'} strokeWidth="1.8" />
          </g>
        )),
      )}
      <path d="M2 600h236v18H2z" fill="#fff6e4" />
      <path d="M12 618h216v172H12z" fill="#5b4a55" />
      {DOORS.books}
      {range(2).map((i) => (
        <path key={i} d={`M${14 + i * 192} 618h20v172h-20z`} fill="#fff6e4" />
      ))}
      <Sign y={552} c="#1d5a86">
        {sign}
      </Sign>
      {/* the hat, thrown on the roof */}
      <path d="M182 384v-16c-14-6-14-6-14-6v14c8 8 20 8 28 0v-14" fill="#22307a" />
      <path d="M136 356l46-16 46 16-46 16z" fill="#22307a" />
      <path d="M182 356l-32 8v18" fill="none" stroke="var(--amber)" strokeWidth="3" />
    </>
  ),
  // two floors of classrooms, with a bell
  school: (sign) => (
    <>
      <path d="M6 430L30 384h180l24 46z" fill="#d9674a" />
      <path d="M84 430V380l36-40 36 40v50z" fill="#fff6e4" />
      <path d="M74 386l46-52 46 52" fill="none" strokeWidth="8" />
      <path d="M74 386l46-52 46 52" fill="none" stroke="#d9674a" strokeWidth="3" />
      <circle cx="120" cy="396" r="17" fill="#fff" />
      <path d="M120 396v-11M120 396h8" />
      <path d="M12 430h216v122H12z" fill="#fbe3a8" />
      {range(4).map((i) => (
        <g key={i}>
          <path d={`M${24 + i * 50} 450h42v52h-42z`} fill="var(--win)" />
          <path d={`M${24 + i * 50} 462h42M${24 + i * 50} 474h42M${24 + i * 50} 486h42`} strokeWidth="2" />
        </g>
      ))}
      {/* the corridor rail */}
      <path d="M6 514h228v9H6z" fill="#2f8f66" />
      <path d={range(17).map((i) => `M${16 + i * 13} 523v29`).join('')} strokeWidth="2.4" />
      <path d="M12 600h216v190H12z" fill="#fbe3a8" />
      <path d="M36 640h168v150H36z" fill="#8a6a52" />
      <path d="M46 652h64v52H46z" fill="#214a43" />
      <path d="M56 668h34M56 680h44M56 692h20" stroke="#fff7e6" strokeWidth="3" />
      {range(2).map((r) =>
        range(2).map((c) => (
          <g key={`${r}${c}`} transform={`translate(${50 + c * 74 + r * 8} ${728 + r * 26})`}>
            <path d="M0 8h46v8H0z" fill="#e4b06c" />
            <path d="M6 16v20M40 16v20" strokeWidth="4" />
          </g>
        )),
      )}
      <path d="M136 652h56v52h-56z" fill="var(--aqua)" />
      <path d="M140 698l16-22 12 14 8-8 12 16" fill="none" />
      <Sign y={552} c="#1f6b4f" small={sign.length > 9}>
        {sign}
      </Sign>
    </>
  ),
  // the red of old Melaka
  melaka: (sign) => (
    <>
      <path d="M12 470h216v320H12z" fill="#c8402f" />
      <path d="M12 470h22v-28h22v-26h24v-26h80v26h24v26h22v28z" fill="#c8402f" />
      <path d="M8 470h26v-28h22v-26h24v-26h80v26h24v26h22v28h26" fill="none" strokeWidth="11" />
      <path d="M8 470h26v-28h22v-26h24v-26h80v26h24v26h22v28h26" fill="none" stroke="#fff6e4" strokeWidth="5" />
      <circle cx="120" cy="430" r="20" fill="#fff6e4" />
      <path d="M120 430v-13M120 430l9 5" />
      {[36, 98, 160].map((x) => (
        <g key={x}>
          <path d={`M${x} 540v-42c0-22 44-22 44 0v42z`} fill="#fff6e4" />
          <path d={`M${x + 7} 540v-40c0-15 30-15 30 0v40z`} fill="var(--win)" strokeWidth="2" />
          <path d={`M${x + 22} 490v50M${x + 7} 512h30`} strokeWidth="2" />
        </g>
      ))}
      <path d="M22 616h196v174H22z" fill="#8e2a20" />
      {DOORS.board}
      <Sign y={552} c="#fff6e4" small={sign.length > 9}>
        <tspan fill="#8e2a20">{sign}</tspan>
      </Sign>
    </>
  ),
};

const LOOKS = [
  { wall: '#a9dcd0', trim: '#fff6e4', shut: '#e9806b' },
  { wall: '#9fc9ee', trim: '#f4f8ff', shut: '#f2a03d' },
  { wall: '#c8dc9a', trim: '#fff6e4', shut: '#4a6fc4' },
  { wall: '#f58f73', trim: '#fff1de', shut: '#2f7f86' },
  { wall: '#cbb6f2', trim: '#fbf3ff', shut: '#e06a92' },
  { wall: '#f9c26b', trim: '#fff1d8', shut: '#2f8f86' },
];

export const House = ({ sign, art, i }) => (
  <Scene view={VIEW} className="house" aria-hidden="true">
    {(box) => (
      <Layer box={box}>
        {PLACES[art] ? (
          <g stroke={INK} strokeWidth="2.5">
            {PLACES[art](sign)}
          </g>
        ) : (
          <Facade x={4} w={232} {...NB} roof={i % 2 ? '#c95d43' : '#d9674a'} {...LOOKS[i % LOOKS.length]}>
            <g stroke={INK} strokeWidth="2.5">
              {DOORS[art] ?? DOORS.shut}
              <Sign y={552} c={art === 'shut' ? '#8b93a3' : ['#1d5a86', '#8f2d22', '#1f6b4f', '#5a3d9e'][i % 4]} small={sign.length > 9}>
                {sign}
              </Sign>
            </g>
          </Facade>
        )}
        <path d="M-40 790h320v60H-40z" fill="#e6d8c3" stroke={INK} strokeWidth="3" />
      </Layer>
    )}
  </Scene>
);

/* A terrace of shophouses, one per entry, oldest first. The last one is always free. */
const Terrace = ({ entries }) => (
  <div className="tr-w" role="region" tabIndex={0} aria-label="My jobs and studies, oldest first">
    <ol className="tr">
      {entries.map((e, i) => (
        <li key={e.role + e.when}>
          <House sign={e.shop.sign} art={e.shop.art} i={i} />
          <time>{e.when}</time>
          <h3>{e.org}</h3>
          <p className="tr-r">{e.role}</p>
          <p>{e.brief}</p>
        </li>
      ))}
      <li>
        <House sign="Next" art="shut" i={entries.length} />
        <time>Soon</time>
        <h3>Your team?</h3>
        <p className="tr-r">This shop is still free</p>
        <p>
          <a href="#contact">Say hello</a> if you have a problem that would fit in it.
        </p>
      </li>
    </ol>
  </div>
);

export default Terrace;

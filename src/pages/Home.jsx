import { useEffect } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';

import Loves from '../sections/Loves.jsx';
import Writing from '../sections/Writing.jsx';
import { education, leadershipExperience, profile, technicalExperience } from '../constants/index.js';
import { year2026 } from '../content/year2026.js';
import { PROJECTS, MINI } from '../live/projects.js';

// Links from before the demos, experience and awards had their own pages.
const MOVED = {
  machines: '/work',
  dealer: '/work#dealer',
  receipt: '/work#receipt',
  sheet: '/about#experience',
  wins: '/about#awards',
  refs: '/about#references',
};

const Hand = ({ onJoker }) => (
  <div className="hand">
    <div className="deck" style={{ '--n': PROJECTS.length + 1 }}>
      {PROJECTS.map((p, i) => (
        <Link
          key={p.id}
          to={p.slug ? `/work/${p.slug}` : `/work#m-${p.id}`}
          className={`card c-${p.color}`}
          style={{ '--i': i }}
        >
          <span className="card-no">{p.no}</span>
          <span className={`mini mini-${p.id}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: MINI[p.id] }} />
          <b className="card-f">{p.front}</b>
          <span className="card-u">{p.unit}</span>
          <span className="card-n">{p.name}</span>
        </Link>
      ))}
      <button type="button" className="card c-joker" style={{ '--i': PROJECTS.length }} onClick={onJoker}>
        <span className="card-no">★</span>
        <span className="jk-q" aria-hidden="true">
          ?
        </span>
        <img src="/assets/iz-portrait.webp" width="60" height="60" alt="" />
        <b className="card-f">Joker</b>
        <span className="card-u">ask the AI about me</span>
        <span className="card-n">{profile.name}</span>
      </button>
    </div>
    <p className="hand-h">Every card is a project. The joker answers questions.</p>
  </div>
);

// What each picture shows is a result, drawn from the numbers on the case page.
const FEATURED = [
  {
    to: '/work/maxis-agents',
    color: 'clay',
    title: 'Document agents at Maxis',
    text: 'Five agents and a master agent read the documents on a case, check them and update Salesforce.',
    stack: 'Amazon Bedrock, Step Functions, Lambda',
    visual: (
      <>
        {[
          ['By hand, 30 minutes', 1],
          ['With the agents, 5 minutes', 5 / 30],
        ].map(([label, f]) => (
          <span className="fv-b" key={label}>
            {label}
            <i style={{ '--f': f }} />
          </span>
        ))}
      </>
    ),
  },
  {
    to: '/work/urbanfloodbench',
    color: 'pink',
    title: 'UrbanFloodBench',
    text: 'A graph network that forecasts which manholes flood, and when. 2nd of 264 teams, with a published paper.',
    stack: 'Python, PyTorch, graph neural networks',
    visual: (
      <>
        <span className="fv-s">
          {[0.3275, 0.2689, 0.083, 0.0157].map((v) => (
            <span key={v}>
              {v.toFixed(3)}
              <i style={{ '--f': v / 0.3275 }} />
            </span>
          ))}
        </span>
        <span className="fv-c">Our error score, first try to final. Lower is better.</span>
      </>
    ),
  },
  {
    to: '/work/iz-finance',
    color: 'amber',
    title: 'IZ Finance',
    text: 'A money app for Malaysia. It reads your payment alerts and logs the spending for you.',
    stack: 'Next.js, TypeScript, Supabase, Kotlin',
    phone: true,
    visual: (
      <>
        <img src="/assets/work/iz-home.webp" width="320" height="440" alt="" loading="lazy" />
        <img src="/assets/work/iz-after.webp" width="320" height="440" alt="" loading="lazy" />
      </>
    ),
  },
];

const EXPERIENCE = [
  ...technicalExperience.map((e) => ({ when: e.duration, role: e.role, org: e.company, brief: e.brief })),
  ...leadershipExperience
    .filter((e) => e.brief)
    .map((e) => ({ when: e.duration, role: e.role, org: e.org, brief: e.brief })),
  ...education
    .filter((e) => e.brief)
    .map((e) => ({ when: e.duration, role: e.credential, org: e.school, brief: e.brief })),
];

const Home = () => {
  const { openChat } = useOutletContext();
  const navigate = useNavigate();

  useEffect(() => {
    const id = window.location.hash.slice(1);
    const to = id.startsWith('m-') ? `/work#${id}` : MOVED[id];
    if (to) navigate(to, { replace: true });
  }, [navigate]);

  return (
    <div className="home">
      {/* The text of this header is mirrored in index.html, which paints first. */}
      <header className="hero">
        <div>
          <p className="hero-k">Software Engineer, AI &amp; Automation, at Maxis in Malaysia</p>
          <h1 className="hero-n">Ing Zhen Lee</h1>
          <p className="hero-t">{profile.tagline}</p>
          <p className="hero-b">
            By day I ship AI agents that run in production. The rest of the time I build my own apps and enter
            hackathons.
          </p>
          <ul className="hero-g">
            <li>
              <b>30 → 5 minutes</b> a case, with the agents I built at Maxis
            </li>
            <li>
              <b>AI First Innovation Award</b>, Maxis, Q2 2026
            </li>
            <li>
              <b>2nd of 264 teams</b> on Kaggle, with a published paper
            </li>
          </ul>
          <div className="hero-cta">
            <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé (PDF)
            </a>
            <a className="btn quiet" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
        </div>
        <Hand onJoker={openChat} />
      </header>

      <section className="sec" id="work">
        <div className="sec-h">
          <h2>Selected work</h2>
          <Link to="/work">All {PROJECTS.length} projects, with demos →</Link>
        </div>
        <div className="feats">
          {FEATURED.map((f) => (
            <Link key={f.to} to={f.to} className={`feat c-${f.color}`}>
              <div className={f.phone ? 'feat-v fv-p' : 'feat-v'}>{f.visual}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <p className="feat-s">{f.stack}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec" id="experience">
        <div className="sec-h">
          <h2>Experience</h2>
          <Link to="/about">Full story, awards and references →</Link>
        </div>
        <ol className="rows brief">
          {EXPERIENCE.map((e) => (
            <li key={e.role + e.when}>
              <time>{e.when}</time>
              <h3>
                {e.org}
                <span>{e.role}</span>
              </h3>
              <p>{e.brief}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec" id="life">
        <div className="sec-h">
          <h2>Life</h2>
          <p className="sec-l">My 2026, one card per moment.</p>
        </div>
        <div className="year-w" role="region" tabIndex={0} aria-label="2026, one card per moment">
          <ol className="year">
            {year2026.map((y) =>
              y.title ? (
                <li key={y.title} className="yc">
                  <time>{y.when}</time>
                  {y.image && <img src={y.image} alt="" loading="lazy" />}
                  <b>{y.title}</b>
                  <span>{y.note}</span>
                </li>
              ) : (
                <li key={y.note} className="yc back">
                  <span>{y.note}</span>
                </li>
              ),
            )}
          </ol>
        </div>
        <Loves />
      </section>

      <div className="sec duo">
        <Writing />
        <section id="contact">
          <div className="sec-h">
            <h2>Say hello</h2>
          </div>
          <div className="reach">
            <p>
              I’m open to {profile.openTo.replace(/ roles$/, '')} roles, and to anyone with manual work that should not
              be manual.
            </p>
            <a className="btn" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <p className="reach-l">
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <Link to="/about#contact">Contact form</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

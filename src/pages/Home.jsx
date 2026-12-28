import { useEffect } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';

import Poster from '../scenes/Posters.jsx';
import Street from '../scenes/Street.jsx';
import Terrace from '../scenes/Terrace.jsx';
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
    <p className="hand-h">Or pick a card. Every card is a project, and the joker answers questions.</p>
  </div>
);

const FEATURED = [
  {
    slug: 'maxis-agents',
    title: 'Document agents at Maxis',
    text: 'Five agents and a master agent read the documents on a case, check them and update Salesforce. About 30 minutes became about 5.',
    stack: 'Amazon Bedrock, Step Functions, Lambda',
  },
  {
    slug: 'urbanfloodbench',
    title: 'UrbanFloodBench',
    text: 'A graph network that forecasts which manholes flood, and when. 2nd of 264 teams.',
    stack: 'Python, PyTorch, graph neural networks',
  },
  {
    slug: 'iz-finance',
    title: 'IZ Finance',
    text: 'A money app for Malaysia. It reads your payment alerts and logs the spending for you.',
    stack: 'Next.js, TypeScript, Supabase, Kotlin',
  },
];

// Oldest first: the terrace is walked from left to right.
const TERRACE = [
  ...technicalExperience.map((e) => ({ ...e, when: e.duration, org: e.company })),
  ...leadershipExperience.map((e) => ({ ...e, when: e.duration })),
  ...education.map((e) => ({ ...e, when: e.duration, role: e.credential, org: e.school })),
]
  .filter((e) => e.shop)
  .sort((a, b) => new Date(a.when.split(' — ')[0]) - new Date(b.when.split(' — ')[0]));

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
      {/* The sign and the text below it are mirrored in index.html, which paints first. */}
      <header>
        <Street name="Ing Zhen Lee" onAsk={openChat} />
        <div className="hero">
          <div>
            <p className="hero-k">Software Engineer, AI &amp; Automation, at Maxis</p>
            <p className="hero-t">{profile.tagline}</p>
            <p className="hero-b">
              By day I ship AI agents that run in production. The rest of the time I build my own apps and enter
              hackathons.
            </p>
            <div className="hero-cta">
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
                Résumé (PDF)
              </a>
              <a className="btn quiet" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </div>
          </div>
          <ul className="hero-g">
            <li>
              <b>30 → 5 minutes</b> a case, with the agents I built at Maxis
            </li>
            <li>
              <b>AI First Innovation Award</b> Maxis, Q2 2026
            </li>
            <li>
              <b>2nd of 264 teams</b> on Kaggle, with a published paper
            </li>
          </ul>
        </div>
      </header>

      <section className="sec" id="work">
        <div className="sec-h">
          <h2>Selected work</h2>
          <Link to="/work">All {PROJECTS.length} projects, with demos →</Link>
        </div>
        <div className="feats">
          {FEATURED.map((f) => (
            <Link key={f.slug} to={`/work/${f.slug}`} className="feat">
              <Poster slug={f.slug} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <p className="feat-s">{f.stack}</p>
            </Link>
          ))}
        </div>
        <Hand onJoker={openChat} />
      </section>

      <section className="sec" id="experience">
        <div className="sec-h">
          <h2>Experience</h2>
          <Link to="/about">Full story, awards and references →</Link>
        </div>
        <Terrace entries={TERRACE} />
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
      </section>

      <Loves />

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

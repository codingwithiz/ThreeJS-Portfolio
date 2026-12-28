import { useEffect, useRef } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';

import { profile } from '../constants/index.js';
import { PROJECTS } from '../live/projects.js';
import Poster from '../scenes/Posters.jsx';
import ShopHead from '../scenes/ShopHead.jsx';

/* All the projects, running. React draws the page; live/site.js (loaded after first paint) builds the demos
   and wires the dealer, Play and the command menu to the ids and classes below. */

const QUESTIONS = [
  'What did you automate at Maxis?',
  'Which project runs with no internet?',
  'Show me a result with a ranking.',
];

const TRACE = [
  ['Send', 'your question goes to the chat server'],
  ['Read', 'the model reads it with my project notes'],
  ['Write', 'the answer comes back word by word'],
  ['Deal', 'the page finds the card the answer names'],
];

const RECEIPT = [
  ['Demos on this page', PROJECTS.length],
  ['Repos the logic was ported from', '5'],
  ['Checks against the repos’ own samples', `${__LIVE_CHECKS__} pass`],
  ['Storm steps replayed', '36 of 97'],
  ['Animation libraries used', '0'],
  ['Crux eval', '10/10 golden · faithfulness 1.00'],
];

const WorkIndex = () => {
  const { openChat } = useOutletContext();
  const navigate = useNavigate();
  const nav = useRef(navigate);
  nav.current = navigate;

  useEffect(() => {
    document.title = 'Work — Ing Zhen Lee';
    let dead = false;
    let engine;
    import('../live/site.js').then((m) => {
      if (dead) return;
      engine = m;
      m.boot({ navigate: (to) => nav.current(to), resume: profile.resume });
    });
    return () => {
      dead = true;
      engine?.destroy();
      document.title = 'Ing Zhen Lee — Software Engineer (AI & Automation)';
    };
  }, []);

  return (
    <div className="home">
      <ShopHead shop="work" title="Work">
        {PROJECTS.length} projects, each with a demo that runs on this page. Pick one to read how it was built.
      </ShopHead>

      <section className="sec" aria-label="Projects">
        <ul className="gal">
          {PROJECTS.map((p) => {
            const inside = (
              <>
                <Poster slug={p.slug ?? 'akarswarm'} />
                <span>
                  <h2>{p.name}</h2>
                  <p>{p.usp}</p>
                  {!p.slug && <p className="feat-s">Demo only, no write-up yet</p>}
                </span>
              </>
            );
            return (
              <li key={p.id}>
                {p.slug ? (
                  <Link to={`/work/${p.slug}`} className="feat">
                    {inside}
                  </Link>
                ) : (
                  // A plain link: live/site.js catches it and opens that demo below.
                  <a href={`#m-${p.id}`} className="feat">
                    {inside}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="sec" id="machines" aria-labelledby="demos-h">
        <div className="sec-h">
          <h2 id="demos-h">Demos</h2>
          <p className="sec-l">Each project, running on this page. Watch it, then change the input.</p>
        </div>
        <div className="wbar">
          <button className="btn sm quiet js-play" type="button">
            ▶ Play all demos
          </button>
          <button id="work-btn" type="button" aria-expanded="false" aria-controls="work-pop">
            <b id="work-n">0</b> steps run for you so far
          </button>
          <div className="work-pop" id="work-pop" hidden>
            <p className="label">What ran on this page</p>
            <ul id="work-list" />
          </div>
        </div>
        <div id="mach-host" />
      </section>

      <section className="sec dealer" id="dealer">
        <div className="dl">
          <div className="card c-joker dl-jk" id="dl-jk" aria-hidden="true">
            <span className="card-no">★</span>
            <span className="jk-q">?</span>
            <img src="/assets/iz-portrait.webp" width="60" height="60" alt="" loading="lazy" />
            <b className="card-f">Joker</b>
            <span className="card-u">the dealer</span>
            <span className="card-n">{profile.name}</span>
          </div>
          <div className="dl-main">
            <h2>Ask about my work</h2>
            <p className="dl-note">
              A language model answers from my project notes, then deals the card so you can check it yourself.
            </p>
            <div className="dl-qs">
              {QUESTIONS.map((q, i) => (
                <button key={q} className="btn sm quiet" type="button" data-q={i} aria-pressed="false">
                  {q}
                </button>
              ))}
            </div>
            <form className="dl-f" id="dl-f">
              <input
                className="fld"
                id="dl-in"
                type="text"
                maxLength={300}
                placeholder="Or ask your own question"
                aria-label="Ask your own question"
                autoComplete="off"
              />
              <button className="btn sm" type="submit">
                Ask
              </button>
            </form>
            <div className="dl-box">
              <p className="dl-tn">What happens when you ask</p>
              <ol className="dl-trace">
                {TRACE.map(([step, what]) => (
                  <li key={step}>
                    <i />
                    <b>{step}</b>
                    <span>{what}</span>
                  </li>
                ))}
              </ol>
              <p className="dl-a" aria-live="polite">
                Pick a question and the dealer deals the card that answers it.
              </p>
              <div className="dl-card" />
            </div>
            <button className="lnk" type="button" onClick={openChat}>
              Or have a longer conversation
            </button>
          </div>
        </div>
      </section>

      <section className="sec" id="receipt">
        <div className="rc-w">
          <div className="rc">
            <h2 className="rc-h">Build receipt</h2>
            <ul className="rc-l">
              {RECEIPT.map(([what, n]) => (
                <li key={what}>
                  <span>{what}</span>
                  <b>{n}</b>
                </li>
              ))}
              <li className="live">
                <span>Steps run for you so far</span>
                <b id="rc-work">0</b>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkIndex;

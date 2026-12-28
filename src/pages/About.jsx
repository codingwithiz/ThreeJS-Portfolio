import { useEffect } from 'react';

import ShopHead from '../scenes/ShopHead.jsx';
import { House } from '../scenes/Terrace.jsx';
import Contact from '../sections/Contact.jsx';
import {
  clientReviews,
  education,
  honors,
  leadershipExperience,
  profile,
  technicalExperience,
} from '../constants/index.js';

const withPhoto = honors.filter((h) => h.image);
const others = honors.filter((h) => !h.image);
// the three references closest to the work: a manager, a lecturer, a leadership role
const refs = clientReviews.filter((r) => r.id !== 2);

/* A job, told beside its shop from the terrace on the home page. */
const Job = ({ e, i }) => (
  <li>
    <House sign={e.shop.sign} art={e.shop.art} i={i} />
    <div>
      <p className="job-w">
        {e.company}, <time>{e.duration}</time>
      </p>
      <h3>{e.role}</h3>
      <p className="job-s">{e.story}</p>
      <dl>
        {e.points.map(([what, how]) => (
          <div key={what}>
            <dt>{what}</dt>
            <dd>{how}</dd>
          </div>
        ))}
      </dl>
    </div>
  </li>
);

const Points = ({ list }) =>
  list.length > 1 ? (
    <ul className="dots">
      {list.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  ) : (
    <p>{list[0]}</p>
  );

/* Everything else happened somewhere too: a row of buildings, each with its story under it. */
const Places = ({ items, from }) => (
  <ul className="places">
    {items.map((e, i) => (
      <li key={e.shop.sign}>
        <House sign={e.shop.sign} art={e.shop.art} i={i + from} />
        <div>
          <time>{e.duration}</time>
          <h3>{e.org ?? e.school}</h3>
          <p className="tr-r">{e.role ?? e.credential}</p>
          {e.points ? <Points list={e.points} /> : e.detail && <p>{e.detail}</p>}
        </div>
      </li>
    ))}
  </ul>
);

const AIESEC = leadershipExperience.filter((e) => e.org.startsWith('AIESEC'));
const ALSO = leadershipExperience.filter((e) => !e.org.startsWith('AIESEC'));

const About = () => {
  useEffect(() => {
    document.title = 'About — Ing Zhen Lee';
    return () => {
      document.title = 'Ing Zhen Lee — Software Engineer (AI & Automation)';
    };
  }, []);

  return (
    <div className="home">
      <ShopHead shop="about" title="About">
        I’m Ing Zhen, a software engineer in Kuala Lumpur.
      </ShopHead>

      <section className="sec who" aria-label="Bio">
        <img src="/assets/iz-portrait.webp" width="168" height="168" alt="Portrait of Ing Zhen" />
        <p>{profile.summary}</p>
      </section>

      <section className="sec" id="experience">
        <div className="sec-h">
          <h2>Experience</h2>
        </div>
        <ol className="jobs">
          {technicalExperience.map((e, i) => (
            <Job key={e.duration} e={e} i={3 - i} />
          ))}
        </ol>
      </section>

      <section className="sec" id="leadership">
        <div className="sec-h">
          <h2>Leadership</h2>
        </div>
        <ul className="jobs">
          <li>
            <House sign={AIESEC[0].shop.sign} art={AIESEC[0].shop.art} i={1} />
            <div className="job-r">
              {AIESEC.map((e) => (
                <div key={e.role}>
                  <p className="job-w">
                    {e.org}, <time>{e.duration}</time>
                  </p>
                  <h3>{e.role}</h3>
                  <Points list={e.points} />
                </div>
              ))}
            </div>
          </li>
        </ul>
        <Places items={ALSO} from={4} />
      </section>

      <section className="sec" id="education">
        <div className="sec-h">
          <h2>Education</h2>
        </div>
        <Places items={education} from={0} />
      </section>

      <section className="sec" id="awards">
        <div className="sec-h">
          <h2>Awards</h2>
        </div>
        <ul className="win-grid">
          {withPhoto.map((h) => (
            <li className="win" key={h.title}>
              <img src={h.image} alt="" loading="lazy" />
              <b>{h.title}</b>
              <span>{[h.date, h.field, !h.field?.startsWith(h.prize) && h.prize].filter(Boolean).join(' · ')}</span>
            </li>
          ))}
        </ul>
        <ul className="hon">
          {others.map((h) => (
            <li key={h.title}>
              {h.title}
              <span>
                {h.issuer}, {h.date}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec" id="references">
        <div className="sec-h">
          <h2>References</h2>
        </div>
        <div className="ref-row">
          {refs.map((r) => (
            <figure className="ref" key={r.id}>
              <figcaption>
                <img src={encodeURI('/' + r.img)} width="48" height="48" alt="" loading="lazy" />
                <span>
                  <b>{r.name}</b>
                  {r.position}
                </span>
              </figcaption>
              <blockquote>{r.review}</blockquote>
            </figure>
          ))}
        </div>
      </section>

      <Contact />
    </div>
  );
};

export default About;

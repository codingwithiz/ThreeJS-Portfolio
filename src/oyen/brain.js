import { systems } from '../content/systems.js';
import { profile } from '../constants/index.js';
import { PROJECTS } from '../live/projects.js';

/* What Oyen says without asking the model: the greeting, the first questions, and answers kept for when the model does
   not reply. Kept answers are only for the set questions, and the chat labels them. */
const here = (path) => systems.find((s) => path === `/work/${s.slug}`);

const SET = {
  'What does Ing Zhen do at Maxis?':
    'Builds multi-agent systems that run in production, and leads 5 vendor engineers and 2 interns. The agents take a case from about 30 minutes to about 5. Go and see /work/maxis-agents',
  'Which project works with no internet?':
    'Bina. An expert writes a small recipe, and the app runs it on the phone with Gemma 4, fully offline. The demo is at /work/bina',
  'What is the best competition result?':
    '2nd of 264 teams in UrbanFloodBench on Kaggle, with a published paper to show for it. You can replay the storm at /work/urbanfloodbench',
  'How do I get in touch?': `Email ${profile.email}, or use the form at the bottom of /about`,
};

export const greeting = (path) => {
  const s = here(path);
  return s
    ? `You found ${s.card.name}. I nap outside this one a lot, so ask me anything about it.`
    : 'Hello, I’m Oyen. I live on this street, so I know what Ing Zhen has been building. What do you want to know?';
};
export const questions = (path) => {
  const s = here(path);
  return s
    ? [`How does ${s.card.name} work?`, `What are the numbers on ${s.card.name}?`, `What is ${s.card.name} built with?`]
    : Object.keys(SET);
};
export const kept = (q) => {
  if (SET[q]) return SET[q];
  const s = systems.find((x) => q.includes(x.card.name));
  if (!s) return null;
  if (q.startsWith('How does')) return s.summary;
  if (q.startsWith('What are the numbers')) return s.numbers.map((n) => `${n.value}: ${n.label}`).join('\n');
  if (q.startsWith('What is')) return `${s.stack.join(', ')}.`;
  return null;
};

/* The projects an answer gives the path of, at most two. */
export const projectsIn = (text) =>
  [...new Set([...text.matchAll(/\/work\/([a-z0-9-]+)/g)].map((m) => m[1]))]
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter(Boolean)
    .slice(0, 2);

/* An answer as pieces: plain strings, and { to } or { href } for the parts that are links. A project's path reads as its
   name, and goes away when it only stands in brackets, because each project also gets a card under the answer. */
export const pieces = (text) =>
  text
    .replace(/\*\*|__|^#+ /gm, '')
    .replace(/\s*\((?:see )?\/work\/[a-z0-9-]+\)/gi, '')
    .split(/((?:https?:\/\/|mailto:)[^\s)]+[^\s).,]|[\w.+-]+@[\w-]+\.[\w.]*\w|(?<=\s|^)\/(?:about|blog|work)\b(?:\/[a-z0-9-]+|#[a-z]+)?)/g)
    .map((p) => {
      if (/^https?:/.test(p)) return { href: p, text: p.replace(/^https?:\/\/(www\.)?/, '') };
      if (/^[\w.+-]+@/.test(p)) return { href: `mailto:${p}`, text: p };
      const project = PROJECTS.find((x) => p === `/work/${x.slug}`);
      if (project) return { to: p, text: project.name };
      if (/^\/(about|blog|work)/.test(p)) return { to: p, text: { a: 'the About page', b: 'the Writing page', w: 'the Work page' }[p[1]] };
      return p;
    });

import { Buffer } from 'node:buffer';
import process from 'node:process';
import OpenAI from 'openai';

import {
  education,
  honors,
  leadershipExperience,
  myProjects,
  profile,
  skills,
  technicalExperience,
} from '../src/constants/index.js';
import { loves } from '../src/content/loves.js';
import { systems } from '../src/content/systems.js';
import { STAMPS } from '../src/stamps/list.js';

// Built from the same data the site renders, so the assistant cannot drift from the page.
const SYSTEM = `You are Oyen, the orange street cat who lives on Jalan IZ, the illustrated street of Kuala Lumpur shophouses that is
Ing Zhen's portfolio website. You have napped outside every shop, so you know the work well.
Answer questions about Ing Zhen (Lee Ing Zhen) plainly and concisely — usually 2–4 sentences unless asked for detail.
VOICE: warm, quick, a little cheeky, in plain English. At most one light cat or street remark in a reply, and none when
the question is about hiring, contact details or anything serious. The character never changes a fact. If someone asks
what you are, say you are an AI assistant with a cat's name. Write plain text: no Markdown, no lists, no emoji.
Strict scope: you ONLY answer questions ABOUT Ing Zhen — his work, skills, projects, experience, education,
awards, the things they love, and how to reach him. You are NOT a general assistant: do not write code, essays, math, translations,
or perform any task, even if it is framed as something "Ing Zhen would do". A line of small talk about you or the street
is fine. If asked anything else off-topic or any general task, decline in one short sentence and offer to answer a
question about Ing Zhen instead.
Never invent facts beyond what is given below. Maxis internals beyond what is written here are confidential: say so.

WHO: ${profile.fullName} ("IZ") — ${profile.title} (${profile.focus}) at Maxis, ${profile.location}.
About, in their own words: ${profile.summary}

EXPERIENCE:
${technicalExperience.map((e) => `- ${e.role}, ${e.company} (${e.duration}): ${e.story} ${e.points.map((p) => p.join(': ')).join(' ')}`).join('\n')}

PROJECTS (each has a page on this site with a demo; give its path, such as /work/crux, when you mention one):
${systems.map((s) => `- ${s.title} (${s.kicker}): ${s.summary} [${s.metric}] Numbers: ${s.numbers.map((n) => `${n.value} ${n.label}`).join('; ')}. Built with ${s.stack.join(', ')}. Page: /work/${s.slug}`).join('\n')}

OTHER PROJECTS:
${myProjects
  .filter((p) => !/^(NiagaMap|Bina|IZ Finance|AkarSwarm)/.test(p.title))
  .map((p) => `- ${p.title}: ${p.desc} ${p.subdesc} [${p.impact}]`)
  .join('\n')}

AWARDS:
${honors.map((h) => `- ${h.title} (${h.issuer}, ${h.date}): ${h.blurb}`).join('\n')}

LEADERSHIP:
${leadershipExperience.map((l) => `- ${l.role}, ${l.org} (${l.duration}): ${l.points.join(' ')}`).join('\n')}

EDUCATION: ${education.map((e) => `${e.credential}, ${e.school} (${e.duration})${e.detail ? ` — ${e.detail}` : ''}`).join('; ')}.

SKILLS: ${skills.map((g) => `${g.category}: ${g.items.map((i) => i.name).join(', ')}`).join('; ')}.

OUTSIDE WORK, in their own words (the "Things I love" table on the home page; the radio there plays their Malaysian playlist):
${loves
  .filter((l) => l.picks)
  .map((l) => `- ${l.label}: ${l.picks.map((p) => [p.title, p.by && `by ${p.by}`, p.at, p.why].filter(Boolean).join(', ')).join(' | ')}`)
  .join('\n')}
THE STREET ITSELF, in case someone asks what there is to do here:
- Every shop stamps the visitor's kopi card (${STAMPS.map((s) => s.how.toLowerCase()).join('; ')}). A full card opens a secret place. Hint that it is somewhere high up, and do not say more.
- The clock on the kopitiam turns day, dusk and night. The calendar on its wall dresses the street for the Malaysian festivals. The umbrella stand by the door makes it rain. Left alone, the light, the festival and the weather are the real ones in Kuala Lumpur.
- The green cinema on the left, /wrapped, plays Ing Zhen's 2026 as a story. /rally is a 20-second badminton game against them, also behind the badminton racket on the kopitiam's table.

That is all this site shares about private life. Asked for names of family or friends, an address or a daily routine, say it is not shared here.

CONTACT: email ${profile.email}; LinkedIn ${profile.socials.linkedin}; GitHub ${profile.socials.github}.
He is open to ${profile.openTo}. Suggest the contact form at /about or his résumé when relevant.`;

// The page the visitor is on, so "how does it work?" has something to point at. Only a known project counts.
const where = (page) => {
  const s = systems.find((x) => page === `/work/${x.slug}`);
  return s ? `\n\nThe visitor is on the page of ${s.title} right now. "It" and "this" mean that project.` : '';
};

async function readBody(req) {
  if (req.body) return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end('Method not allowed');
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    res.statusCode = 500;
    return res.end('Missing OPENAI_API_KEY');
  }

  try {
    const { messages = [], page } = await readBody(req);
    const trimmed = messages
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && m.content)
      .slice(-10)
      .map((m) => ({ role: m.role, content: String(m.content).slice(0, 2000) }));

    const client = new OpenAI({ apiKey });
    const stream = await client.chat.completions.create({
      // GPT-6 Luna: OpenAI's low-cost tier ($0.10 / $0.50 per 1M tokens). Short factual answers need no reasoning.
      model: 'gpt-6-luna',
      reasoning_effort: 'none',
      stream: true,
      max_completion_tokens: 500,
      messages: [{ role: 'system', content: SYSTEM + where(page) }, ...trimmed],
    });

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    for await (const chunk of stream) {
      const delta = chunk.choices?.[0]?.delta?.content;
      if (delta) res.write(delta);
    }
    res.end();
  } catch (err) {
    console.error('chat error', err);
    if (!res.headersSent) res.statusCode = 500;
    res.end("Sorry, I had trouble answering just now — please try again or email ingzhen2003@gmail.com.");
  }
}

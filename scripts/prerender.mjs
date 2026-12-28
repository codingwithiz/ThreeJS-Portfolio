/**
 * Post-build step (runs via `postbuild`). For each blog post it:
 *   1. generates a designed 1200×630 OG card  → dist/og/<slug>.png
 *   (case studies in src/content/systems.js get the same treatment under /work/<slug>)
 *   2. writes a per-post HTML file with correct <title> + canonical + Open Graph
 *      + Twitter + JSON-LD BlogPosting        → dist/blog/<slug>/index.html
 * It also designs the default site card + a /blog index card.
 *
 * Posts are read from Sanity at build time (so a publish + rebuild refreshes the
 * cards/meta), falling back to src/content/posts.js if Sanity is unreachable.
 * The per-post HTML is a clone of the built dist/index.html with a patched <head>,
 * so it boots the exact same SPA — crawlers read the meta, users get the app.
 */
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import process from 'node:process';

import { renderOgCard, renderYearCard } from './lib/og.mjs';
import { postStatic, indexStatic, shopStatic } from './lib/post-static.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = (process.env.SITE_URL || 'https://ingzhenlee-portfolio.vercel.app').replace(/\/$/, '');
const PROJECT = '2tg2gccb';
const DATASET = 'production';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function fetchPosts() {
  try {
    const q = `*[_type=="post"]|order(date desc){title,"slug":slug.current,date,excerpt,tags,"content":body,"cover":coverImage.asset->url}`;
    const url = `https://${PROJECT}.apicdn.sanity.io/v2024-01-01/data/query/${DATASET}?query=${encodeURIComponent(q)}`;
    const res = await fetch(url);
    const json = await res.json();
    if (Array.isArray(json.result) && json.result.length) return json.result;
    throw new Error('empty result');
  } catch (e) {
    console.warn('  · Sanity fetch failed, using local posts.js:', e.message);
    const { posts } = await import('../src/content/posts.js');
    return posts.map((p) => ({ title: p.title, slug: p.slug, date: p.date, excerpt: p.excerpt, tags: p.tags, content: p.content, cover: p.cover }));
  }
}

function upsertMeta(html, attr, key, content) {
  // Matches both single-line and multi-line <meta …> tags (attributes may sit on
  // separate lines in the source index.html).
  const re = new RegExp(`<meta\\b[^>]*?${attr}="${key}"[^>]*>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${esc(content)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

// The bar as index.html already has it, so there is one static copy to keep in step with sections/Navbar.jsx.
const STATIC_NAV = readFileSync(join(ROOT, 'index.html'), 'utf8').match(/<nav class="pnav"[\s\S]*?<\/nav>/)[0];

// Swap the home page's static hero for this page's own heading, so the first paint
// (and what a crawler reads) matches the URL.
function patchStatic(html, { label, heading, text, card, post, posts, bare }) {
  // The Wrapped fills the screen, so its first paint has no bar either.
  if (bare)
    return html.replace(
      /<!--static-->[\s\S]*?<!--\/static-->/,
      () =>
        `<!--static--><main><div style="position:fixed;inset:0;display:grid;place-content:center;gap:12px;padding:24px;text-align:center;background:var(--amber);color:var(--night)"><h1 style="font:700 56px/1 var(--display);letter-spacing:-.03em">${esc(heading)}</h1><p style="font-size:20px">${esc(text)}</p></div></main><!--/static-->`,
    );
  // A post opens as the whole article, the blog as its full list (scripts/lib/post-static.mjs mirrors the pages).
  const page = post ? postStatic(post) : posts ? indexStatic(posts) : card ? '' : shopStatic(heading, text);
  if (page) return html.replace(/<!--static-->[\s\S]*?<!--\/static-->/, () => `<!--static--><div class="proto">${STATIC_NAV}<main>${page}</main></div><!--/static-->`);
  // A case page opens as its card. This mirrors the header in src/pages/Work.jsx so nothing moves when React mounts.
  const block = `<!--static-->
      <div class="proto">
        ${STATIC_NAV}
      <main>
        <article class="section-shell" style="--c:${esc(card.color)}">
          <header class="case-card">
            <a href="/work" class="label inline-flex min-h-11 items-center gap-1.5">← All work</a>
            <div class="case-g">
              <div class="min-w-0">
                <p class="label">${esc(label)}</p>
                <h1 class="mt-3 font-display text-4xl font-bold tracking-tight">${esc(heading)}</h1>
                <p class="mt-5 max-w-2xl text-lg font-medium">${esc(text)}</p>
              </div>
              <div>
                <div class="poster"></div>
                <p class="case-n"><b>${esc(card.big)}</b> ${esc(card.cap)}</p>
              </div>
            </div>
          </header>
        </article>
      </main>
      </div>
    <!--/static-->`;
  return html.replace(/<!--static-->[\s\S]*?<!--\/static-->/, () => block);
}

function patchHead(html, { title, description, url, image, type = 'website', extraLd, page }) {
  let out = page ? patchStatic(html, page) : html;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);
  out = out.replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${esc(url)}" />`);
  if (description) out = upsertMeta(out, 'name', 'description', description);
  out = upsertMeta(out, 'property', 'og:type', type);
  out = upsertMeta(out, 'property', 'og:url', url);
  out = upsertMeta(out, 'property', 'og:title', title);
  if (description) out = upsertMeta(out, 'property', 'og:description', description);
  out = upsertMeta(out, 'property', 'og:image', image);
  out = upsertMeta(out, 'name', 'twitter:title', title);
  if (description) out = upsertMeta(out, 'name', 'twitter:description', description);
  out = upsertMeta(out, 'name', 'twitter:image', image);
  if (extraLd) {
    out = out.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(extraLd)}</script>\n  </head>`);
  }
  return out;
}

async function run() {
  const template = readFileSync(join(DIST, 'index.html'), 'utf8');
  const ogDir = join(DIST, 'og');
  mkdirSync(ogDir, { recursive: true });

  // 1. The home page is shared with a picture of the street, public/og/street.jpg.
  let home = upsertMeta(template, 'property', 'og:image', `${SITE}/og/street.jpg`);
  home = upsertMeta(home, 'name', 'twitter:image', `${SITE}/og/street.jpg`);
  writeFileSync(join(DIST, 'index.html'), home);

  const posts = await fetchPosts();

  // 2. /blog index card + meta.
  writeFileSync(
    join(ogDir, 'blog.png'),
    await renderOgCard({ eyebrow: 'Writing', title: 'Field notes.', footer: 'Ing Zhen Lee — Software Engineer (AI & Automation)' }),
  );
  mkdirSync(join(DIST, 'blog'), { recursive: true });
  writeFileSync(
    join(DIST, 'blog', 'index.html'),
    patchHead(template, {
      title: 'Writing — Ing Zhen Lee',
      description: 'Notes on AI, automation, competitions, and building things that actually ship.',
      url: `${SITE}/blog`,
      image: `${SITE}/og/blog.png`,
      page: { posts },
    }),
  );
  console.log('  ✓ /blog');

  // 3. Per-post cards + HTML.
  for (const post of posts) {
    const image = `${SITE}/og/${post.slug}.png`;
    const url = `${SITE}/blog/${post.slug}`;
    writeFileSync(
      join(ogDir, `${post.slug}.png`),
      await renderOgCard({
        eyebrow: `Field notes · ${(post.tags && post.tags[0]) || 'Writing'}`,
        title: post.title,
        footer: 'Ing Zhen Lee — Software Engineer (AI & Automation)',
      }),
    );

    const html = patchHead(template, {
      title: `${post.title} — Ing Zhen Lee`,
      description: post.excerpt || '',
      url,
      image,
      type: 'article',
      page: { post },
      extraLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt || '',
        datePublished: new Date(post.date).toISOString(),
        image,
        url,
        mainEntityOfPage: url,
        author: { '@type': 'Person', name: 'Lee Ing Zhen', url: SITE },
        publisher: { '@type': 'Person', name: 'Lee Ing Zhen' },
        keywords: (post.tags || []).join(', '),
      },
    }).replace('</head>', `    <meta property="article:published_time" content="${new Date(post.date).toISOString()}" />\n  </head>`);

    const dir = join(DIST, 'blog', post.slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
    console.log('  ✓ /blog/' + post.slug);
  }

  // 4. /work and /about. The headings mirror pages/WorkIndex.jsx and pages/About.jsx.
  const { systems } = await import('../src/content/systems.js');
  const { PROJECTS } = await import('../src/live/projects.js');
  const pages = [
    {
      path: 'work',
      title: 'Work — Ing Zhen Lee',
      description: `${PROJECTS.length} projects by Ing Zhen Lee, each with a demo that runs in the browser: production AI agents, a flood forecast that placed 2nd of 264, and apps.`,
      page: { heading: 'Work', text: `${PROJECTS.length} projects. Open one to try its demo and read how it was built.` },
    },
    {
      path: 'about',
      title: 'About — Ing Zhen Lee',
      description: 'Experience, leadership, education, awards and references of Ing Zhen Lee, Software Engineer (AI & Automation) at Maxis.',
      page: { heading: 'About', text: 'I’m Ing Zhen, a software engineer in Kuala Lumpur.' },
    },
  ];
  for (const p of pages) {
    mkdirSync(join(DIST, p.path), { recursive: true });
    writeFileSync(join(DIST, p.path, 'index.html'), patchHead(template, { ...p, url: `${SITE}/${p.path}`, image: `${SITE}/og/street.jpg` }));
    console.log('  ✓ /' + p.path);
  }

  // 5. The year, with its own share pictures, and the rally.
  const { YEAR, slides, total } = await import('../src/content/wrapped.js');
  const address = `${SITE.replace(/^https?:\/\//, '')}/wrapped`;
  const year = `wrapped-${YEAR}`;
  writeFileSync(join(ogDir, `${year}.png`), await renderYearCard({ year: YEAR, rows: total, address }));
  writeFileSync(join(ogDir, `${year}-story.png`), await renderYearCard({ year: YEAR, rows: total, address, story: true }));
  for (const p of [
    {
      path: 'wrapped',
      title: `My ${YEAR}, wrapped — Ing Zhen Lee`,
      description: `${slides[0].line} The year of Ing Zhen Lee, in ${slides.length + 1} cards.`,
      image: `${SITE}/og/${year}.png`,
      page: { bare: true, heading: slides[0].big, text: slides[0].line },
    },
    {
      path: 'rally',
      title: 'Badminton with Ing Zhen Lee',
      description: 'A 20-second badminton rally against Ing Zhen, in the lane behind the shophouses.',
      image: `${SITE}/og/street.jpg`,
      page: { bare: true, heading: 'Badminton with Ing Zhen', text: '20 seconds. Hit the shuttle when the ring closes.' },
    },
  ]) {
    mkdirSync(join(DIST, p.path), { recursive: true });
    writeFileSync(join(DIST, p.path, 'index.html'), patchHead(template, { ...p, url: `${SITE}/${p.path}` }));
    console.log('  ✓ /' + p.path);
  }

  // 6. Case studies: /work/<slug>.
  for (const s of systems) {
    const image = `${SITE}/og/work-${s.slug}.png`;
    writeFileSync(
      join(ogDir, `work-${s.slug}.png`),
      await renderOgCard({ eyebrow: `Case study · ${s.metric}`, title: s.title, footer: 'Ing Zhen Lee — Software Engineer (AI & Automation)', color: s.card.color }),
    );
    const dir = join(DIST, 'work', s.slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, 'index.html'),
      patchHead(template, {
        title: `${s.title} — Ing Zhen Lee`,
        description: s.summary,
        url: `${SITE}/work/${s.slug}`,
        image,
        type: 'article',
        page: { label: s.kicker, heading: s.title, text: s.summary, card: s.card },
      }),
    );
    console.log('  ✓ /work/' + s.slug);
  }

  console.log(`\n✅ Prerendered ${posts.length} post + ${pages.length + systems.length + 2} other page(s) → dist/`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

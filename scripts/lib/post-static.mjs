// The top of a post page as static HTML, for the prerender. It mirrors src/pages/Post.jsx (same classes,
// same markdown plugins), so the first paint is the whole article and nothing moves when React takes over.
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { ArrowLeft } from 'lucide-react';

import { readingTime } from '../../src/content/posts.js';

const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

// The heading beside its shop, mirroring src/scenes/ShopHead.jsx. The shop itself is only its sky until React draws it.
const shopHead = (title, text, children) =>
  h(
    'header',
    { className: 'shop-h' },
    h('div', null, h('h1', null, title), text && h('p', null, text), children),
    h('div', { className: 'scene day st st-shop' }, h('div', { className: 'sky' }, h('i'), h('i'), h('i'))),
  );
export const shopStatic = (title, text) => renderToStaticMarkup(h('div', { className: 'home' }, shopHead(title, text)));

// The blog index, mirroring src/pages/BlogIndex.jsx.
export const indexStatic = (posts) =>
  renderToStaticMarkup(
    h(
      'div',
      { className: 'home' },
      shopHead('Writing', 'Occasional notes on AI, automation, competitions and building things that ship.'),
      h(
        'section',
        { className: 'sec' },
        h(
          'ul',
          { className: 'border-t border-edge' },
          posts.map((p) =>
            h(
              'li',
              { key: p.slug },
              h(
                'a',
                { href: `/blog/${p.slug}`, className: 'group grid no-underline gap-x-8 gap-y-2 border-b border-edge py-6 md:grid-cols-[150px_minmax(0,1fr)]' },
                h('span', { className: 'label pt-1.5' }, fmtDate(p.date), h('span', { className: 'md:block' }, ' · ', readingTime(p.content), ' min')),
                h(
                  'span',
                  null,
                  h('span', { className: 'block font-display text-xl font-bold text-ink group-hover:text-accent' }, p.title),
                  h('span', { className: 'mt-2 block max-w-2xl text-ink-muted' }, p.excerpt),
                  h('span', { className: 'label mt-3 block' }, (p.tags || []).join(' · ')),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );

export const postStatic = (post) =>
  renderToStaticMarkup(
    h(
      'article',
      { className: 'section-shell min-h-screen' },
      h('a', { href: '/blog', className: 'label inline-flex min-h-11 items-center gap-1.5 hover:text-accent' }, h(ArrowLeft, { className: 'h-4 w-4' }), ' All writing'),
      h('div', { className: 'label mt-6 flex items-center gap-2' }, h('span', null, fmtDate(post.date)), h('span', null, '·'), h('span', null, readingTime(post.content), ' min read')),
      h('h1', { className: 'mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-ink' }, post.title),
      h('p', { className: 'label mt-5' }, (post.tags || []).join(' · ')),
      post.cover && h('img', { src: post.cover, alt: '', className: 'mt-8 aspect-video w-full max-w-3xl rounded-xl border border-edge object-cover' }),
      h('div', { className: 'prose-terra mt-10 max-w-3xl' }, h(ReactMarkdown, { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeHighlight] }, post.content)),
    ),
  );

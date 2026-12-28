/**
 * Renders a 1200×630 social share card (PNG) with Satori + resvg.
 * Satori lays out a flexbox tree → SVG (text baked to vector paths using the
 * provided fonts), then resvg rasterises that SVG → PNG. No system fonts needed.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const font = (p) => readFileSync(join(ROOT, 'node_modules', p));

const FONTS = [
  { name: 'Inter', data: font('@fontsource/inter/files/inter-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'Inter', data: font('@fontsource/inter/files/inter-latin-600-normal.woff'), weight: 600, style: 'normal' },
  { name: 'Bricolage', data: font('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff'), weight: 700, style: 'normal' },
];

const TABLE = { bg: '#2338C4', ink: '#FFF7E6', muted: '#CDD3FF', amber: '#FFD23F', edge: '#5565E0' };
const NIGHT = '#14110F';

// Minimal hyperscript so we can build Satori's element tree without JSX.
function h(type, props = {}, ...children) {
  return { type, props: { ...props, children: children.length <= 1 ? children[0] : children } };
}

// `color` is a project's card colour: the share image becomes that card, with night text.
function card({ eyebrow, title, footer, color }) {
  const C = color ? { bg: color, ink: NIGHT, muted: NIGHT, amber: NIGHT, edge: NIGHT } : TABLE;
  return h(
    'div',
    {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '76px',
        backgroundColor: C.bg,
        color: C.ink,
        fontFamily: 'Inter',
        position: 'relative',
        overflow: 'hidden',
      },
    },
    // Inner edge frame
    h('div', { style: { position: 'absolute', top: '24px', right: '24px', bottom: '24px', left: '24px', border: `1px solid ${C.edge}`, display: 'flex' } }),
    // Eyebrow
    h(
      'div',
      { style: { display: 'flex', alignItems: 'center' } },
      h('div', { style: { width: '16px', height: '16px', borderRadius: '9999px', backgroundColor: C.amber, marginRight: '18px', display: 'flex' } }),
      h('div', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', color: C.amber } }, eyebrow),
    ),
    // Title
    h('div', { style: { display: 'flex', maxWidth: '1010px', fontFamily: 'Bricolage', fontWeight: 700, fontSize: '72px', lineHeight: 1.06, color: C.ink } }, title),
    // Footer
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column' } },
      h('div', { style: { display: 'flex', width: '84px', height: '2px', backgroundColor: C.amber, marginBottom: '24px' } }),
      h('div', { style: { display: 'flex', fontSize: '27px', fontWeight: 400, color: C.muted } }, footer),
    ),
  );
}

export async function renderOgCard(opts) {
  const svg = await satori(card(opts), { width: 1200, height: 630, fonts: FONTS });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

/* The year in one picture, from src/content/wrapped.js: 1080 by 1920 for a story, or 1200 by 630 for a link. */
const FACE = `data:image/svg+xml;base64,${readFileSync(join(ROOT, 'public', 'iz.svg')).toString('base64')}`;
function yearCard({ year, rows, address, story }) {
  const line = { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: `3px solid ${NIGHT}` };
  const list = h(
    'div',
    { style: { display: 'flex', flexDirection: 'column', width: story ? '100%' : '600px', borderTop: `6px solid ${NIGHT}` } },
    ...rows.map(([k, v]) =>
      h(
        'div',
        { style: { ...line, padding: story ? '21px 0' : '10px 0' } },
        h('div', { style: { display: 'flex', fontSize: story ? '40px' : '24px' } }, k),
        h('div', { style: { display: 'flex', fontFamily: 'Bricolage', fontWeight: 700, fontSize: story ? '50px' : '29px' } }, v),
      ),
    ),
  );
  const face = h('img', { src: FACE, width: story ? 380 : 190, height: story ? 380 : 190 });
  const name = h('div', { style: { display: 'flex', fontSize: story ? '40px' : '26px', fontWeight: 600 } }, 'Ing Zhen Lee');
  const title = h(
    'div',
    { style: { display: 'flex', fontFamily: 'Bricolage', fontWeight: 700, fontSize: story ? '190px' : '92px', lineHeight: 1, letterSpacing: '-0.03em' } },
    `My ${year}`,
  );
  const link = h('div', { style: { display: 'flex', fontSize: story ? '34px' : '22px', fontWeight: 600 } }, address);
  const page = {
    width: '100%',
    height: '100%',
    display: 'flex',
    backgroundColor: '#FFD23F',
    color: NIGHT,
    fontFamily: 'Inter',
  };
  if (!story) {
    return h(
      'div',
      { style: { ...page, justifyContent: 'space-between', alignItems: 'center', padding: '56px 64px' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '18px' } }, face, name, title, link),
      list,
    );
  }
  return h(
    'div',
    { style: { ...page, flexDirection: 'column', padding: '150px 80px 130px', justifyContent: 'space-between' } },
    h('div', { style: { display: 'flex', flexDirection: 'column', gap: '20px' } }, name, title),
    list,
    h('div', { style: { display: 'flex', flexDirection: 'column', gap: '34px' } }, face, link),
  );
}
export async function renderYearCard(opts) {
  const [width, height] = opts.story ? [1080, 1920] : [1200, 630];
  const svg = await satori(yearCard(opts), { width, height, fonts: FONTS });
  return new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();
}

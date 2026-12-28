/* The cards and nothing else, so the first paint does not carry the machines' sample data. */
/* The seven projects, in display order: the hand of cards, the gallery and each stall read this.
   `title` is the name of the demo. The write-up of each is in content/systems.js, under the same slug. */
export const PROJECTS = [
  { id: 'maxis', slug: 'maxis-agents', no: '01', name: 'Maxis agents', title: 'The relay', color: 'clay', front: '30→5', unit: 'minutes a case', badges: ['sample'],
    usp: 'Five specialised agents and a master agent take a case from about 30 minutes to about 5.',
    port: 'The architecture of my production system. Real documents, prompts and internal names are not shown. Both documents here are made up.' },
  { id: 'iz', slug: 'iz-finance', no: '02', name: 'IZ Finance', title: 'The sorter', color: 'amber', front: '0 taps', unit: 'to log a payment', badges: ['real'],
    usp: 'Malaysia’s anti-pokai money app. Your payments log themselves.',
    port: 'Ported from PaymentFilter.java, transactionText.ts and merchantRules.ts. Formats from real alerts and the app’s own tests; names and amounts changed.' },
  { id: 'crux', slug: 'crux', no: '03', name: 'Crux', title: 'The quote check', color: 'ink', front: '100%', unit: 'of quotes checked', badges: ['real'],
    usp: 'It doesn’t write your posts. It makes you someone worth reading.',
    port: 'Ported from web/lib/citations.ts. The passage is a sample written for this page.' },
  { id: 'bina', slug: 'bina', no: '04', name: 'Bina', title: 'Recipe to app', color: 'sage', front: '1 file', unit: 'becomes an offline app', badges: ['real'],
    usp: 'Offline AI for the communities that need it most.',
    port: 'The recipe is a real screen from bidan_pintar.yaml; the rules are ported from VariableStore.kt. The language model itself does not run on this page.' },
  { id: 'flood', slug: 'urbanfloodbench', no: '05', name: 'UrbanFloodBench', title: 'The storm replay', color: 'pink', front: '2nd', unit: 'of 264 teams', badges: ['replay'],
    usp: 'A graph network that forecasts which manholes flood, and when.',
    port: 'A replay of one storm from the competition data (17 manholes, 16 pipes, 5-minute steps). The trained model does not run in the browser.' },
  { id: 'niaga', slug: 'niagamap', no: '06', name: 'NiagaMap', title: 'One sentence in', color: 'lilac', front: '1', unit: 'sentence in, a ranked map out', badges: ['real', 'sample'],
    usp: 'One sentence in, a ranked map of business locations out.',
    port: 'Hexagon grid, weight sliders and scoring ported from defineHexagons.js, useWeightManager.js and workflowController.js. The values inside each hexagon are sample fields, not a real place.' },
  { id: 'akar', slug: 'akarswarm', no: '07', name: 'AkarSwarm', title: 'Money arrives', color: 'aqua', front: '6 tools', unit: 'one agent', badges: ['real', 'sample'],
    usp: 'Your Money. Growing Roots.',
    port: 'The score formula, the RM200 cap, the RM50 confirm rule and the 5-in-10-minutes freeze are ported from the repo. The split and the tool replies are a sample plan.' },
];
export const BADGE = { real: 'Runs the real logic', replay: 'Replay of real data', sample: 'Sample data' };

/* '#m-crux' to '/work/crux#demo', for links from when all the demos were on one page */
export const demoPath = (hash) => {
  const p = PROJECTS.find((x) => hash === '#m-' + x.id);
  return p && `/work/${p.slug}#demo`;
};

/* the little loop on each card face */
export const MINI = {
  maxis: '<i></i><i></i><i></i><i></i><i></i><b></b>', iz: '<b></b><i></i>', crux: '<i></i><i></i><i></i><b></b>', bina: '<i></i><i></i><i></i>',
  flood: '<i></i><i></i><i></i><i></i>', niaga: '<i></i>'.repeat(7),
  akar: '<svg viewBox="0 0 96 44"><path pathLength="1" d="M48 0C48 26 14 16 12 44"/><path pathLength="1" d="M48 0V44"/><path pathLength="1" d="M48 0C48 26 82 16 84 44"/></svg>',
};

/* Which card does a chat answer point at? A case-study path wins (the chat is told to give one), then the project named first.
   ponytail: plain substring match; "Maxis" alone is the last resort because it is also the employer. */
const NAMES = { iz: ['iz finance'], crux: ['crux'], bina: ['bina'], flood: ['urbanfloodbench', 'flood'], niaga: ['niagamap'], akar: ['akarswarm'], maxis: ['multi-agent', 'bedrock'] };
export function cardFor(text) {
  const slug = (text.match(/\/work\/([a-z0-9-]+)/) || [])[1], bySlug = slug && PROJECTS.find(p => p.slug === slug);
  if (bySlug) return bySlug.id;
  const t = text.toLowerCase(); let best = null, at = Infinity;
  for (const id in NAMES) for (const w of NAMES[id]) { const i = t.indexOf(w); if (i >= 0 && i < at) { at = i; best = id; } }
  return best || (t.includes('maxis') ? 'maxis' : null);
}

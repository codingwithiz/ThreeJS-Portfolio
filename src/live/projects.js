/* The cards and nothing else, so the first paint does not carry the machines' sample data. */
/* The seven projects, in display order: the gallery and each stall read this.
   `title` is the name of the demo. The write-up of each is in content/systems.js, under the same slug. */
export const PROJECTS = [
  { id: 'maxis', slug: 'maxis-agents', no: '01', name: 'Maxis agents', title: 'The relay', color: 'clay', badges: ['sample'],
    usp: 'Five specialised agents and a master agent take a case from about 30 minutes to about 5.',
    port: 'The architecture of my production system. Real documents, prompts and internal names are not shown. Both documents here are made up.' },
  { id: 'iz', slug: 'iz-finance', no: '02', name: 'IZ Finance', title: 'The sorter', color: 'amber', badges: ['real'],
    usp: 'Malaysia’s anti-pokai money app. Your payments log themselves.',
    port: 'Ported from PaymentFilter.java, transactionText.ts and merchantRules.ts. Formats from real alerts and the app’s own tests; names and amounts changed.' },
  { id: 'crux', slug: 'crux', no: '03', name: 'Crux', title: 'The quote check', color: 'ink', badges: ['real'],
    usp: 'It doesn’t write your posts. It makes you someone worth reading.',
    port: 'Ported from web/lib/citations.ts. The passage is a sample written for this page.' },
  { id: 'bina', slug: 'bina', no: '04', name: 'Bina', title: 'Recipe to app', color: 'sage', badges: ['real'],
    usp: 'Offline AI for the communities that need it most.',
    port: 'The recipe is a real screen from bidan_pintar.yaml; the rules are ported from VariableStore.kt. The language model itself does not run on this page.' },
  { id: 'flood', slug: 'urbanfloodbench', no: '05', name: 'UrbanFloodBench', title: 'The storm replay', color: 'pink', badges: ['replay'],
    usp: 'A graph network that forecasts which manholes flood, and when.',
    port: 'A replay of one storm from the competition data (17 manholes, 16 pipes, 5-minute steps). The trained model does not run in the browser.' },
  { id: 'niaga', slug: 'niagamap', no: '06', name: 'NiagaMap', title: 'One sentence in', color: 'lilac', badges: ['real', 'sample'],
    usp: 'One sentence in, a ranked map of business locations out.',
    port: 'Hexagon grid, weight sliders and scoring ported from defineHexagons.js, useWeightManager.js and workflowController.js. The values inside each hexagon are sample fields, not a real place.' },
  { id: 'akar', slug: 'akarswarm', no: '07', name: 'AkarSwarm', title: 'Money arrives', color: 'aqua', badges: ['real', 'sample'],
    usp: 'Your Money. Growing Roots.',
    port: 'The score formula, the RM200 cap, the RM50 confirm rule and the 5-in-10-minutes freeze are ported from the repo. The split and the tool replies are a sample plan.' },
];
export const BADGE = { real: 'Runs the real logic', replay: 'Replay of real data', sample: 'Sample data' };

/* '#m-crux' to '/work/crux#demo', for links from when all the demos were on one page */
export const demoPath = (hash) => {
  const p = PROJECTS.find((x) => hash === '#m-' + x.id);
  return p && `/work/${p.slug}#demo`;
};

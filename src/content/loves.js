// The kopitiam on the home page: one thing on the table per kind of thing, one row per pick.
//   art     which drawing it is (scenes/things.jsx) and where it stands (PLACE in scenes/Kopitiam.jsx)
//   colour  one of the card colours: amber, aqua, clay, lilac, pink, sage, cream
//   picks   { title, by, why, link: { name, href } }; only `title` is required
//   ask     shown as blank rows until there are picks
export const loves = [
  {
    art: 'books',
    colour: 'aqua',
    label: 'Read',
    line: 'Books and posts that changed how I think.',
    picks: [],
    ask: ['A book you tell people to read', 'A post or paper you keep going back to'],
  },
  {
    art: 'radio',
    colour: 'amber',
    label: 'Listen',
    line: 'What is playing while I work.',
    picks: [],
    ask: ['An album or artist on repeat', 'A song for a long debugging night'],
  },
  {
    art: 'tv',
    colour: 'lilac',
    label: 'Watch',
    line: 'Shows and films I would watch again.',
    picks: [],
    ask: ['A series you finished too fast', 'A film you quote'],
  },
  {
    art: 'kopi',
    colour: 'pink',
    label: 'Eat and drink',
    line: 'Where to take me if you are in town.',
    picks: [],
    ask: ['A dish you could eat every week', 'A place you take friends to'],
  },
  {
    art: 'caps',
    colour: 'sage',
    label: 'Play',
    line: 'Sports and games, on or off a screen.',
    picks: [],
    ask: ['A sport or game you play', 'Who you play it with'],
  },
  {
    art: 'case',
    colour: 'clay',
    label: 'Places',
    line: 'Places I would go back to.',
    picks: [],
    ask: ['A trip you still talk about', 'Somewhere near home'],
  },
];

// The shelf in the Life section of the home page: one object per kind of thing, one row per pick.
//   art     which drawing sits on the shelf (see components/ShelfArt.jsx)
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
    art: 'headphones',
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
    art: 'cup',
    colour: 'pink',
    label: 'Eat and drink',
    line: 'Where to take me if you are in town.',
    picks: [],
    ask: ['A dish you could eat every week', 'A place you take friends to'],
  },
  {
    art: 'pad',
    colour: 'sage',
    label: 'Play',
    line: 'Sports and games, on or off a screen.',
    picks: [],
    ask: ['A sport or game you play', 'Who you play it with'],
  },
  {
    art: 'camera',
    colour: 'clay',
    label: 'Places',
    line: 'Places I would go back to.',
    picks: [],
    ask: ['A trip you still talk about', 'Somewhere near home'],
  },
];

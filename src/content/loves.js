// The kopitiam on the home page: one thing per kind of thing, one row per pick.
//   art     which drawing it is (scenes/things.jsx) and where it stands (PLACE in scenes/Kopitiam.jsx)
//   colour  one of the card colours: amber, aqua, clay, lilac, pink, sage, cream
//   sound   what it sounds like when it is picked up (sound/sound.js)
//   picks   { title, by, at, why, link: { name, href }, card, photos }; only `title` is required
//           card is a drawing from scenes/Postcards.jsx, photos is a list of { src, alt } in public/assets/loves
// The radio has no card. It plays the playlist in sound/radio.js. The chat reads the picks too, so keep them public.
export const loves = [
  {
    art: 'books',
    sound: 'page',
    colour: 'aqua',
    label: 'Read',
    line: 'Two books worth your time.',
    picks: [
      {
        title: 'Make Something Wonderful',
        by: 'Steve Jobs',
        why: 'The one I really love. It is his speeches, interviews and emails, put together after he was gone.',
        link: { name: 'Free to read online', href: 'https://stevejobsarchive.com/book' },
      },
      { title: 'Start With Why', by: 'Simon Sinek', why: 'Start from why you do a thing. The how and the what come after.' },
    ],
  },
  { art: 'radio' },
  {
    art: 'tv',
    sound: 'tv',
    colour: 'lilac',
    label: 'Watch',
    line: 'What I watched in 2026.',
    picks: [
      { title: 'Project Hail Mary', why: 'Super great. A masterpiece.' },
      { title: 'The Odyssey', why: 'The other masterpiece of the year.' },
      {
        title: 'Avengers: Doomsday',
        why: 'Disappointing, and I say that as a Marvel fan. I wanted more of how normal humans like us face an incursion.',
      },
    ],
  },
  {
    art: 'food',
    sound: 'cup',
    colour: 'pink',
    label: 'Eat and drink',
    line: 'I’m from Puchong, so that is where I would take you.',
    picks: [
      { title: 'Bak kut teh', at: 'Qing Cheng Bak Kut Teh, Puchong' },
      { title: 'Dim sum', at: 'Foo Hing Dim Sum, Puchong' },
    ],
  },
  {
    art: 'play',
    sound: 'smash',
    colour: 'sage',
    label: 'Play',
    line: 'I’m taking care of my health now, so most of these make me sweat.',
    picks: [
      { title: 'The gym', why: 'With friends at Red Fitness, and two or three early mornings a week before work.' },
      { title: 'Badminton' },
      { title: 'FC Mobile', why: 'The one that doesn’t make me sweat.' },
    ],
  },
  {
    art: 'frame',
    sound: 'wood',
    colour: 'amber',
    label: 'My people',
    line: 'Where the time goes when I’m not building.',
    picks: [
      { title: 'My family', why: 'Quality time, and trips together when we can.' },
      { title: 'My girlfriend', why: 'We look for chill places and hunt for good food together.' },
    ],
  },
  {
    art: 'case',
    sound: 'latch',
    colour: 'clay',
    label: 'Places',
    line: 'Where I went in 2026.',
    picks: [
      { title: 'Genting Highlands', why: 'Christmas, with my girlfriend.', card: 'genting' },
      { title: 'Shanxi, China', why: 'December, with my family.', card: 'shanxi' },
      { title: 'Japan', why: 'April, with a good friend.', card: 'japan' },
    ],
  },
];

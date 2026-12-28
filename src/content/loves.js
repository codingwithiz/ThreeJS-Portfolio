// The kopitiam on the home page: one thing per kind of thing, one row per pick.
//   art     which drawing it is (scenes/things.jsx) and where it stands (PLACE in scenes/Kopitiam.jsx)
//   colour  one of the card colours: amber, aqua, clay, lilac, pink, sage, cream
//   sound   what it sounds like when it is picked up (sound/sound.js)
//   picks   { title, by, at, why, link: { name, href }, card, photos }; only `title` is required
//           card is a drawing from scenes/Postcards.jsx. photos are { src, alt }, my own pictures: public/assets/loves holds
//           <src>.webp (900 by 1200) and <src>-s.webp (198 by 264), and alt is also the caption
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
      { title: 'Bak kut teh', at: 'Qing Cheng Bak Kut Teh, Puchong', card: 'bakkutteh' },
      { title: 'Dim sum', at: 'Foo Hing Dim Sum, Puchong', card: 'dimsum' },
    ],
  },
  {
    art: 'play',
    sound: 'smash',
    colour: 'sage',
    label: 'Play',
    line: 'I’m taking care of my health now, so most of these make me sweat.',
    picks: [
      { title: 'The gym', why: 'With friends at Red Fitness, and some mornings on my own before work.', card: 'gym' },
      { title: 'Badminton', card: 'badminton', link: { name: 'Play a rally with me', href: '/rally' } },
      { title: 'FC Mobile', why: 'The one that doesn’t make me sweat.', card: 'fcmobile' },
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
      {
        title: 'Japan',
        why: 'April, with a good friend.',
        card: 'japan',
        photos: [
          { src: 'japan-fuji', alt: 'Mount Fuji across Lake Kawaguchi, framed by cherry blossom' },
          { src: 'japan-pagoda', alt: 'Chureito Pagoda with a weeping cherry in flower' },
          { src: 'japan-enoshima', alt: 'The red gate of Enoshima Shrine' },
          { src: 'japan-sake', alt: 'Sake barrels at Meiji Shrine, Tokyo' },
          { src: 'japan-tokyo-tower', alt: 'Tokyo Tower above the trees' },
        ],
      },
    ],
  },
];

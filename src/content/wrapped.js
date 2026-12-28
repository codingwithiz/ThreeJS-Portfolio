// My 2026, one card at a time (pages/Wrapped.jsx). Everything here is already public on this site or was given by me.
//   art     the drawing (wrapped/Art.jsx)
//   colour  one of the card colours: amber, aqua, clay, lilac, pink, sage, cream
//   tune    who plays behind it (TUNES in sound/music.js)
//   when, big, line   what it says, from small to large; `big` stays short

// Things only I can count. A number that is still null is left out everywhere, so nothing is ever guessed.
export const mine = {
  bakKutTeh: null, // 'About 30 bowls'
  gym: null, // '3 times a week'
  badminton: null, // 'Every Sunday'
  flights: null, // '6 flights'
  song: null, // { title: '', by: '' }
  proud: null, // one sentence
  wish: null, // one sentence, for 2027
};

const off = [
  ['Bak kut teh', mine.bakKutTeh],
  ['Badminton', mine.badminton],
  ['The gym', mine.gym],
];

export const YEAR = 2026;
export const slides = [
  { art: 'hello', tune: 'open', colour: 'amber', when: 'Ing Zhen Lee', big: 'My 2026, wrapped', line: 'A degree, a new job and a lot of robots.' },
  { art: 'cap', tune: 'proud', colour: 'lilac', when: 'February', big: 'I graduated', line: 'First-class honours in software engineering from Universiti Malaya, CGPA 3.81.' },
  {
    art: 'podium',
    tune: 'win',
    colour: 'sage',
    when: 'March',
    big: 'Two wins in a month',
    line: '2nd of 264 teams on Kaggle, with a published paper. And Grand Winner at APAC 2026, my faculty’s project award.',
  },
  { art: 'japan', tune: 'japan', colour: 'pink', when: 'April', big: 'Off to Japan', line: 'With a good friend, right in time for the cherry blossom.' },
  { art: 'bots', tune: 'robots', colour: 'clay', when: 'May', big: 'Back to Maxis', line: 'I volunteered for the AI team. Two agent systems are in production now.' },
  { art: 'clock', tune: 'clock', colour: 'aqua', when: 'What they changed', big: '30 minutes became 5', line: 'For every case, at 30 to 40 cases a day in each system. It won an AI First Innovation Award.' },
  {
    art: 'ninety',
    tune: 'busy',
    colour: 'amber',
    when: 'Meanwhile, in RPA',
    big: '90+ issues fixed',
    line: 'In two months. I now lead 5 vendor engineers and 2 interns, and we keep 20+ bots running.',
  },
  { art: 'app', tune: 'coins', colour: 'cream', when: 'After work', big: 'I built a money app', line: 'IZ Finance logs your payments for you. It is made for Malaysia, and in public beta now.' },
  { art: 'films', tune: 'film', colour: 'lilac', when: 'On the screen', big: 'Two masterpieces', line: 'And one that let a Marvel fan down.' },
  {
    art: 'food',
    tune: 'eat',
    colour: 'sage',
    when: 'Off the clock',
    big: 'Eat, smash, lift',
    line: off.some(([, n]) => n)
      ? off.filter(([, n]) => n).map(([what, n]) => `${what}: ${n}.`).join(' ')
      : 'Bak kut teh in Puchong, badminton, and the gym with friends.',
  },
  mine.song && { art: 'song', tune: 'busy', colour: 'aqua', when: 'Song of the year', big: mine.song.title, line: `by ${mine.song.by}` },
  { art: 'december', tune: 'winter', colour: 'clay', when: 'December', big: 'Two more trips', line: 'Shanxi with my family, and Genting for Christmas.' },
  mine.proud && { art: 'cap', tune: 'proud', colour: 'pink', when: 'Proudest moment', big: 'This one', line: mine.proud },
  mine.wish && { art: 'hello', tune: 'open', colour: 'aqua', when: 'For 2027', big: 'One wish', line: mine.wish },
].filter(Boolean);

// The last card, which is also the picture to share.
export const total = [
  ['Degree', 'First class, 3.81'],
  ['Kaggle', '2nd of 264'],
  ['Agent systems live', '2'],
  ['Minutes a case', '30 to 5'],
  ['Issues fixed', '90+'],
  ['Trips', mine.flights ? `3, on ${mine.flights}` : 'Japan, Shanxi, Genting'],
  ['Bak kut teh', mine.bakKutTeh],
  ['Best film', 'Project Hail Mary'],
].filter(([, v]) => v);

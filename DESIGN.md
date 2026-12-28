# Art direction: one street, and every page is a shop on it

The site is an illustrated row of Kuala Lumpur shophouses, Jalan IZ. The drawings carry the personality. The text under
them stays small, plain and in one column, so the page is easy to scan and easy to add to.

## The street
| Place | What it is | File |
|---|---|---|
| Home | The street. My name is the sign on the middle shop. | `src/scenes/Street.jsx` |
| Work, Writing, About | The shops beside it. Clicking one walks in, and its page opens with the room inside: a workshop, a press room, a photo studio. | `src/scenes/Rooms.jsx`, `ShopHead.jsx` |
| Experience, leadership, education | One building each. The home page has a short terrace of them, oldest first, with the last one to let. About has them all. | `src/scenes/Terrace.jsx` |
| Things I love | Inside the kopitiam. Each thing on or around the table opens a card, and the radio plays the playlist. | `src/scenes/Kopitiam.jsx`, `things.jsx` |
| Me | One character, drawn once, who does different things in different places. | `src/scenes/Iz.jsx` |
| A project | A picture of what it does, the same one everywhere it appears. | `src/scenes/Posters.jsx` |
| Its demo | A stall on the project's own page. The shutter rolls up when the demo is ready. | `src/scenes/Stall.jsx` |
| The assistant | Oyen, the orange cat who already sat on the street. | `src/oyen/` |
| My 2026 | The cinema on the left of the street, and the brightest thing on it. On a phone it is around the corner, so the arrow says what is there until it has been seen. It plays the year as a story of cards. | `src/pages/Wrapped.jsx`, `src/wrapped/Art.jsx` |
| Badminton | The back lane, behind the racket on the kopitiam's table. | `src/pages/Rally.jsx`, `src/rally/` |
| The roof | Above the shops, at night. It opens with a full kopi card. From then on a lit hut on the kopitiam's roof, and the button that was the card, lead back up. | `src/pages/Roof.jsx`, `src/scenes/Rooftop.jsx` |
| 404 | A shop with its shutter down. | `src/pages/NotFound.jsx` |
| Footer | The skyline. | `src/scenes/Roofs.jsx` |

## How it is drawn
- Inline SVG, drawn by hand in JSX. No image files and no animation library.
- Near things have a `night` outline, 2.5 to 3 units wide, and flat fills with one darker flat shade. Far things have no
  outline. No gradients except the sky and the lamplight.
- `Scene.jsx` stacks layers that share one set of coordinates. A `Spot` is a real link or button placed in the same
  coordinates, so it always sits on the thing it belongs to. Never put a click handler on the SVG.
- Food, games and sport are drawn. Photos are only my own, from my own trips, and show places instead of people.
- Words in a drawing are scenery. Anything a visitor has to read is HTML.

- A picture that sits beside a heading is a whole scene at a fixed 3:2 (`Rooms.jsx`, `NotFound.jsx`), so nothing is cut off at any
  width. Only the edge-to-edge scenes crop, and everything you can press stays inside the part a phone shows.

## Me
- `Iz.jsx` has one function per pose. It says where the hands, head and eyes are at a moment in time, and the arms follow. A
  new pose is one more function and a name.
- `usePastime(list)` picks what I am doing, at random, and changes it every few seconds. In the kopitiam that is coffee,
  reading, eating, badminton, a phone game, the gym or music. On the home page I mostly work.
- Pointing at a thing makes me pick up the matching one, and pressing me moves on to the next.

## Sound
- `src/sound/sound.js` makes every effect from tones and noise, so there are no audio files. `play('shutter')` is all a
  component needs.
- Sound is off until the visitor turns it on, from the street or the footer, and it is remembered on their device. Only things
  that open or get pressed make a sound. Nothing sounds on hover or on scroll, apart from a shutter that rolls up.
- The weather is the one thing that goes on by itself: rain, wind, thunder a moment after each lightning, birds by day, crickets
  and a gecko at night (`air.js`, `ambience.js`). It follows the drawing on screen. `air="out"` on a `Scene` is the street, and
  `air="in"` is a room, where the same rain comes through the walls. It is quieter while the radio plays. When it rains and
  sound is off, the sound button offers it: "Hear the rain".
- My 2026 has its own music (`music.js`), played live by the browser: one set of chords, and a different band for each card
  (`tune` in `content/wrapped.js`). Two bars last as long as a card, so the band changes on the beat. Change one, change both.
  Opening the story is asking for it, so it plays without the switch, after the first press. Holding a card muffles it.
- An iPhone with its silent switch on stays silent, and that is right.
- The radio (`radio.js`, `RadioDock.jsx`) is Spotify's own player. It stands on the street and on the kopitiam's table, and a
  small one follows to the other pages. All three share one face. Nothing is loaded from Spotify until somebody presses the
  radio. While it plays, I put my headphones on, in every room. To change the playlist, change `PLAYLIST` in `radio.js`.

## Light
Day, dusk and night follow the clock in Kuala Lumpur (`phase.js`). The clock on the shop turns it by hand. `index.html`
has the same few lines, so the first paint already has the right sky.

## Weather
- `api/weather.js` asks Open-Meteo for the weather in Kuala Lumpur. Vercel keeps the answer for ten minutes, so a busy day
  costs a few calls an hour. When it fails the sky is simply clear and nothing is said about it.
- `weather.js` holds one of clear, cloudy, rain, storm or mist, and `Rain.jsx` draws it. Rain also changes people: I hold an
  umbrella, the cat stays under cover, and lightning only lights the sky, slowly.
- The umbrella stand by the kopitiam turns it by hand. `?weather=storm` in the address does the same.
- Open-Meteo is free for a site like this one, and asks for the credit in the footer.

## Festivals
- `season.js` works out which festival it is in Kuala Lumpur: New Year, Chinese New Year, Hari Raya, Merdeka to Malaysia Day,
  Deepavali and Christmas. `Festive.jsx` draws what each one adds to the sky, the walls, the pavement and me.
- Chinese New Year, Raya and Deepavali move every year. The browser's own calendars work them out, and can be a day off. The
  dates the government publishes go in `PUBLISHED`, and win. Add the next year's when they come out.
- The calendar on the kopitiam's wall goes through all of them. `?festival=raya` in the address shows one.
- Decorate the way the shops here do: lanterns, lamps, food, lights, flags, a crescent moon. Nothing that people pray to.

## The kopi card
- Six stamps, one for each thing worth seeing (`src/stamps/list.js`). A full card opens the roof. It is kept on the visitor's
  own device and nowhere else.
- A stamp never interrupts. The card drops in at the edge, says what was stamped, and leaves by itself.
- For a new stamp, add it to `list.js`, draw its ink in `StampCard.jsx`, and call `stamp('id')` where it is earned.

## Motion
- A drawing puts itself up once, back to front, the first time it is seen.
- Loops are small (steam, a tail, a lantern) and only run while the drawing is on screen (`.live`).
- `Pause motion` stops every loop, me included. It is on the street and in the footer (`still.js`).
- With reduced motion nothing loops, nothing flies and pages open directly.

## The demos
A demo lives inside its project and nowhere else: `/work/<slug>#demo`. Work shows the seven projects and names the demo
inside each one.
- `Stall.jsx` draws the stall and owns the counter: status line, Run or Replay, Skip.
- A demo is one file in `src/live/`, plain JavaScript, loaded only when its page opens. It calls
  `defMachine(id, { build, run, reset })` from `core.js`.
- The shutter is the loading state. It rolls up once the demo is ready and on screen, then the demo plays once.
- The badge says how real it is: runs the real logic, replays real data, or uses sample data. Keep it honest.

## Oyen
Oyen is what Malaysians call an orange cat, and it is the site's chat assistant.
- There is one Oyen at a time. Where a scene has the cat (`CatSpot`), that cat opens the chat. Everywhere else it looks
  up from the bottom corner. While the chat is open it sits on the panel.
- Moods are drawn in `Oyen.jsx`: idle, listening, thinking, talking, happy, asleep. The panel also says in words when it is
  working, so nothing depends on the drawing.
- Facts first, at most one small cat remark. It says it is an AI and can be wrong. The voice and the facts it may use are in
  `api/chat.js`.
- When the live chat is down it offers a few answers written in advance (`brain.js`), and labels them.

## The mark
`public/iz.svg` is my face as `Iz.jsx` draws it, on `amber`. The nav, the browser tab and the phone icon all use it. The PNGs in
`public/icons/` are made from it, so change them together and raise the `?v=` number in `index.html` and the manifest.

## Colour
| Token | Hex | Use |
|---|---|---|
| `bg` | `#F6F7F9` | the page |
| `surface` | `#FFFFFF` | fields, tabs |
| `edge` | `#DBDFE6` | hairlines |
| `ink` | `#15171C` | text |
| `ink-muted` / `--sky` | `#545B68` | secondary text |
| `accent` | `#2338C4` | links, buttons, focus. The only accent in the interface. |

The seven card colours (`clay`, `amber`, `cream`, `sage`, `pink`, `lilac`, `aqua`) belong to the drawings and the
header of a project page. Text on them is always `night`.

Dark panels (the demo boards) carry `.on-dark` or are listed beside it in `index.css`. Inside them the
same token names read light-on-dark values, so a component does not need two versions.

## Type
- Six sizes: 14, 16, 20, 28, 40, 56 px. The Tailwind size names map onto these six and nothing else. The shop sign scales
  with the drawing.
- Bricolage Grotesque 700 for headings and signs. General Sans for everything else.
- JetBrains Mono for code and inside the demo boards.
- Pages open at 40 px, sections at 28 px.

## Layout
- The content column is 1120 px, with 20 px gutters on a phone and 32 px from 720 px. Only the street, the kopitiam and the
  skyline run edge to edge.
- Boxes are for things you can open. Lists are rows with hairlines.
- Tap targets are at least 44 px.

## On a phone
Most visitors come on a phone, so it is designed there first.
- The street is wider than the screen and is swiped. It opens on my shop, moves a little once to show that it can, and has an
  arrow on each side. On a laptop it fits.
- Drawings run at half the frame rate on touch screens and stop when they are off screen. The parallax is only for a mouse.
- Small things in a drawing have an invisible 44 px area around them.
- The chat is a sheet from the bottom that stays above the keyboard. The cat's "Ask me" goes away after three seconds.

## Adding something
- **A job:** add it to `src/constants/index.js`. With `shop: { sign, art }` it also gets a shop on the terrace; `art` names a
  doorway in `Terrace.jsx`, or a whole building from `PLACES`. Leadership and education entries always need one. Only
  entries with a `brief` are on the home page.
- **A project:** add it to `src/live/projects.js` and `src/content/systems.js`, draw its picture in `Posters.jsx`, and add
  its address to `public/sitemap.xml`. Its demo is a file in `src/live/`, listed in `LOAD` in `core.js`.
- **A thing I love:** fill in a pick in `src/content/loves.js`. A pick needs only a title. It can also have a
  drawn card from `Postcards.jsx` and photos from `public/assets/loves`. A new kind of thing also needs a
  drawing in `things.jsx` and a place in `Kopitiam.jsx`.
- **A fact of my year:** fill in `mine` in `src/content/wrapped.js`. A fact left at `null` has no card, so the story never shows
  an empty one. For a new year, change `YEAR` and the facts, and the build draws new share pictures.
- **A score to beat:** `toBeat` in `src/content/rally.js`. It has to be one I really played.
- **A page:** give it a shop on the street and a room in `Rooms.jsx`, and open it with `ShopHead`.

## Content rules
- Copy is first person and plain. Facts come from the repos, the résumé or the paper.
- In `src/constants/index.js`, `brief` is the short version on the home page. `/about` and the chat get `story` (how it
  felt) and `points` (what got done). The figures match the résumé, so change both together.
- What is on the kopitiam's table is public. Leave out names of family and friends, and where I am at a fixed time.
- The Maxis page shows the shape of the system only: no internal names, prompts, screenshots or data.

# Art direction: one street, and every page is a shop on it

The site is an illustrated row of Kuala Lumpur shophouses, Jalan IZ. The drawings carry the personality. The text under
them stays small, plain and in one column, so the page is easy to scan and easy to add to.

## The street
| Place | What it is | File |
|---|---|---|
| Home | The street. My name is the sign on the middle shop. | `src/scenes/Street.jsx` |
| Work, Writing, About | The shops beside it. Clicking one walks in. Its page opens with that shop next to the heading. | `src/scenes/ShopHead.jsx` |
| Experience | A terrace, one shop per job or study, oldest first. The last one is to let. | `src/scenes/Terrace.jsx` |
| Things I love | Inside the kopitiam. Each thing on or around the table opens a card. | `src/scenes/Kopitiam.jsx`, `things.jsx` |
| A project | A picture of what it does, the same one everywhere it appears. | `src/scenes/Posters.jsx` |
| 404 | A shop with its shutter down. | `src/pages/NotFound.jsx` |
| Footer | The skyline. | `src/scenes/Roofs.jsx` |

## How it is drawn
- Inline SVG, drawn by hand in JSX. No image files and no animation library.
- Near things have a `night` outline, 2.5 to 3 units wide, and flat fills with one darker flat shade. Far things have no
  outline. No gradients except the sky and the lamplight.
- `Scene.jsx` stacks layers that share one set of coordinates. A `Spot` is a real link or button placed in the same
  coordinates, so it always sits on the thing it belongs to. Never put a click handler on the SVG.
- Words in a drawing are scenery. Anything a visitor has to read is HTML.

## Light
Day, dusk and night follow the clock in Kuala Lumpur (`phase.js`). The clock on the shop turns it by hand. `index.html`
has the same few lines, so the first paint already has the right sky.

## Motion
- A drawing puts itself up once, back to front, the first time it is seen.
- Loops are small (steam, a tail, a lantern) and only run while the drawing is on screen (`.live`).
- `Pause motion` stops every loop. It is on the street and in the footer (`still.js`).
- With reduced motion nothing loops, nothing flies and pages open directly.

## The cards
Each project is also a playing card (`Hand` in `src/pages/Home.jsx`, data in `src/live/projects.js`), fanned out under
the selected work with a joker that opens the chat. The fan works out its angles from the number of cards.

## Colour
| Token | Hex | Use |
|---|---|---|
| `bg` | `#F6F7F9` | the page |
| `surface` | `#FFFFFF` | fields, year cards, tabs |
| `edge` | `#DBDFE6` | hairlines |
| `ink` | `#15171C` | text |
| `ink-muted` / `--sky` | `#545B68` | secondary text |
| `accent` | `#2338C4` | links, buttons, focus. The only accent in the interface. |

The seven card colours (`clay`, `amber`, `cream`, `sage`, `pink`, `lilac`, `aqua`) belong to the drawings, the cards and the
header of a project page. Text on them is always `night`.

Dark panels (the demo boards, the pipeline, the chat) carry `.on-dark` or are listed beside it in `index.css`. Inside them the
same token names read light-on-dark values, so a component does not need two versions.

## Type
- Six sizes: 14, 16, 20, 28, 40, 56 px. The Tailwind size names map onto these six and nothing else. The shop sign scales
  with the drawing.
- Bricolage Grotesque 700 for headings, signs and card numbers. General Sans for everything else.
- JetBrains Mono for code, and still inside the demo boards on `/work`.
- Pages open at 40 px, sections at 28 px.

## Layout
- The content column is 1120 px, with 20 px gutters on a phone and 32 px from 720 px. Only the street, the kopitiam and the
  skyline run edge to edge.
- Boxes are for things you can open. Lists are rows with hairlines.
- Tap targets are at least 44 px.

## Adding something
- **A job:** add it to `src/constants/index.js`. With `shop: { sign, art }` it also gets a shop on the terrace; `art` names a
  doorway in `Terrace.jsx`.
- **A project:** add it to `src/live/projects.js` and `src/content/systems.js`, and draw its picture in `Posters.jsx`.
- **A thing I love:** fill in a pick in `src/content/loves.js`. A pick needs only a title. A new kind of thing also needs a
  drawing in `things.jsx` and a place in `Kopitiam.jsx`.
- **A moment:** one entry in `src/content/year2026.js`. An entry without a title is a card still face down.
- **A page:** open it with `ShopHead`, and give it a shop on the street.

## Content rules
- Copy is first person and plain. Facts come from the repos, the résumé or the paper.
- `brief` in `src/constants/index.js` is the one line the home page shows; `points` are the full story on `/about` and in
  the chat.
- Blank picks and face-down cards must be filled or removed before launch.
- The Maxis page shows the shape of the system only: no internal names, prompts, screenshots or data.

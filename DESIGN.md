# Art direction: calm page, one hand of cards

The page is quiet so the hand of cards can be the thing people remember. Tokens live in `:root` in `src/index.css`;
`tailwind.config.js` maps them to class names.

## The one idea
Each project is a playing card. The hand (`Hand` in `src/pages/Home.jsx`, data in `src/live/projects.js`) fans all of them
out beside my name, plus a joker that opens the chat. A card opens its project.
- The fan works out its angles from the number of cards, so adding one needs no maths.
- The hand is the only thing that tilts, overlaps or casts a hard shadow. It is dealt once on load.
- A card's little picture plays while the card is pointed at or focused, and rests otherwise.

## Colour
| Token | Hex | Use |
|---|---|---|
| `bg` | `#F6F7F9` | the page |
| `surface` | `#FFFFFF` | fields, year cards, tabs |
| `edge` | `#DBDFE6` | hairlines |
| `ink` | `#15171C` | text |
| `ink-muted` / `--sky` | `#545B68` | secondary text |
| `accent` | `#2338C4` | links, buttons, focus. The only accent. |

The seven card colours (`clay`, `amber`, `cream`, `sage`, `pink`, `lilac`, `aqua`) appear on cards, on the picture of a
featured project and on the header of a case page. Nowhere else. Text on them is always `night`.

Dark panels (the demo boards, the pipeline, the chat) carry `.on-dark` or are listed beside it in `index.css`. Inside them the
same token names read light-on-dark values, so a component does not need two versions.

## Type
- Six sizes: 14, 16, 20, 28, 40, 56 px. The Tailwind size names map onto these six and nothing else.
- Bricolage Grotesque 700 for headings and card numbers. General Sans for everything else.
- JetBrains Mono for code, and still inside the demo boards on `/work`.
- One 56 px heading, the name on the home page. Other pages open at 40 px, sections at 28 px.

## Layout
- The content column is 1120 px, with 20 px gutters on a phone and 32 px from 720 px.
- The home page has five parts: intro with the hand, selected work, experience, life, writing and contact. A new kind of
  content gets its own page and at most one line on the home page.
- Boxes are for things you can open. Lists are rows with hairlines.
- Tap targets are at least 44 px.

## Content rules
- Copy is first person and plain. Facts come from the repos, the résumé or the paper.
- `brief` in `src/constants/index.js` is the one line the home page shows; `points` are the full story on `/about` and in
  the chat.
- The Life row is `src/content/year2026.js`, one entry per card. An entry without a title is a card still face down.
- The Maxis page shows the shape of the system only: no internal names, prompts, screenshots or data.

# What to check before a release

`npm run build` already checks the demos' logic and the project text, and stops when something is wrong. The rest is checked
in a browser. More people open the site on a phone than on a laptop, so start with the phone.

## On a phone (and at 320, 390 and 768 px wide)
- No page scrolls sideways. Only the street and the row of buildings do, and both show that they can.
- The street opens on the shop with my name. Swiping or pressing the arrows reaches the shops on both sides.
- Everything you press is at least 44 px. Text fields use 16 px text, or an iPhone zooms in.
- The chat stays above the keyboard while typing.
- A card on the kopitiam table opens, scrolls and closes.

## The street and the rooms
- The clock on the shop turns day, dusk and night. The first paint already has the right one.
- Pointing at or tapping a shop opens it, and its page starts with the room inside.
- `Pause motion` stops every loop. With "reduce motion" set on the device nothing loops or flies.

## Projects
- Every demo opens its shutter, plays once to the end, and plays again with Replay. Try the buttons inside as well.
- Leave a page in the middle of a demo. The console stays empty.

## Sound and radio
- Nothing makes a sound before the visitor turns sound on.
- The radio on the street and the one in the kopitiam start the same playlist, and a small radio follows to other pages.
- With Spotify blocked, the radio says so and offers a link.

## Oyen
- A set question and a typed one both get an answer. Something off topic is turned down in a sentence.
- Without `OPENAI_API_KEY` the set questions still get an answer, labelled as written in advance.

## Everything else
- The contact form sends and shows its confirmation.
- The résumé link opens the current file.
- Refreshing `/about`, `/work/crux` and a blog post works, and each has its own title and share picture.
- The keyboard reaches everything, with a visible outline.
- Lighthouse on a phone: no layout shift, and the largest paint under 2.5 seconds.

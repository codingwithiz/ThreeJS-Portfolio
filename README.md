# Ing Zhen Lee: portfolio

One illustrated street of Kuala Lumpur shophouses, where every page is a shop. It holds seven projects with demos you can
play, a chat assistant who is an orange cat, a blog, and a table of things I love.

[Live site](https://ingzhenlee-portfolio.vercel.app) · [Blog editor](https://iz-portfolio.sanity.studio) ·
[Design notes](DESIGN.md) · [What to check before a release](TEST_PLAN.md)

## What is in it
- **The street.** Hand-drawn inline SVG in React. No image files, no 3D and no animation library. The light follows the
  time in Kuala Lumpur, and so do the weather and the festival decorations.
- **Demos.** Each project page has a stall with a demo. A label says whether it runs the real logic, replays real data or
  uses sample data.
- **Oyen, the chat.** Answers stream from OpenAI through `api/chat.js`. The facts come from the same files the pages use.
- **Blog.** Posts are written in Sanity. The build writes each post to its own HTML file with a share picture.
- **Things to find.** A kopi card with six stamps and a secret at the end, my 2026 as a story, and a 20-second badminton game.
- **Sound and music.** Effects are made in the browser and stay off until the visitor turns them on. The radio is Spotify's
  own player and loads only when pressed.

## Built with
React 18, React Router 7, Vite 5 and Tailwind CSS 3. Sanity for posts, OpenAI for the chat, EmailJS for the contact form,
Vercel for hosting and analytics. Satori and resvg draw the share pictures.

## Where things are
```
api/chat.js            the chat's server function, and what it is allowed to say
api/weather.js         the weather in Kuala Lumpur, from Open-Meteo
scripts/               run after every build: checks, static pages, share pictures
src/
  constants/index.js   profile, jobs, leadership, education, awards, references
  content/systems.js   the text of each project page
  content/loves.js     the things I love
  content/wrapped.js   my year, card by card
  content/posts.js     copies of the blog posts, used when Sanity cannot be reached
  live/                the demos, and projects.js with one entry per project
  scenes/              every drawing: street, rooms, buildings, posters, and me
  stamps/              the kopi card
  wrapped/, rally/     the year's drawings, and the badminton game
  oyen/                the cat and its chat
  sound/               sound effects and the radio
  pages/, sections/    the pages and their parts
studio-iz-portfolio/   the Sanity editor for blog posts
```

## Run it
```bash
npm install
npm run dev       # http://localhost:5173
npm run lint
npm run build     # build, check the demos and the project text, then write the static pages
npm run preview
```

Settings go in `.env`. The site runs without them, but the chat and the contact form do not.

```env
OPENAI_API_KEY=...                  # chat, server only
VITE_APP_EMAILJS_USERID=...         # contact form
VITE_APP_EMAILJS_TEMPLATEID=...
VITE_APP_EMAILJS_RECEIVERID=...
VITE_SANITY_PROJECT_ID=2tg2gccb     # optional, these two are the defaults
VITE_SANITY_DATASET=production
```

## Change something
- **A blog post:** write and publish it in the [editor](https://iz-portfolio.sanity.studio). Publishing rebuilds the site.
- **A job, award, project or pick:** edit the files above. [DESIGN.md](DESIGN.md) lists the steps for each.
- **The résumé:** replace `public/assets/iz_resume.pdf`. The figures on the site should match it.

Every push to `main` goes live on Vercel. Other branches get a preview.

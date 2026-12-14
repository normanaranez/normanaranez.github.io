# normanaranez.github.io

Portfolio for Norman Aranez. Vite + React 19 + Tailwind CSS v4, Framer Motion, Lenis, and a live demo of [`@gridwise/react`](https://www.npmjs.com/package/@gridwise/react).

## Edit content

All text lives in [`src/data/portfolio.js`](src/data/portfolio.js). Search it for `TODO` (placeholders to replace) and `REWRITTEN` (wording to review).

- Photo: add `src/assets/norman.webp` and change the `photo` import at the top of `portfolio.js`.
- Résumé: drop `resume.pdf` into `public/`, or set `profile.resume` to `null`.
- Projects: `projects` is empty, so "More projects" is hidden. Commented drafts from your GitHub repos sit above it.
- Testimonials: the section appears once `testimonials` has entries.

## Develop

```sh
npm install
cp .env.example .env   # add your Formspree form id
npm run dev
```

## Deploy

**GitHub Pages** (this repo): push to `master`. `.github/workflows/static.yml` builds and deploys `dist/`.
In the repo settings, set Pages → Source to "GitHub Actions" and add `VITE_FORMSPREE_ID` under Actions → Variables.
This is a user site served from the root, so `base` in `vite.config.js` stays `'/'`. For a project page such as `/portfolio/`, set `base: '/portfolio/'`.

**Vercel / Netlify**: import the repo. Build command `npm run build`, output folder `dist`, and add the `VITE_FORMSPREE_ID` environment variable.

`npm run build` also copies `index.html` to `404.html`, so unknown URLs show the custom 404 page.

## Hidden extras

- `Ctrl/⌘ + K` opens the command palette.
- ↑ ↑ ↓ ↓ ← → ← → B A opens a pretend `psql` console (`help` lists the commands).

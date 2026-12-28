<div align="center">

# Atiksh Prasad · Portfolio

**I build websites for small businesses and launch apps for startups.**

### [atiksh-prasad.pages.dev →](https://atiksh-prasad.pages.dev)

![Next.js](https://img.shields.io/badge/Next.js_16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-0f172a?logo=tailwindcss&logoColor=38bdf8)
![Playwright](https://img.shields.io/badge/Tested_with-Playwright-2ead33)

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/home-light.jpg">
  <img src="docs/home-dark.jpg" alt="Home page: name and offer on the left, selected work on the right" width="900">
</picture>

</div>

## What's inside

- **Selected work:** case studies for BVConnect, Global Trade Exchange and Orbit. The last two have live demos you can try in the page.
- **CV as a page:** readable, searchable text, with a PDF download.
- **A live speed card:** the site measures its own load time, layout shift and download size in the visitor's browser.
- **Light and dark themes:** follows the device, with a switch.

| Case study | CV |
|---|---|
| ![Orbit case study](docs/case-study.jpg) | ![CV page](docs/cv.jpg) |

## Motion

One idea runs through the site: **the type does the moving.**

- Headings arrive thin and wide, then settle into their weight.
- Project names travel word by word from the list to their case study.
- Every other page change lifts the old page away and brings the new one in.
- Page movement uses transform and opacity, and reduced-motion settings are respected.

## Built with

| | |
|---|---|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Motion | Motion, View Transitions, Web Animations API |
| Type | Mona Sans, Geist, Geist Mono |
| Tests | Playwright at 390, 768 and 1440 px, with axe accessibility checks |
| Hosting | Cloudflare Pages, deployed on every push, with security headers |

## Run it

```bash
npm install
npm run dev       # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run build` | Writes the static site to `out/` |
| `npm run preview` | Builds, then serves it like Cloudflare does, on port 3202 |
| `npx playwright test` | Builds and runs the test suite |

`npm run dev` also serves `/design-lab`, the pages used to compare design options. They are left out of the production build.

## Layout

```
app/              routes: home, /work/[slug], /resume, and the dev-only design lab
components/site/  the site's components
lib/content.ts    all the copy and project data
public/           demos, screenshots, CV and security headers
tests/            Playwright tests
```

## Contact

[prasadatiksh@gmail.com](mailto:prasadatiksh@gmail.com) · [LinkedIn](https://www.linkedin.com/in/atiksh-prasad) · [GitHub](https://github.com/AtikshPrasad)

© Atiksh Prasad. The code is here to read; please don't reuse the content, screenshots or CV.

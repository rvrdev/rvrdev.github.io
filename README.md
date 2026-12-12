<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/favicon-dark.svg" />
  <img src="public/favicon-light.svg" alt="RR logo" width="88" />
</picture>

# Rayan Reynaldo

Personal portfolio. A single-page résumé with a project archive, built with React, TypeScript and [@bzync/rui](https://rui.bzync.com).

![React](https://img.shields.io/badge/React-19-181b22?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-181b22?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-181b22?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-181b22?style=flat-square&logo=tailwindcss&logoColor=white)
![Oxlint](https://img.shields.io/badge/lint-oxlint-181b22?style=flat-square)

</div>

---

## Overview

A two-column portfolio: the name, role, nav and contact stay pinned on the left while About, Experience, Projects and Education scroll on the right, ending with a short contact line. Every section is rendered from one data file, so updating the site means editing [`src/data/profile.ts`](src/data/profile.ts), not the components.

- **One source of content.** Profile, skills, projects, jobs, schools and contact links are typed objects in `profile.ts`.
- **Client-side routing, static output.** react-router-dom serves `/` (the portfolio) and `/archive/` (every project in a table, loaded on demand). The build writes `archive/index.html` with the archive's own title and share tags, plus a `404.html` fallback, so GitHub Pages needs no rewrites.
- **Light and dark themes.** Uses the RUI theme switch. The new theme spreads out from the switch as a circle (View Transitions API) and switches instantly when the browser lacks support or the visitor prefers reduced motion. The tab icon follows the chosen theme.
- **Project figures.** A project shows its screenshot, or a drawn system outline (`layers`) if it has none.
- **Live local time.** The sidebar clock shows Asia/Manila time to the second and never drifts.
- **Accessible.** Skip link, visible focus rings, 44px touch targets, and the nav highlights the section in view.

## Tech stack

| Layer      | Tools                                                    |
| ---------- | -------------------------------------------------------- |
| UI         | React 19, [@bzync/rui](https://rui.bzync.com)               |
| Styling    | Tailwind CSS 4, Inter (self-hosted), system monospace    |
| Language   | TypeScript 7                                             |
| Build      | Vite 8, react-router-dom 7                               |
| Lint       | Oxlint                                                   |

## Getting started

Requires **Node.js 20.19+ or 22.12+** and npm.

```bash
git clone https://github.com/rvrdev/rvrdev.github.io.git
cd rvrdev.github.io
npm install
npm run dev
```

Open http://localhost:5173. The archive page is at http://localhost:5173/archive/.

### Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload          |
| `npm run build`   | Type-check, then build both pages to `dist/`  |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | Run Oxlint                                    |

## Project structure

```text
.
├── index.html              # App entry (copied to archive/ and 404.html at build)
├── design/                 # Source artwork (not deployed)
├── public/
│   ├── favicon*.svg        # RR mark, light and dark
│   ├── og.png              # Link preview image (1200×630)
│   └── projects/           # Project screenshots (16:10, .webp)
└── src/
    ├── data/profile.ts     # All site content: edit this
    ├── main.tsx            # Router: / and /archive
    ├── Root.tsx            # Layout shared by every route
    ├── Shell.tsx           # Theme provider, palette, skip link
    ├── App.tsx             # Portfolio page layout
    ├── hooks.ts            # useLocalTime, useActiveSection, usePageTitle
    └── components/         # Sidebar, About, Experience, Projects, Education, …
```

## Editing content

Everything on the page comes from the `profile` object in [`src/data/profile.ts`](src/data/profile.ts).

```ts
projects: [
  {
    title: 'Bzync cloud',
    year: '2026',
    role: 'Founder & developer',
    madeAt: 'Bzync',
    stack: ['NextSQL', 'QEMU/KVM', 'S3'],
    summary: 'A cloud platform for developers and small businesses…',
    highlights: ['KVM virtual servers with NVMe storage…'],
    links: [{ label: 'Live site', href: 'https://bzync.cloud' }],
    image: '/projects/bzync-cloud.webp', // optional; otherwise `layers` is drawn
    layers: [{ label: 'Client', parts: ['Web console'] }],
  },
],
```

- **Featured projects** go in `projects` and are added to the archive automatically.
- **Smaller or older work** goes in `archive` and appears only on `/archive/`.
- **Résumé link**: put a PDF in `public/` and set `resumeUrl`. Leave it empty to hide the link.
- **Colours**: the Cobalt accent and Graphite neutrals are defined in [`src/Shell.tsx`](src/Shell.tsx).

## Deployment

Live at **https://rvrdev.github.io/**.

Every push to `master` builds the site and publishes `dist/` to GitHub Pages through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Links to files in `public/` use `import.meta.env.BASE_URL`, so the site also works if it is ever served from a subpath (set `base` in `vite.config.ts`).

## Contact

**Rayan Reynaldo** · Programmer at Maryhill College, Inc. · Founder of [Bzync cloud](https://bzync.cloud)

[rayanreynaldo@bzync.com](mailto:rayanreynaldo@bzync.com) · [github.com/rvrdev](https://github.com/rvrdev) · [facebook.com/codewithrayan](https://www.facebook.com/codewithrayan)

# omar76901.github.io

Personal portfolio of **Omar Nespoli**: a dark single page with a sky-blue accent and an
"aurora" background, built with **React + Vite + TypeScript** and published on
**GitHub Pages** through GitHub Actions.

🔗 Live: https://omar76901.github.io

## Editing the content

All the texts, projects, interests and the accent colour live in a single file:

```
src/data.ts
```

- `ACCENT`: accent colour used everywhere (default `#6cc8ff`, sky blue; alternatives in the comments).
- `profile`: status line, tagline, rows of the `whoami` terminal, contact texts.
- `allMeteo`, `dockerCourse`: the two featured projects.
- `moreWork`: the "More things I've built" rows (no `href` = private project, no link).
- `approach`: the principles in the *How I work* section.
- `offDuty`: avatar, statement and interests of the *Off duty* section.

In the texts, a part between `*asterisks*` is rendered in serif italics with the accent colour.

Edit that file and open a PR: once merged, the pipeline rebuilds and publishes the site.

## Sections

Single page with a sticky nav and anchors:
**Hero → Selected work → How I work → Off duty → Say hi → Footer**.

## Local development

You need [Node.js](https://nodejs.org) (LTS, 22+).

```bash
npm ci           # install the exact dependencies from package-lock.json
npm run dev      # dev server with hot reload on http://localhost:5173
npm run build    # production build into dist/ (tsc + vite build)
npm run preview  # serve the production build locally
```

## Deploy

Automatic: every `push` to `main` triggers [`deploy.yml`](.github/workflows/deploy.yml),
which builds and publishes `dist/` to GitHub Pages. The deploy job has `needs: build`,
so **if the build fails the site is not released**.

> **One-off setup:** *Settings → Pages → Build and deployment* →
> **Source = GitHub Actions**.

## Quality & security

- **CI on PRs** ([`ci.yml`](.github/workflows/ci.yml)): `npm ci` + `npm audit` +
  `npm run build` on every pull request, so updates that break the build are stopped
  before the merge.
- **CodeQL** ([`codeql.yml`](.github/workflows/codeql.yml)): `security-and-quality`
  static analysis on push/PR and weekly.
- **Dependabot** ([`dependabot.yml`](.github/dependabot.yml)): weekly updates for npm and
  GitHub Actions, with related ecosystems grouped (react, vite).
- **Content Security Policy** injected at build time by [`vite.config.ts`](vite.config.ts):
  everything is `'self'`, no external domains, no `'unsafe-inline'`. Details in
  [SECURITY.md](SECURITY.md).
- **Self-hosted fonts** (`@fontsource`): no requests to Google Fonts, so visitors' IP
  addresses do not reach third parties.
- **Reproducible dependencies**: versions pinned in `package.json` and a committed
  `package-lock.json` (`npm ci` in CI and deploy).

## Stack & assets

- **React 19 + Vite 8 + TypeScript**.
- Fonts: **Space Grotesk** (text), **IBM Plex Mono** (technical details),
  **Instrument Serif** italic (accents), via `@fontsource`, latin subset only.
- Images in `public/`: `avatar.jpg`, `allmeteo-dashboard.jpg`, `og-image.png`
  (1200×630 preview for shared links), `favicon.svg`.

## Structure

```
public/
├─ favicon.svg
├─ avatar.jpg
├─ allmeteo-dashboard.jpg   ← screenshot of the featured project
└─ og-image.png             ← social preview (Open Graph)
src/
├─ data.ts                  ← content + accent (edit here)
├─ App.tsx                  ← composition + theme (--accent)
├─ main.tsx                 ← entry + font imports
├─ index.css                ← all the styles
└─ components/              ← Background, Nav, Hero, Work, Approach, OffDuty,
                               Contact, Footer (+ Emph, Facts)
```

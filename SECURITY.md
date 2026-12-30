# Security Policy

## Supported Versions

This is a personal static site: only the latest version on the `main` branch is
maintained and published.

## Reporting a Vulnerability

If you find a vulnerability (in the site or in its dependency chain), open a
**private Security Advisory** from the *Security → Advisories* tab of the repository,
or an issue without sensitive exploit details.

Please include:

- a description of the problem and its impact;
- the steps to reproduce it;
- the affected versions/commits, if known.

## Security measures in place

- Strict **Content Security Policy** via `<meta>`, injected at build time by
  `vite.config.ts`. Every resource is `'self'`: no external domains and no
  `'unsafe-inline'`.
- **Self-hosted fonts** (`@fontsource`): no requests to CDNs or Google Fonts.
- **Reproducible dependencies**: versions pinned in `package.json` and a committed
  `package-lock.json`, installed with `npm ci`.
- **Dependabot** for security updates of npm packages and GitHub Actions.
- **CodeQL** (`security-and-quality` static analysis) on every push/PR and weekly.
- **`npm audit`** on runtime dependencies in the deploy pipeline.
- **Least privilege** (`contents: read`) in the GitHub Actions workflows.
- **HTTPS enforced** by GitHub Pages.

> Note: GitHub Pages does not allow custom HTTP headers
> (e.g. `X-Frame-Options`, `Strict-Transport-Security`). Client-side protections
> are therefore applied through `<meta>` tags where possible.

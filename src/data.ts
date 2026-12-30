// ──────────────────────────────────────────────────────────────
//  All the portfolio content lives here: edit only this file to
//  change texts, projects, interests and links.
//  In the texts, a part between *asterisks* is rendered in serif
//  italics with the accent colour (see components/Emph.tsx).
// ──────────────────────────────────────────────────────────────

// Accent colour used everywhere (links, buttons, numbers, orbit, aurora).
// Alternatives tried in the mockup: #4fb3ff (more saturated), #8fd8ff (lighter), #5ad1e6 (cyan).
export const ACCENT = '#6cc8ff' // sky blue

export const profile = {
  fullName: 'Omar Nespoli',
  github: 'https://github.com/Omar76901',
  githubLabel: 'github.com/Omar76901',

  // Hero
  statusLine: 'backend developer · Sorint.lab · Italy',
  tagline: 'I build backend systems that are *honest* about how they fail.',
  whoami: [
    { k: 'role', v: 'backend developer' },
    { k: 'stack', v: 'Go · Java/Micronaut · Python' },
    { k: 'runs on', v: 'Kubernetes · Docker · Linux' },
    { k: 'cares', v: 'identity · observability · security' },
    { k: 'building', v: 'allMeteo', c: '// 12 models, 1 forecast' },
    { k: 'off-duty', v: 'neutron stars, flight decks, vinyl' },
  ] as { k: string; v: string; c?: string }[],

  // Contacts (GitHub only for now)
  contactTitle: "Let's build something *solid.*",
  contactText:
    'Always happy to talk distributed systems, identity, self-hosting, or why ' +
    'your forecast was wrong yesterday. The best place to find me is GitHub.',
}

export type Fact = { b: string; small: string }
export type LinkBtn = { label: string; href: string; primary?: boolean }

// ── Featured projects ────────────────────────────────────────────

export const allMeteo = {
  title: 'allMeteo',
  meta: '2026 · open source',
  lede: 'One forecast you can trust, built from many.',
  problem:
    "Every weather app shows one model's opinion and hides how uncertain it is. " +
    'Models disagree, especially a few days out or in the mountains.',
  approach:
    'Ask up to 12 models at once (ECMWF, ICON, GFS, MET Norway plus the regional ' +
    '1–3 km model for your area), merge them with a weighted median, and *show* the ' +
    'disagreement instead of hiding it.',
  consensus: [
    { model: 'ECMWF', value: '12.6°' },
    { model: 'ICON', value: '13.0°' },
    { model: 'GFS', value: '11.0°' },
    { model: 'MET', value: '12.9°' },
    { model: 'ICON-2I', value: '12.8°' },
  ],
  result: { value: '12.8°', spread: '±1.0°' },
  facts: [
    { b: '12', small: 'weather models' },
    { b: '0', small: 'API keys, ads, trackers' },
    { b: '3-stage', small: 'CI with secret & vuln scans' },
    { b: 'PWA', small: 'installable, works offline' },
  ] as Fact[],
  tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'Recharts', 'Leaflet', 'Workbox', 'Vitest', 'Docker'],
  image: '/allmeteo-dashboard.jpg',
  imageAlt:
    'allMeteo in dark theme: rainy night landscape with the current conditions, how much ' +
    'the models agree, and a 48-hour chart with the range between sources',
  caption: ['allmeteo · dark theme', 'PWA · offline-ready'],
  links: [
    { label: 'open the live app ↗', href: 'https://omar76901.github.io/all-meteo/', primary: true },
    { label: 'source ↗', href: 'https://github.com/Omar76901/all-meteo' },
    { label: 'how the consensus works ↗', href: 'https://github.com/Omar76901/all-meteo/blob/master/docs/consensus.md' },
  ] as LinkBtn[],
}

export const dockerCourse = {
  title: 'Docker, from zero to hero',
  lede: 'A hands-on course that makes containers click for high-school students.',
  idea:
    'No slides full of theory: every level is something you run, break and fix. It starts ' +
    'with a single container and ends with a CI pipeline that builds and scans images on every push.',
  hook:
    'Each level ends with a final mission and unlocks a badge, the intro is an interactive site ' +
    'with quizzes, and the bonus level is a Minecraft server running in Docker, because that is ' +
    "how you get a classroom's attention.",
  facts: [
    { b: '10', small: 'progressive levels' },
    { b: '+1', small: 'Minecraft bonus' },
    { b: '12', small: 'badges to unlock' },
    { b: 'CC BY-NC', small: 'free to reuse' },
  ] as Fact[],
  tags: ['Docker', 'Compose', 'PostgreSQL', 'Flask', 'Go', 'Trivy', 'GitHub Actions'],
  language: 'course in Italian',
  href: 'https://github.com/Omar76901/Docker-Introduction',
  levels: [
    'Theory & setup',
    'Hello, container',
    'Ubuntu & bash',
    'Web server',
    'Databases',
    'Networking',
    'Multi-stage builds',
    'Secrets & env',
    'docker init',
    'Security scan',
    'GitHub Actions',
  ],
  bonus: { title: 'Bonus: Minecraft server', note: 'compose + .env' },
}

// ── Other projects (rows). No href = private repo, no link. ──

export type WorkRow = {
  title: string
  description: string
  meta: string
  href?: string
}

export const moreWork: WorkRow[] = [
  {
    title: 'Homelab, as code',
    description:
      'Every service is a Docker Compose stack in Git, deployed GitOps-style. Recursive DNS ' +
      'with DNSSEC, one reverse proxy as the single entry point, Prometheus and Grafana watching all of it.',
    meta: 'write-up soon',
  },
  {
    title: 'Claudio, a self-hosted AI assistant',
    description:
      'A personal agent living on a VM in the homelab: chat interface, long-term memory in an ' +
      'Obsidian vault, least-privilege GitHub access that can only open PRs.',
    meta: 'private',
  },
  {
    title: 'News bot for Discord',
    description:
      'Python service that turns RSS feeds into Discord posts. Containerised, CI/CD on a ' +
      'self-hosted runner with Trivy scans and Dependabot.',
    meta: 'private',
  },
  {
    title: 'This site',
    description:
      'Static React + Vite, strict Content Security Policy, self-hosted fonts, zero third-party ' +
      'requests. CodeQL and Dependabot on every change.',
    meta: 'source ↗',
    href: 'https://github.com/Omar76901/omar76901.github.io',
  },
]

// ── How I work ───────────────────────────────────────────────────

export const approach = {
  intro:
    'I like systems you can *reason about*: clean APIs, boring infrastructure, and no surprises at 3\u00a0a.m.',
  principles: [
    {
      title: 'Failure modes first',
      text:
        'Timeouts, retries, expiring tokens, the upstream that answers 200 OK with garbage. ' +
        'I design for those before the happy path.',
    },
    {
      title: 'Observable by default',
      text:
        "If I can't see it, I can't fix it. Structured logs with real stack traces, metrics, " +
        'and a request ID that follows the call end to end.',
    },
    {
      title: 'Security that actually ships',
      text:
        'Least privilege, pinned dependencies, scanning in CI, strict CSP. Pragmatic and ' +
        'iterative: close the gap, then the next one.',
    },
  ],
}

// ── Off duty ─────────────────────────────────────────────────────

export const offDuty = {
  avatar: '/avatar.jpg',
  caption: ['Omar Nespoli', '@sorintlab · Italy'],
  statement: 'From neutron stars to microservices, I just like understanding *how things work.*',
  interests: [
    { title: 'Astrophysics & nuclear physics', text: 'Neutron stars, reactor engineering, and why things go critical.' },
    { title: 'Commercial aviation', text: 'Where automation ends and the pilot decides: FMS, autoland, the human loop.' },
    { title: 'Photography', text: 'Sony α6700, mostly whatever the light is doing.' },
    { title: 'Vinyl & coffee', text: 'Analog sound, good beans, slow mornings.' },
    { title: '3D printing', text: 'An Ender 3 Pro and a growing pile of PLA prototypes.' },
    { title: 'Gaming', text: 'A good controller is still the best way to switch off after a day of debugging.' },
  ],
}

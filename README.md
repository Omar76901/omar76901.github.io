# omar76901.github.io

Portfolio personale di **Omar Nespoli**: single-page scura con accento azzurro e sfondo
"aurora", costruita con **React + Vite + TypeScript** e pubblicata su **GitHub Pages**
tramite GitHub Actions.

🔗 Live: https://omar76901.github.io

## Personalizzare i contenuti

Tutti i testi, i progetti, gli interessi e l'accento colore sono in un unico file:

```
src/data.ts
```

- `ACCENT`: colore d'accento usato ovunque (default `#6cc8ff` azzurro; alternative nei commenti).
- `profile`: status line, tagline, righe del terminale `whoami`, testi dei contatti.
- `allMeteo`, `dockerCourse`: i due progetti in evidenza.
- `moreWork`: le righe "More things I've built" (senza `href` = progetto privato, niente link).
- `approach`: i principi della sezione *How I work*.
- `offDuty`: avatar, frase e interessi della sezione *Off duty*.

Nei testi, una parte tra `*asterischi*` viene resa in corsivo serif con il colore d'accento.

Modifica quel file e fai push: la pipeline ricostruisce e pubblica il sito da sola.

## Sezioni

Pagina singola con nav sticky e ancore:
**Hero → Selected work → How I work → Off duty → Say hi → Footer**.

## Sviluppo in locale

Serve [Node.js](https://nodejs.org) (LTS, 22+).

```bash
npm ci           # installa le dipendenze esatte dal package-lock.json
npm run dev      # dev server con hot-reload su http://localhost:5173
npm run build    # build di produzione in dist/ (tsc + vite build)
npm run preview  # serve la build di produzione in locale
```

## Deploy

Automatico: ogni `push` su `main` attiva [`deploy.yml`](.github/workflows/deploy.yml),
che builda e pubblica `dist/` su GitHub Pages. Il job di deploy ha `needs: build`,
quindi **se la build fallisce il sito non viene rilasciato**.

> **Configurazione una tantum:** *Settings → Pages → Build and deployment* →
> **Source = GitHub Actions**.

## Qualità & sicurezza

- **CI sulle PR** ([`ci.yml`](.github/workflows/ci.yml)): `npm ci` + `npm audit` +
  `npm run build` su ogni pull request, così gli aggiornamenti che rompono il build
  vengono bloccati prima del merge.
- **CodeQL** ([`codeql.yml`](.github/workflows/codeql.yml)): analisi statica
  `security-and-quality` su push/PR e settimanale.
- **Dependabot** ([`dependabot.yml`](.github/dependabot.yml)): aggiornamenti settimanali
  per npm e GitHub Actions, con ecosistemi correlati raggruppati (react, vite).
- **Content Security Policy** iniettata in build da [`vite.config.ts`](vite.config.ts):
  tutto `'self'`, nessun dominio esterno, niente `'unsafe-inline'`. Dettagli in
  [SECURITY.md](SECURITY.md).
- **Font self-hostati** (`@fontsource`): nessuna richiesta a Google Fonts, quindi l'IP
  dei visitatori non esce verso terze parti.
- **Dipendenze riproducibili**: versioni pinnate in `package.json` e `package-lock.json`
  committato (`npm ci` in CI e deploy).

## Stack & asset

- **React 19 + Vite 8 + TypeScript**.
- Font: **Space Grotesk** (testo), **IBM Plex Mono** (dettagli tecnici),
  **Instrument Serif** corsivo (accenti), via `@fontsource`, solo subset latin.
- Immagini in `public/`: `avatar.jpg`, `allmeteo-dashboard.jpg`, `og-image.png`
  (anteprima 1200×630 per i link condivisi), `favicon.svg`.

## Struttura

```
public/
├─ favicon.svg
├─ avatar.jpg
├─ allmeteo-dashboard.jpg   ← screenshot del progetto in evidenza
└─ og-image.png             ← anteprima social (Open Graph)
src/
├─ data.ts                  ← contenuti + accento (modifica qui)
├─ App.tsx                  ← composizione + tema (--accent)
├─ main.tsx                 ← entry + import dei font
├─ index.css                ← tutti gli stili
└─ components/              ← Background, Nav, Hero, Work, Approach, OffDuty,
                               Contact, Footer (+ Emph, Facts)
```

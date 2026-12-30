import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Content Security Policy, injected ONLY in the production build:
// in dev Vite adds styles as inline <style> and a strict CSP would
// block them. Everything is same-origin (self-hosted fonts, no CDN),
// so no 'unsafe-inline' and no external domains.
// frame-ancestors / X-Frame-Options cannot be set via <meta>
// on GitHub Pages (they need HTTP headers).
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

function cspInBuild(): Plugin {
  return {
    name: 'csp-in-build',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html.replace(
          '<!-- CSP (injected at build time by vite.config.ts) -->',
          `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
        ),
    },
  }
}

// User site (omar76901.github.io) is served from the domain root,
// so the base path is '/'. For a project site it would be '/repo-name/'.
export default defineConfig({
  base: '/',
  plugins: [react(), cspInBuild()],
})

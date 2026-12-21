import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Content Security Policy, iniettata SOLO nella build di produzione:
// in dev Vite inserisce gli stili come <style> inline e una CSP stretta
// li bloccherebbe. Tutto è same-origin (font self-hostati, nessuna CDN),
// quindi niente 'unsafe-inline' e nessun dominio esterno.
// frame-ancestors / X-Frame-Options non sono impostabili via <meta>
// su GitHub Pages (richiedono header HTTP).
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
          '<!-- CSP (iniettata in build da vite.config.ts) -->',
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

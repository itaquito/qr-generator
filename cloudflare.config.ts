import { defineConfig } from 'cf/config';

// Assets-only Worker: no Worker script runs. `cf deploy ./build` uploads the
// prerendered SvelteKit output and Cloudflare serves it straight from its edge.
// Response headers (caching, security) live in `static/_headers`.
export default defineConfig({
  worker: {
    name: 'qr-generator',
    compatibilityDate: '2026-12-01',
    assets: {
      // `/wifi` is served from `wifi.html`.
      htmlHandling: 'auto-trailing-slash',
      // Unknown URLs get `404.html` with a 404 status.
      notFoundHandling: '404-page',
    },
  },
});

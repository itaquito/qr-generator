import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      // Every route is prerendered to static HTML. `404.html` is a client-side
      // shell served by Cloudflare for unknown URLs (see cloudflare.config.ts).
      adapter: adapter({ fallback: '404.html' }),
      // Inline all CSS into the HTML so there is no render-blocking stylesheet request.
      inlineStyleThreshold: Infinity,
    }),
  ],
  test: {
    include: ['src/**/*.test.ts'],
  },
});

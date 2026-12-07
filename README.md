# QR Generator

A QR generator that is free, simple, no ads, no trackers, open source and everything runs on your browser.

Made with [SvelteKit](https://svelte.dev/docs/kit) as a fully prerendered static site, deployed as an assets-only [Cloudflare Worker](https://developers.cloudflare.com/workers/static-assets/). It works offline once visited.

Visit it live at: https://qr.itaqui.to/

## Development

1. Make sure you have Node and NPM installed, preferably the latest LTS.
2. Clone the repository
3. Install the dependencies with `npm install`
4. Start the dev server with `npm run dev`

| Script            | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Start the dev server                             |
| `npm run build`   | Build the static site into `build/`              |
| `npm run preview` | Serve the production build locally               |
| `npm run check`   | Type-check the app and the service worker        |
| `npm run format`  | Check formatting (`format:fix` to apply it)      |
| `npm run deploy`  | Build and deploy to Cloudflare with the `cf` CLI |

## Contribute

All the contributions are welcome! Make a fork, do your changes and open a pull request.

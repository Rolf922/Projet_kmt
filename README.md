# KMT Center website

Bilingual information website for KMT Center, built with Astro, semantic HTML,
custom CSS, and minimal native JavaScript.

## Development

```bash
nvm use
npm install
npm run dev
```

The project requires Node.js 22.12 or newer and is pinned to the available
Node.js 24 runtime through `.nvmrc`.

The local site is available at the URL printed by Astro.

## Quality checks

```bash
npm run check
npm run build
```

Deployment will be available through `npm run deploy` after the Cloudflare
account and production domain are configured.

## Docker

Docker is optional. It builds the static site with Node.js and serves the result
with NGINX on port 8080.

```bash
docker build -t kmt-center:local .
docker run --rm -p 8080:8080 --name kmt-center kmt-center:local
```

Then open `http://localhost:8080`.

The equivalent Compose workflow is:

```bash
docker compose up --build
docker compose down
```

The current container is intentionally static. It must be redesigned when
student authentication or other server-rendered Astro routes are introduced.

## Project map

- `src/components/`: reusable layout, sections, UI, and contact components.
- `src/config/`: routes, public contact details, and disabled payment configuration.
- `src/data/`: validated business content such as levels and prices.
- `src/i18n/`: language dictionaries and localized URL helpers.
- `src/pages/`: German and French file-based routes.
- `src/styles/`: design tokens and global responsive rules.
- `docs/`: architecture and decision records.

See [`docs/architecture.md`](docs/architecture.md) for the phased technical plan.

## Important status

This commit establishes the architecture and a compilable content skeleton. It is
not yet the final pixel-accurate implementation of the approved Figma design.

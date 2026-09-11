# ADR 002: Optional Docker image for the static site

- Status: accepted
- Date: 2026-09-11

## Context

The initial KMT Center site is generated as static files and is intended to be
deployable directly to Cloudflare. A reproducible container is still useful for
local validation, CI, demonstrations, and a possible future deployment to a VPS
or container platform.

## Decision

Use a multi-stage Docker build:

1. Node.js 24 installs the locked dependencies and runs the Astro build.
2. NGINX serves only the generated `dist/` directory on port 8080.

Docker remains optional for day-to-day development and is not required for the
current Cloudflare deployment path.

## Consequences

- The runtime image does not contain Node.js, source files, or development dependencies.
- Local and CI builds use the same Node.js major version as the project.
- NGINX provides predictable static routing, caching, compression, and a health check.
- When authenticated server-rendered pages are introduced, this image must be reviewed;
  the static NGINX runtime will not execute Astro server code.


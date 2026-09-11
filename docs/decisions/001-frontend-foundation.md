# ADR 001: Astro with native browser technologies

- Status: accepted
- Date: 2026-09-11

## Context

KMT Center currently needs a bilingual informational website. Student accounts and
manual Mobile Money payment tracking are planned, but are not part of the first
release.

## Decision

Use Astro as a lightweight build and component layer. Use semantic HTML, custom
CSS, and native JavaScript in the browser. Do not introduce React for the initial
site. Keep the initial output static and deployable as static assets.

## Consequences

- Shared headers, footers, course cards, translations, and layouts avoid copied HTML.
- The initial site remains fast and inexpensive to host.
- Server rendering can be enabled only when forms or authenticated pages require it.
- Authentication and database access remain a separate, security-reviewed phase.
- A small build step is required, so this is not a collection of directly opened HTML files.


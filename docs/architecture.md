# KMT Center — Architecture

## Goals

- Deliver a fast, accessible, SEO-friendly information site.
- Serve German at `/`, French at `/fr/`, and English at `/en/`.
- Keep course facts, prices, and translations out of duplicated page markup.
- Preserve the approved Figma structure while improving its known usability issues.
- Leave clean extension points for secure forms, manual Mobile Money verification, and student accounts.

## Current architecture

The first release is a static Astro site. Astro is used for file-based routing,
component reuse, typed data, multilingual content, and the production build. The
browser receives semantic HTML, custom CSS, and only the native JavaScript needed
for interactions.

German is the default language and uses the root routes. French pages use the
`/fr/` prefix, and English pages use the `/en/` prefix. Navigation, metadata,
course information, calls to action, contact options, legal-page links, and error
messages must be available in all three languages. Shared business facts such as
prices, durations, and course levels must remain centralized rather than copied
into each translated page.

No React runtime, database, authentication service, or payment API is included in
the first release.

An optional multi-stage Docker image builds the Astro project with Node.js and
serves the static result with NGINX. Docker is useful for reproducibility and
alternative hosting, but it is not required for direct Cloudflare deployment.

## Boundaries

| Area             | Initial implementation                            | Later extension                           |
| ---------------- | ------------------------------------------------- | ----------------------------------------- |
| Public pages     | Static Astro pages in German, French, and English | Remain static where possible              |
| Course catalogue | Typed local data                                  | Optional admin-managed data               |
| Contact          | `mailto`, WhatsApp, static forms                  | Server action + Resend + Turnstile        |
| Mobile Money     | Disabled configuration                            | Instructions + manual verification        |
| Student account  | Not implemented                                   | Supabase Auth                             |
| Student data     | Not stored                                        | Supabase PostgreSQL with RLS              |
| Admin            | Not implemented                                   | Restricted payment/enrolment dashboard    |
| Container        | Static NGINX image                                | Reassess when SSR/authentication is added |

## Payment state model

When manual Mobile Money support is introduced, a click must never count as a
successful payment. The minimum state flow is:

`instructions_shown -> submitted -> pending_verification -> verified | rejected`

Only an authorized KMT administrator may move a payment to `verified`.

## Planned database entities

- `profiles`: student information linked to the authentication user ID.
- `courses`: level, duration, price, and publication status.
- `enrollments`: relationship between a student and a course.
- `payments`: provider, amount, external reference, and verification status.

Every exposed table must use least-privilege grants and Row Level Security. Secret
or service-role keys must never be included in browser code.

## Content still required

- Confirmed Orange Money and MTN Mobile Money beneficiary details.
- Payment verification workflow and responsible KMT roles.
- Exact exams, preparation-course prices, dates, and schedules.
- Official social-media profile URLs.
- Legally reviewed business identity, legal notice, and privacy policy.
- Authentic student testimonials with publication consent.

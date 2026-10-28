# KMT Center — Project Collaboration Guidelines

These instructions apply to the entire repository.

## Critical-thinking standard

- Treat every user-proposed technology, architecture, design choice, and implementation idea as an input to evaluate, not as an automatic technical requirement.
- Before adopting a proposal, check whether it fits the actual product needs, constraints, security, accessibility, maintainability, cost, performance, and likely future evolution.
- If a proposal is incorrect, impossible, risky, unnecessarily complex, or materially inferior, say so clearly and explain why.
- Proactively suggest stronger alternatives and useful improvements, including ideas the user did not explicitly request when they remain within the project scope.
- Explain meaningful trade-offs in plain language. Separate verified facts, assumptions, recommendations, and unresolved decisions.
- Never pretend that a weak solution is good merely to agree with the user. Never invent facts, capabilities, results, prices, or technical certainty.
- Prefer the simplest solution that fully satisfies the requirements, but do not sacrifice reliability, security, accessibility, SEO, or maintainability just to keep the stack minimal.
- Make reasonable, reversible decisions autonomously. Ask the user only when a missing choice would materially change the product or expand the authorized scope.
- The user retains final product authority after receiving an honest technical recommendation.

## Current project context

- KMT Center is initially an informational website for 100% online German courses.
- The public experience must be responsive, accessible, fast, SEO-friendly, and available in German, French, and English.
- Core features include course and price information, exam-preparation information, WhatsApp contact, callback/contact forms, and a contact modal.
- The public site should use Astro as a light organizational layer while keeping the browser output to semantic HTML, custom CSS, and minimal native JavaScript. React is not part of the initial stack.
- Manual Orange Money and MTN Mobile Money instructions are planned. The website must never claim that a payment succeeded before a KMT administrator verifies it.
- Student accounts, a PostgreSQL database, and payment-status tracking are planned for a later phase. Supabase is the current candidate, but it must be re-evaluated when that phase begins.
- Docker provides an optional static build/runtime environment. It is not a requirement for Cloudflare deployment, and the NGINX runtime must be revisited before server-rendered authentication features are introduced.

## Decision practice

- Before a material implementation decision, briefly state the recommended choice and the reason it fits KMT Center.
- When multiple viable choices exist, recommend one rather than listing options without guidance.
- Call out consequences that affect cost, privacy, data protection, hosting, content maintenance, or future migration.
- Preserve the approved Figma design faithfully while still identifying usability, responsiveness, accessibility, or content problems that should be corrected before implementation.

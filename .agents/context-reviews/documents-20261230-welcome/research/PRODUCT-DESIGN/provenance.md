# PRODUCT-DESIGN research provenance

## Scope

This document records the evidence used to write
`originals/PRODUCT-DESIGN/PRODUCT-DESIGN.md`. It does not add product policy or
approved concept decisions.

## Direct repository evidence

- `AGENTS.md`
  - Minimal is the consumer app.
  - React, TypeScript, Vite, TanStack Router, and hash routes are used.
  - The app has no component library.
  - Route modules own loading and navigation.
- `README.md`
  - The app is a starter with placeholder start/about pages and a seed-backed
    activity example.
  - Hash-route conventions and not-found behavior are documented.
  - Nested routes may include section fragments.
- `src/app/router.tsx`
  - Registered routes are `/`, `/about`, and `/activity`.
- `src/app/root-route.tsx`
  - The root route renders an outlet and registers a not-found component.
- `src/app/not-found-route-page/index.tsx`
  - Browser Back and start-page navigation implement the not-found fallback.
- `src/app/not-found-page/index.tsx`
  - The fallback includes a prototype warning, Back, and optional feedback-link
    content.
- `src/routes/home/home-page/index.tsx`
  - Contains explicit placeholder landing-screen copy.
- `src/routes/home/home-route-page/index.tsx`
  - Shows the home page linking to `/about`.
- `src/routes/about/about-page/index.tsx`
  - Contains explicit placeholder sub-page copy.
- `src/routes/about/about-route-page/index.tsx`
  - Shows the about page linking back to `/`.
- `src/routes/activity/route.tsx`
  - Registers `/activity` with a local loader and exported start-page metadata.
- `src/routes/activity/loader.ts`
  - Imports local JSON and derives `itemCount`; no network or mutation occurs.
- `src/routes/activity/activity-page/index.tsx`
  - Renders the seed title, description, count, and item list.
- `src/routes/activity/activity-page/styles.module.css`
  - Constrains the activity page to `min(100% - 2rem, 64rem)`, centers it, and
    adds `2rem` block padding.
- `src/data/seeds/activity.json`
  - Contains placeholder title, description, and item text.
- `package.json`
  - Confirms the React, TanStack, Vite, Vitest, and build dependencies.

## Setup and template evidence

- `.agents/context-reviews/documents-20261230-welcome/templates/PRODUCT-DESIGN.md`
  - Supplied the product-document structure, evidence standard, and bounded
    `proposed-default` text.
- `.agents/context-reviews/documents-20261230-welcome/templates/SKILL.md`
  - Confirmed that the shared templates are not approved consumer policy.
- `.agents/context-reviews/documents-20261230-welcome/sources.json`
  - Records a skipped product intake and no registered evidence sources.
- `.agents/context-reviews/documents-20261230-welcome/restrictions.md`
  - Limits repository research to the consumer checkout and preserves explicit
    skips and exclusions.

## Missing or unavailable evidence

- No product users, jobs, priorities, or canonical concept decisions were
  supplied.
- The declared design-system documentation is inaccessible with `EACCES`.
- Design-system package, repository, tokens, MCP/CLI, and product sources were
  skipped.
- No approved browser, assistive-technology, language, theme, or prototype
  fidelity requirements are registered.
- No approved test scenarios or externally visible-action authorization were
  supplied.

## Evidence classification

- Repository findings are code-inspected evidence of starter behavior.
- Template text is retained as bounded proposal language only.
- Placeholder copy and seed content are not approved product requirements.
- Absence of persistence or request code in the inspected route is not proof
  that every future route is local or non-persisted.
- Approval of the output or a proposal does not make it an approved product rule.


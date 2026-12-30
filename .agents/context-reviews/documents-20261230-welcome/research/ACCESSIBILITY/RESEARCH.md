# Accessibility Research Record

## Scope

This bounded repository research produced
`originals/ACCESSIBILITY/ACCESSIBILITY.md`. It used only the completed context
run inputs and consumer checkout sources authorized by the frozen restrictions.
No external product sources were used, no browser or AT check was performed,
and no app or configuration behavior was changed.

The research followed the source ownership in
`.agents/context-reviews/documents-20261230-welcome/templates/ACCESSIBILITY.md`
and preserved the separation between product, repository and design-system
evidence.

## Source register

### Setup and restrictions

- `.agents/context-reviews/documents-20261230-welcome/sources.json`
  - Source registry version: `2`
  - `intake.product`: skipped
  - `intake.design-system-docs`: answered with
    `/Users/mabelxian/Documents/CC documents/DESIGN.md`
  - External design-system documentation status: unavailable due `EACCES`
  - Design-system package, design-system repository, tokens and MCP/CLI:
    skipped
  - Source list: empty
- `.agents/context-reviews/documents-20261230-welcome/restrictions.md`
  - Restricted research to the consumer checkout.
  - Forbidden private-repository access, credential/secrets inspection,
    symlink escape, dependency installation and app mutation.
  - Browser setup was deferred and no MCP/CLI setup was authorized.
- `.agents/context-reviews/documents-20261230-welcome/templates/ACCESSIBILITY.md`
  - Document structure and ownership template used for the authored result.

### Repository sources

- `README.md`
  - Identifies Minimal as React, TypeScript, Vite and TanStack Router.
  - States there is no component library.
  - Explains hash-based routes and the missing-page behavior.
  - States that `accessibility.json` is for Replica's own CI, is not used by
    this prototype and that no accessibility scan workflow runs.
- `package.json`
  - Version/identity: `replica-starter` `0.0.0`
  - Declares React 19.3.0, TanStack Router 1.170.41, Vite 8.3.4 and Node engine
    `^24.15.0 || ^26.0.0`.
  - Declares Vitest, Testing Library and jsdom dev dependencies.
  - Has no axe, pa11y, Lighthouse or other accessibility validator script.
- `accessibility.json`
  - Lists `/`, `/#/about` and `/#/activity`.
  - Lists no route exceptions.
- `src/app/router.test.tsx`
  - Tests route navigation and not-found behavior.
  - Uses Testing Library role/name queries in jsdom.
- `src/routes/home/home-page/index.tsx`
  - Uses `<main>` and `<h1>`.
- `src/routes/about/about-page/index.tsx`
  - Uses `<main>` and `<h1>`.
- `src/routes/activity/activity-page/index.tsx`
  - Uses `<main>`, `<h1>`, an `aria-labelledby` section, a heading and a list.
- `src/app/not-found-page/index.tsx`
  - Uses native `<a>` and `<button>` elements.
  - Marks a decorative SVG `aria-hidden="true"`.
- `src/app/not-found-page/styles.module.css`
  - Uses system `CanvasText`, `Canvas`, `ButtonText`, `ButtonFace` and
    `LinkText` values.
  - Adds `:focus-visible` outlines for the native link and button.
- `src/app/not-found-route-page/index.tsx`
  - Connects unknown-route state to back/start behavior.
- `src/app/router.tsx`
  - Defines `/`, `/about` and the `/activity` route.

No external design-system, product or MCP evidence was available.

## Findings

### Environment and policy

No supported browser, assistive-technology, language or product policy matrix
was established. The design-system source was inaccessible, and product intake
was skipped. The repository cannot support a claim of specific environmental
coverage.

### Critical flows

The starter establishes three navigation/reading flows and one recovery flow:

- start page to about and back;
- activity content and seeded-item reading;
- unknown route recovery;
- section-fragment behavior.

No acceptance outcome or product-specific exception is declared for these
flows.

### Automated evidence

The package does not declare an accessibility validator or scan command.
Testing Library role queries are present in route tests, but they run in jsdom
and do not substitute for real rendered or AT evidence. The repository README
explicitly disclaims the accessibility workflow for this prototype.

### Manual evidence

No AT procedure, escalation owner or result was provided. No manual check should
be represented as performed.

## Limits

- No browser was launched and no route was rendered for this research.
- No live accessibility tree or screen-reader announcement was inspected.
- No contrast measurement was performed.
- No keyboard-only or real assistive-technology operation was performed.
- No source or runtime testing was added or changed.

These checks remain manual or untested according to the frozen setup
restrictions.

# Accessibility

This document records product-specific accessibility requirements and evidence
for Minimal. It is not a WCAG conformance claim or a substitute for the shared
accessibility audit procedure. Component semantics, focus APIs and design-token
constraints belong to `DESIGN-SYSTEM.md`; generic WCAG criteria remain in the
repository's accessibility-audit skill.

## Supported environments and policy

- **Declared browser or assistive-technology matrix:** Not established.
  Repository sources do not declare supported browsers, screen readers, switch
  devices, browser zoom levels or assistive technologies.
- **Languages and locale behavior:** No product language or localization policy
  is declared.
- **Themes:** No theme policy is declared. A theme requirement must not be
  inferred from CSS use of system colors. When theme requirements exist, link
  them to `PRODUCT-DESIGN.md` rather than maintaining a second theme policy.
- **Product policy:** Product and design-system source intake is empty. The
  saved Welcome setup form skipped product and external design-system sources.
  The named design-system document was inaccessible with `EACCES`, so it is
  not treated as evidence.
- **WCAG policy:** Product preferences cannot waive applicable WCAG criteria.
  Applicable criteria remain unreviewed until a scope, environment and
  evidence source are established.

Coverage gaps are unknown, not passes. Do not report a browser or AT as
supported until the consumer supplies an explicit matrix.

## Critical tasks and acceptance evidence

Shared critical scenario and viewport ownership remains in `PRODUCT-DESIGN.md`
and `RESPONSIVE-DESIGN.md`. Minimal's repository sources establish these starter
routes and recovery patterns:

1. **Open the start route and follow navigation.** The start page links to
   `/about`, and `/about` links back to `/`.
2. **Open seeded activity data.** `/activity` presents a heading, item count and
   semantic list structure.
3. **Recover from an unknown route.** An unknown route displays the missing-page
   state and provides either feedback plus back actions or a primary back action
   and a go-to-start link, according to the configured feedback URL.
4. **Use a section fragment.** Hash fragments such as `#contents` identify
   sections on the start page rather than creating missing routes.

No product-specific acceptance evidence or documented exception is declared.
Potential repository evidence includes route and interaction tests in
`src/app/router.test.tsx`, but passing tests are not proof of rendered
accessibility, keyboard operation or AT usability.

Before future acceptance, define each task's target outcome, keyboard path,
focus behavior, announcement or state expectation and supported environment.
Any defect or documented exception must preserve its source and version
identity.

## Automated and rendered evidence

### Repository configuration

- `accessibility.json` declares `/`, `/#/about` and `/#/activity` as routes for
  Replica's own CI scan, and has an empty `exceptions` array. It does not itself
  enable a scan in this repository.
- `README.md` explicitly states that the prototype does not use the
  configuration and that the workflow runs no accessibility scan.
- `package.json` has no accessibility scanner or explicit accessibility test
  command. Vitest, Testing Library and jsdom support unit and DOM behavior tests,
  but no automated accessibility assertion is declared.
- Existing Vitest tests exercise route navigation and not-found recovery. They
  do not establish rendered contrast, focus order, accessibility-tree names,
  announcements or WCAG conformance.

The repository validation commands are:

- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run format:check`
- `npm run check:starter`

These commands are general repository checks, not automated accessibility
evidence unless a future validator is explicitly added and documented.

### Rendered browser evidence

No active `.agents/context/BROWSER-VALIDATION.md` exists, and no concrete
browser check capability or Playwright binding was established by the saved
intake. Browser, keyboard, focus, accessibility-tree and rendered-contrast
checks are therefore untested, not passed. Token lint or computed source does
not prove rendered contrast or AT usability.

Future rendered checks must follow `BROWSER-VALIDATION.md` and the browser
validation workflow. Where a browser capability is unavailable, leave the
affected check manual or untested.

## Manual procedures and escalation

No authorized assistive-technology procedure or human ownership is declared.
The repository therefore has no approved statement that a screen reader,
keyboard-only workflow or other manual AT check occurred.

When a consumer later supplies procedures, record:

- the device, browser and AT combination;
- the task and exact start state;
- expected keyboard and focus outcomes;
- expected names, roles and announcements;
- evidence handling and redaction boundaries;
- who owns escalation and known-defect decisions.

Do not perform or infer authentication instructions, real-side-effect testing or
manual checks from setup. Safe data and redaction boundaries belong to shared
repository or browser context where they are established, not in this document
as fictional policy.

## Representative repository patterns

The starter uses native elements and explicit heading structure:

- `src/routes/home/home-page/index.tsx` uses `<main>` and `<h1>`.
- `src/routes/about/about-page/index.tsx` uses `<main>` and `<h1>`.
- `src/routes/activity/activity-page/index.tsx` uses `<main>`, `<h1>`, a named
  `<section>` and `<h2>/<h3>` heading structure.
- `src/app/not-found-page/index.tsx` uses a native link and button with an
  decorative icon marked `aria-hidden="true"`.
- `src/app/not-found-page/styles.module.css` defines `:focus-visible` focus
  outlines for the native link and button.

These observations describe source patterns only. They do not verify the
rendered accessibility tree, contrast, focus behavior or AT output.

## Known gaps and limitations

- Supported browser, AT and language coverage are unknown.
- Product-specific tasks, acceptance evidence and exceptions are unknown.
- Design-system and token constraints are unavailable.
- No repository accessibility validator or CI scan is active.
- No browser or AT evidence was collected for this document.
- No manual ownership or escalation owner is declared.

# Design-system context

## Evidence status

The authorized design-system documentation source
`/Users/mabelxian/Documents/CC documents/DESIGN.md` was not accessible to
this run. Do not substitute a public design-system, inferred product policy or
another private repository for it. The saved registry marks package,
repository-design-system, token and MCP/CLI sources as skipped. This document
therefore distinguishes repository-observed implementation evidence from
approved design-system guidance.

When a task requires a documented component API, token value, theme contract or
accessibility behavior that is not established below, stop and state the
design-system lookup is missing. Task-time verification against an accessible
copy of `DESIGN.md` or an explicitly authorized, runtime-available source is
required.

## Defaults

Minimal has no component library. The repository dependencies establish React
`19.3.0`, React DOM `19.3.0`, TanStack Router `1.170.41`, Vite `8.3.4` and
TypeScript `6.0.2` for the starter. These versions do not imply a design-system
component or token API. See `package.json`.

Use native semantic HTML and CSS Modules for local implementation unless an
authorized design-system source or a future approved `DESIGN-SYSTEM.md`
replacement names a different supported primitive. The repository convention
requires route modules to own loading and navigation and presentation pages to
render typed props without importing the router. It also keeps components in
kebab-case directories with colocated types and styles. See `AGENTS.md`.

Supported route imports and structure are repository conventions, not external
design-system evidence:

- Route registration uses TanStack `createRoute`, `createRouter` and hash/history
  behavior. Route modules should pass typed values into presentation pages.
- Route files and adapters should preserve the registered path and route
  metadata conventions used by `src/app/router.tsx`.
- Local styles belong beside presentation components as CSS Modules.

Do not assume that an observed element or class is a reusable repository
component. No approved wrapper, barrel or icon convention was established.

## Layout primitives

Use semantic page landmarks and normal document flow for starter pages:
`<main>` for primary content, `<header>` for page or section introduction,
`<section>` for related content and `<h1>`/`h2`/`h3` in document order.
This is observed implementation, not a guarantee of a broader hierarchy policy.

The activity example establishes a narrow, local container pattern:

- The container width is `min(100% - 2rem, 64rem)`.
- Horizontal centering uses `margin-inline: auto`.
- Vertical and horizontal gutters use `2rem` and `1rem` in starter examples.
- The section header has `2rem` bottom spacing.

These values are implementation evidence only. They are not semantic tokens or
an obligation to repeat them everywhere. A task with different product widths,
density or hierarchy belongs in `RESPONSIVE-DESIGN.md`.

The missing-pages card establishes a responsive wrapping action row:
`display: flex`, `flex-wrap: wrap`, `justify-content: center`, with
`0.5rem` gaps. The card uses a `36rem` maximum width and `2rem` padding.
This pattern is relevant to that page and must not be promoted to a universal
dialog or card rule without an authorized design-system source.

No documented page-shell, stack, grid, breakpoint, density or wrapping primitive
is available. Keep composition decisions condition-specific and verify them
task by task.

## Navigation primitives

Use TanStack `<Link>` for in-app navigation and native `<a>` only for a real
external destination or a location with anchor semantics. The starter routes
are registered in `src/app/router.tsx`; the home and about pages pass links
through typed route-adapter props rather than importing the router in the
presentation page.

Observed behavior:

- `Link to="/about"` is used for the home-to-about navigation.
- `Link to="/"` is used for the return navigation.
- Route addresses use hash-based `/...` routes.
- Unknown routes render the shared not-found page.

No tabs, breadcrumbs, side navigation or action-menu primitive is established.
Do not represent a button as a link or a link as a button:

- Use a link for navigation and preserve the existing route structure.
- Use a `<button type="button">` for an in-page action.
- Preserve visible focus and a meaningful accessible name.

Standalone external links should use `target="_blank"` only when the task
requires a new browsing context and should include `rel="noopener noreferrer"`
for that `a` pattern.

## Forms

No approved form component or field API is established. The repository uses native
HTML elements in the missing-pages example and does not provide a forms library.
For new forms, do not claim a supported label, required, validation or
error-summary API until `DESIGN.md` or a named design-system source establishes
one.

At minimum, task-time implementation should use native `<label>` associations,
appropriate input types and native or explicit validation behavior; the exact
association, error placement and pending submission contract remain unverified.
No documented behavior is established for invalid-input timing, error-summary
focus, server failures or asynchronous submission.

## Feedback and messaging

No documented toast, alert, banner or provider API is established. Do not add
a toast merely because transient feedback is useful.

The missing-page implementation uses an inline page-level failure-like state:

- It keeps the page title and explanation visible.
- It offers `Back` when the route is missing.
- When `feedbackUrl` is configured, it offers an external `Give feedback` link
  as the primary action and still offers `Back`.
- If `feedbackUrl` is empty, it offers `Back` and the start route link.

This is a starter route recovery pattern, not evidence of a universal empty,
degraded, loading or partial-failure presentation. Loading, pending, empty,
transient feedback, banners and region-level failures need documented patterns
and task-specific accessible behavior.

For dialogs or overlays, no documented focus-trap, dismissal, focus-return or
failure-in-dialog behavior is established. Do not infer that any overlay traps
focus.

## Disclosure

No details, accordion, popover or overlay primitive is documented. Native
`<details>` is a potential semantic HTML option, but this repository does not
establish it as an approved pattern. Record the missing primitive and its
keyboard/focus contract before introducing one.

## Data visualization

No chart component or visualization guidance is established. The absence of an
observed chart does not prove that charts are prohibited. If a task introduces
charts, require supported chart guidance plus accessible labels and
data alternatives before implementation.

## Tokens

No semantic token set was authorized. The starter contains no global token
stylesheet and only local CSS values in its observed implementation.

Examples include:

- `2rem`, `1rem`, `0.5rem`, `36rem`, `64rem`
- `#1f883d`
- `CanvasText`, `Canvas`, `ButtonFace`, `ButtonText` and `LinkText`
- `color-mix(in srgb, ...)`
- `system-ui, sans-serif`

Treat these as implementation values, not semantic tokens or contrast guarantees.
The not-found page does use system color keywords and system font. It also gives
links and buttons a visible `:focus-visible` outline with `2px LinkText` and
`3px` offset, but this is one observed implementation and was not checked across
the full UI or themes. No theme support or theme requirement is established.

Do not promise rendered contrast or WCAG conformance from CSS values alone.

## Accessibility contracts

Observed repository behavior:

- The primary page content uses `<main>`.
- The activity list section is labeled with `aria-labelledby="activity-items"`.
- The not-found icon uses `aria-hidden="true"`.
- External feedback is represented as a native `<a>`.
- Back and any empty-feedback start action use native controls or links.
- The not-found links and buttons have a `:focus-visible` style.

These observations are starter behavior, not a complete accessibility contract.
No component-role, overlay-focus, keyboard sequence, target-size or screen-reader
version contract is established by an approved design system.

The repository's own accessibility configuration is noted for starter routes,
but the README says its workflow does not currently add an application
accessibility scan. The `README.md` also reports `npm run typecheck`, `npm test`,
`npm run build` and `npm run format:check` commands. Actual automated
accessibility checks and manual keyboard/screen-reader evidence remain task-time
validation.

## Evidence and style validation

Supported evidence sources available for this draft are repository instructions
and observed source:

- `AGENTS.md`, `README.md`, `package.json`
- `src/app/router.tsx`
- route and presentation files under `src/routes/`
- local CSS Modules under `src/routes/activity/activity-page/` and
  `src/app/not-found-page/`

No named design-system CLI or MCP is authorized. No public documentation source
was authorized. No external package documentation was fetched.

Do not claim that repository source proves a design system. It proves only which
native elements, package versions and local CSS happen to be present.

Style validation:

- `npm run format:check` checks formatting.
- `npm run typecheck` checks TypeScript.
- `npm test` runs tests.
- `npm run build` checks the production build.

No durable style/token validator or contrast checker is established. These
commands do not validate semantic-token use, visual fidelity or WCAG
conformance. Any changed CSS needs task-time inspection and the smallest
applicable visual/accessibility validation.

## Exemptions

Semantic HTML alternatives may be used when no library primitive is established,
for example native `<a>`, `<button>`, `<main>`, `<section>`, `<label>` and
`<details>`. An exemption is task-specific: identify the native element,
preserve its keyboard and accessibility semantics, and do not represent the
element as an approved system wrapper.

No exemption should be inferred from a missing package catalogue or from
incomplete repository implementation.


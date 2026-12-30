# Responsive-design provenance

## Authority and scope

This document was researched from the frozen run inputs and repository-local
evidence only. Product sources are absent from the registry and explicitly
skipped. The design-system documentation path was unavailable (EACCES), and
other design-system sources are skipped.

No external product documentation or private repository was consulted.

## Frozen inputs

- Template:
  `.agents/context-reviews/documents-20261230-welcome/templates/RESPONSIVE-DESIGN.md`
- Shared owner/topic convention:
  `.agents/context-reviews/documents-20261230-welcome/templates/SKILL.md`
- Registry:
  `.agents/context-reviews/documents-20261230-welcome/sources.json`
- Restrictions:
  `.agents/context-reviews/documents-20261230-welcome/restrictions.md`

## Repository evidence

| Repository-relative path and range | Observation captured |
| --- | --- |
| `index.html:5` | Declares `width=device-width, initial-scale=1.0`. |
| `src/routes/activity/activity-page/styles.module.css:1-5` | Uses `min(100% - 2rem, 64rem)` and 2rem block padding; no media query. |
| `src/app/not-found-page/styles.module.css:1-16` | Uses 36rem card maximum, box sizing, 2rem 1rem container padding, and 2rem card padding. |
| `src/app/not-found-page/styles.module.css:33-38` | Actions use flex wrapping and a 0.5rem gap. |
| `src/app/not-found-page/styles.module.css:40-69` | Native actions use padding and a visible focus outline; no viewport-specific rule. |
| `src/routes/home/home-page/index.tsx:3-10` | Home page is normal document flow with a heading, paragraph, and about link. |
| `src/routes/about/about-page/index.tsx:3-11` | About page is normal document flow with a heading, paragraph, and start link. |
| `src/routes/activity/activity-page/index.tsx:4-23` | Activity route renders a header, item count, and normal-flow list. |
| `src/app/router.tsx:11-27` | Defines `/`, `/about`, and activity route registration; unknown routes use the root fallback. |
| `src/app/not-found-route-page/index.tsx:5-13` | Implements not-found Back and Go to start destinations. |
| `README.md:33-53` | Documents hash routing and not-found behavior. |
| `README.md:96-100` | Identifies Minimal as starter guidance rather than approved product or design-system context. |
| `src/app/router.test.tsx` | Tests route navigation and not-found variants, but not viewport layout or overflow. |

## Searches performed

The repository was searched for `@media`, `min-width`, `max-width`,
`width`, `overflow`, `grid-template`, `flex-wrap`, and `clamp(` within `src`.
The result was one concrete activity width, one not-found card maximum,
one wrapping actions rule, and no media queries.

The repository was inspected for layout and route entry points through
`README.md`, `index.html`, route modules, the not-found page, and CSS modules.
No global stylesheet or alternate layout stylesheet was found in the targeted
layout/CSS inventory.

## Gaps and limitations

- No named mobile, tablet, or desktop viewport dimensions were found.
- No portrait or landscape acceptance targets were found.
- No browser or zoom/reflow requirements were found.
- No body-scroll, overflow, truncation, or density policy was found.
- No evidence establishes narrow navigation behavior beyond ordinary links,
  a native button, and the not-found action wrapping.
- Static CSS cannot prove an actual rendered pass.
- No browser tooling was established or run, so no screenshots, viewport
  captures, overflow measurements, or resize checks are claimed.

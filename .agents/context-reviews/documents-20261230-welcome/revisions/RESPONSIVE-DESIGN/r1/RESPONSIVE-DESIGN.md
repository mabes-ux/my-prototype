# Responsive requirements

## Status and evidence limits

No product viewport matrix or product-specific responsive requirements were
provided. The product sources in `sources.json` are explicitly skipped, and the
design-system documentation is unavailable. Therefore, supported viewport
dimensions, target device classes, orientations, zoom/reflow requirements,
browser requirements, and documented exclusions are unknown.

The repository observations below describe the starter implementation only.
They are not inferred product policy or an approved design-system rule.
Static source inspection and unit tests cannot establish a rendered responsive
pass. No browser tooling or viewport measurements were available for this run.

## Viewport matrix

| Scope | Status | Repository evidence |
| --- | --- | --- |
| Small mobile | Unknown | No product target or explicit mobile breakpoint is documented. |
| Large mobile | Unknown | No product target or explicit breakpoint is documented. |
| Portrait tablet | Unknown | No product target or explicit breakpoint is documented. |
| Landscape tablet | Unknown | No product target or explicit breakpoint is documented. |
| Small desktop | Unknown | No product target or explicit breakpoint is documented. |
| Large desktop | Unknown | No product target or explicit breakpoint is documented. |
| Orientation changes | Unknown | No product or implementation behavior is documented. |
| Text/zoom reflow | Unknown | The viewport meta is present, but no zoom or reflow acceptance target is recorded. |

The page declares `width=device-width, initial-scale=1.0` in
`index.html:5`, which enables layout viewport sizing. This is implementation
evidence, not a complete browser or accessibility requirement.

The starter has no CSS `@media` query or JavaScript viewport breakpoint. It
does have two intrinsic/content sizing constraints:

- The `/activity` page has `width: min(100% - 2rem, 64rem)` and
  `padding-block: 2rem` in
  `src/routes/activity/activity-page/styles.module.css:1-5`. At widths below
  64rem, this limits the content to the viewport width minus 2rem; at 64rem and
  above, it caps the content at 64rem.
- The not-found card has `max-width: 36rem`, and the card has `2rem` padding in
  `src/app/not-found-page/styles.module.css:7-16`. Its outer container has
  `2rem 1rem` padding in lines 1-5.
- The not-found actions wrap with `flex-wrap: wrap` in
  `src/app/not-found-page/styles.module.css:33-38`.

These are implementation limits, not a viewport matrix or evidence of a tested
device size.

## Documented exclusions

No responsive exclusions, unsupported viewports, minimum supported width,
maximum supported width, display-mode exclusions, or browser exclusions are
documented. No exclusion should be inferred from the starter's lack of media
queries.

## Tasks and navigation

The following routes and destinations remain defined at every untested viewport:

- `/` links to `/about`.
- `/about` links back to `/`.
- `/activity` is a hash route that renders seeded heading, description, item
  count, and list content.
- An unknown prototype route shows the not-found page. With feedback configured,
  it offers **Give feedback** and **Back**; without feedback, it offers **Back**
  and **Go to start**.

The routing structure is visible in `src/app/router.tsx:11-27`,
`src/routes/home/home-route-page/index.tsx:1-6`, and
`src/routes/about/about-route-page/index.tsx:1-6`. The not-found routing and
fallback behavior are in `src/app/root-route.tsx`,
`src/app/not-found-route-page/index.tsx:5-13`, and
`README.md:39-53`.

At narrow widths:

- Navigation destinations are ordinary links or a native button. The repository
  has no dedicated narrow navigation mode or panel that can be claimed as
  supported policy.
- The home and about pages have no route-specific layout CSS in the inspected
  starter. Their task reachability depends on normal document flow and browser
  rendering.
- The activity page uses intrinsic document width rather than a media-query
  layout change. Essential text and list content remain in normal document flow,
  but no rendered narrow-width pass is recorded.
- The not-found actions wrap, keeping each action as a normal flex item. This is
  implementation evidence only; it does not demonstrate that every viewport,
  text size, or zoom setting passes.

No product requirement establishes a mobile navigation destination, persistent
navigation panel, location cue, or disclosure pattern. Those details remain
unknown until product evidence is supplied.

## Overflow and content

The starter has no declared body-scroll exception and no intentional horizontal
or vertical scroll region. Normal page scrolling should remain available unless
a future prototype adds a region.

Observed overflow behavior:

- `/activity` is width-capped at 64rem and receives horizontal breathing room
  through a 2rem gutter at narrower widths.
- The not-found card is width-capped at 36rem and uses `box-sizing: border-box`,
  padding, and wrapping actions.
- The home and about pages have no authored layout constraints in their page
  components. Browser and user-agent defaults govern overflow unless prototype
  code is added.
- No text truncation, ellipsis, line-clamp, fixed-height content region,
  horizontal table, or density preference is present in the inspected starter.

No repository evidence documents acceptable truncation or which content is
essential. Do not add hidden, truncated, or scroll-confined behavior without
product direction and responsive acceptance evidence.

## Acceptance evidence

### Static evidence already present

- Viewport metadata: `index.html:5`.
- No media queries or viewport JavaScript conditions found in the inspected
  repository CSS/layout.
- Activity intrinsic width and gutter: `src/routes/activity/activity-page/styles.module.css:1-5`.
- Not-found card and wrapping action behavior:
  `src/app/not-found-page/styles.module.css:1-16` and `:33-38`.
- Hash-route navigation and unknown-route fallback:
  `src/app/router.tsx:11-27`, `src/app/root-route.tsx`, and
  `README.md:33-53`.
- Unit coverage exercises start-to-about navigation, activity routing, and
  feedback/back/start behavior in `src/app/router.test.tsx`.

These unit tests do not resize or render real viewport layouts.

### Required acceptance evidence before responsive sign-off

A future review must establish and record:

1. The actual supported viewport matrix, including width/height or named device
   classes and portrait/landscape scope.
2. The supported browser set and whether zoom or text-only reflow is in scope.
3. The minimum and maximum supported widths, if product policy defines them.
4. Real rendered checks at each documented target, including route navigation,
   unknown-route recovery, and the activity list.
5. Horizontal overflow measurements for the document and each intentional
   scroll region.
6. Verification that actions and links remain reachable and operable at each
   target, with no loss of essential content.
7. Confirmation of behavior at 200% zoom/reflow where required; desktop scope
   does not remove applicable accessibility requirements.
8. Evidence preservation for viewport dimensions, browser/version, zoom level,
   route, screenshots or captures, overflow measurements, tooling setup,
   suppression/restoration, and any failures or limitations.

Until those records exist, no viewport has a demonstrated responsive pass.

## Shared links

- Navigation behavior and routes are owned by
  [PRODUCT-DESIGN.md](./PRODUCT-DESIGN.md).
- Component sizing, wrapping, and responsive design-system properties are owned
  by [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md).
- Repository layout paths and repository-owned evidence ownership are linked
  with [REPOSITORY.md](./REPOSITORY.md).
- Browser resize, capture, overflow, and tooling evidence are owned by
  [BROWSER-VALIDATION.md](./BROWSER-VALIDATION.md).

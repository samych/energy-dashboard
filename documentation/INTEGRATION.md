# Integration and deployment

## Hosting options

The prototype is a standalone client-side application. Vite uses `base: './'`, enabling relative asset references for a static deployment under a subdirectory. Deploy the entire `dist/` directory, not just its HTML. Test the actual hosting path, MIME types and asset requests. The final CMS integration is undecided: standalone page, iframe or integration of React components into the host application are options to evaluate with the web team. For an iframe, agree on responsive sizing, accessible title, focus behaviour and security policy.

## Component contracts

| Component | Props | Responsibility |
|---|---|---|
| EnergyLineChart | `rows`, `active`, `setActive` | Annual series, legend toggles, nearest-year exploration |
| EnergyBarChart | `row` | Nine-source ranking, share and rank tooltip |
| EnergyAreaChart | `rows` | Stacked absolute annual consumption |
| EnergyTreemap | `row` | Positive-value composition and detail caption |

`rows` is an ascending year-sorted array for one entity; `row` is the selected year record. The current components rely on the shared energy configuration and are not yet generic chart APIs. `ChartElements.jsx` supplies YGrid, YAxis, XAxis, UnitLabel, Ring and ChartTooltip. The ranking has its own tooltip markup using the shared CSS classes. The width hook returns a container ref and measured width (initially 700 px).

## Design system

Typography uses Europea Narrow via local OTF declarations and `--font-dashboard`. Axis labels and legends use Regular 400. The stylesheet defines desktop and mobile sizing; cards switch to one column at 1000 px and additional mobile rules apply at 600 px. Replace local font URLs with approved centrally hosted fonts or shared institutional CSS when available. Confirm licence scope, font weights, MIME types, CORS if cross-origin and CSP. Local font files are ignored by Git and must be provisioned separately. Consider approved WOFF2 assets and limiting unused weights.

Energy colours in `src/config/energy-colors.js` are project-specific, not an official EPRS palette. Theme values and CSS styling are currently split between configuration and stylesheet. For native CMS integration, scope global CSS selectors (including `:root`, `body`, `h1`, `svg text`) to avoid collisions and consolidate design tokens where appropriate.

## Build and release workflow

1. Keep source and lockfile in an approved internal repository; install with `npm ci` on each target platform.
2. Provision authorised fonts; build with `npm run build` and test with `npm run preview`.
3. Review data, browser behaviour, responsive layout, accessibility and security.
4. Publish the complete build to staging; validate integration and obtain approval before production.
5. Tag releases and retain the data snapshot and changelog for reproducibility.

The author's build reported a 546.35 kB JavaScript chunk (137.06 kB gzip), above Vite's 500 kB warning threshold. This is not a build failure. Evaluate bundle splitting, data separation and font optimisation before production. No automated test or lint script is declared in package.json. Establish dependency/security scanning and CI in the institutional environment.

## Known technical follow-ups

- Time-series tooltip positioning uses a 230 px (line) or 234 px (area) assumption while desktop CSS sets 260 px. Align actual measured tooltip dimensions and viewport breakpoints; test right-edge clipping. Bar tooltip width uses container width rather than the CSS viewport breakpoint.
- Fixed SVG margins and treemap label thresholds need narrow-screen and zoom testing. The treemap's empty-state branch removes the observed container; test resizing after switching from empty to non-empty data.
- Remove unused imports and duplicated stylesheet imports during refactoring; do not change behaviour without regression tests.
- Agree on data refresh ownership, institutional hosting, approved dependencies and font distribution before release.

## Reusable dropdown component

The dashboard uses a custom React dropdown component
instead of native HTML select elements to ensure
consistent typography and visual styling across
filter controls.

### Component files

- `src/components/common/Dropdown.jsx`
- `src/components/common/Dropdown.css`

### Design specifications

- Font family: Europea Narrow
- Font weight: Regular (400)
- Desktop font size: 20 px
- Mobile font size: 18 px
- Custom SVG chevron
- Circular selected-option indicator
- Scrollable option list
- Dashboard-specific colour scheme
- Responsive layout

### Technical approach

The component is implemented in React and CSS without additional UI library dependencies.

Its styling is separated from the main application stylesheet to facilitate maintenance and reuse.

### Future reuse

The dropdown is intended to serve as a reusable interface component for future EPRS data visualisation projects.

Further integration with a centralised EPRS design system may be considered.

## Geographical conventions

Geographical naming conventions are centralised in `src/config/geography.js`.

The module provides:

- Country name normalisation (e.g. Türkiye, Czechia).
- EU-specific country code formatting (EL instead of GR, UK instead of GB).
- Preservation of original source country names.
- Reusable formatting functions for future projects.

The original OWID dataset remains unchanged.

Country code formatting is available for future visualisations but is not currently used in the Energy Dashboard interface.

Editorial reference: EU Interinstitutional Style
Guide, Section 7.1 and Annex A5.

### EU-27 protocol order

The geographical configuration includes the official EU-27 protocol order and a reusable sorting function.

Protocol ordering is optional and should only be applied where editorially relevant.

Reference: EU Interinstitutional Style Guide,
Section 7.1.2 — Country listing order.

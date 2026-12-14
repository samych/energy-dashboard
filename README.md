# EPRS Energy Dashboard — Proof of Concept

Internal React + D3 + Vite prototype for discussing integration into the EPRS website.

## Local setup

1. Add the authorised Europea Narrow fonts to `src/assets/fonts/` (see its README). Adjust the CSS filenames if needed.
2. Run `npm install` in the project directory.
3. Run `npm run dev` and open the URL printed by Vite.
4. Run `npm run build` and `npm run preview` to test the production build.

## Project structure

- `src/components/charts`: four chart components.
- `src/components/common`: shared chart elements.
- `src/config`: dashboard theme, energy palette and source definitions.
- `src/design-system`: typography and number formatting.
- `src/hooks`: responsive chart sizing.
- `src/data`: supplied OWID dataset (TWh).

The energy palette is project-specific, not an official EPRS palette. The total KPI sums the nine displayed sources, rather than using `primary_energy`.

## Integration notes

Replace the local font URLs in `src/design-system/eprs-fonts.css` when centrally hosted fonts are available. Confirm licensing, CMS integration, security and accessibility requirements with the web team. Local font files may be bundled into the production build; keep it internal until approved.

Source: https://github.com/owid/energy-data

This package is based on the previous clean archive, not subsequent local edits. No font binaries, installed dependencies, lockfile or production build are supplied. Browser and accessibility testing remain outstanding.

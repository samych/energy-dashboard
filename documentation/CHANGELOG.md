# Changelog

## Unreleased — Missing-data handling

- Preserve null observations and distinguish them from zero across charts, KPIs and tooltips.
- Suppress incomplete mix calculations and display explanatory notices.
- Browser validation and production rebuild pending.


## 1.0.0 — Internal proof of concept (7 December 2026)

Initial documented snapshot; this is a summary of the supplied state, not a reconstructed commit history.

- Four responsive React/D3 charts, country/year selectors and three KPIs.
- Embedded 1965–2024 energy data snapshot and shared number formatting.
- Project-specific energy palette, Europea Narrow typography and enlarged regular-weight axis/legend labels.
- Keyboard exploration and accessible descriptions for charts; detailed ranking tooltip with consumption, share and rank.
- Relative Vite asset base, lockfile and local production build.
- English README, integration, accessibility and data methodology documentation.
- Excluded Nigeria from the country selector due to insufficient energy source data.
- Retained original observations for future reintegration.

Pending: complete font provisioning for delivery, browser and accessibility validation, data provenance verification, tooltip layout adjustments, performance review and CMS integration decisions.

### Added

- Reusable custom React dropdown component.
- Dedicated dropdown stylesheet.
- Keyboard navigation and type-ahead selection.

### Changed

- Replaced native country and year select elements
  with custom dropdown controls.
- Applied Europea Narrow typography to expanded
  option lists.
- Introduced a circular selected-option indicator.

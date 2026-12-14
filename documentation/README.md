# EPRS Energy Dashboard — Proof of Concept v1.0

Internal prototype for discussion with the European Parliament web development team. It explores reusable, interactive energy visualisations for the future EPRS website. It is not a production-approved application.

## Quick start

Use Node.js 22 or 24 LTS and npm (confirm the institutional runtime policy). From the project root, ensure the authorised Europea Narrow assets are present as specified in `src/design-system/eprs-fonts.css`, then run:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Stop the server with Ctrl+C before issuing further shell commands, or use another terminal.

```sh
npm run build
npm run preview
```

The build is written to `dist/`; preview normally uses port 4173. Preview is for local validation, not production hosting. Serve the complete build over HTTP(S), including its assets.

## Technology

Locked versions: React and React DOM 19.3.1, D3 7.9.2, Vite 6.4.6, @vitejs/plugin-react 4.7.0. `package-lock.json` is the reproducibility reference. React renders the SVG and manages state; D3 supplies scales, layout and data calculations. No backend or runtime data API is required.

## Features

Country/entity and year selectors; three KPIs; multi-series line chart with togglable legend; horizontal ranking with detailed tooltip; stacked area chart; treemap with focus/hover details. The year selector affects KPIs, ranking and treemap; historical charts retain the full selected entity series. The legend affects only the line chart. Default selection is World, 2024.

## Project structure

| Path | Purpose |
|---|---|
| `src/main.jsx` | React entry point and stylesheet imports |
| `src/App.jsx` | Data normalisation, filters, KPIs and layout |
| `src/App.css` | Dashboard styling and responsive rules |
| `src/components/charts/` | Four chart components |
| `src/components/common/ChartElements.jsx` | Shared axes, grid, markers and time-series tooltip |
| `src/config/` | Theme, energy colours and source definitions |
| `src/design-system/` | Font declarations and numeric formatting |
| `src/hooks/useChartWidth.js` | ResizeObserver-based sizing |
| `src/data/energy.js` | Embedded data snapshot |
| `src/assets/fonts/` | Authorised local font assets |
| `dist/` | Generated static build |
| `vite.config.js` | React plugin and relative asset base |

## Further documentation

- [Integration](documentation/INTEGRATION.md)
- [Accessibility](documentation/ACCESSIBILITY.md)
- [Data sources and methodology](documentation/DATA-SOURCES.md)
- [Changelog](CHANGELOG.md)

## Delivery status

Source and lockfile reviewed from the supplied archive. A build was generated on the author's machine; this review did not rerun it or perform browser, security or accessibility testing. The review archive intentionally excludes font binaries, including compiled font assets. Restore authorised assets locally before building or delivering the complete `dist/`. Do not distribute fonts outside their permitted scope. Do not copy `node_modules` between machines.

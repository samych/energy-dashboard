# Data sources and methodology

## Provenance and coverage

Source credited in the application: [Our World in Data — Energy Data](https://github.com/owid/energy-data), based on the Energy Institute and other sources. The supplied snapshot is embedded in `src/data/energy.js` as the named export `data`. It contains 1,704 records, 29 geographic entities (28 countries and World), with overall coverage 1965–2024. Not every entity necessarily has every year. Values are expressed in TWh. The exact upstream commit, download date, extraction procedure and field-level source/licence metadata were not supplied; confirm these before publication. This review did not independently reconcile the snapshot against upstream data.

## Country coverage

Nigeria is excluded from the country selector in
version 1.0 due to insufficient energy source data.

The original observations are retained in the dataset
to allow future reintegration.

Missing values remain distinct from zero values
throughout the dashboard.

## Schema

| Field | Meaning |
|---|---|
| `country` | Geographic entity label |
| `year` | Observation year |
| `primary_energy` | Supplied primary-energy field; not used in dashboard calculations |
| `coal`, `oil`, `gas`, `nuclear` | Non-renewable source values |
| `hydro`, `solar`, `wind`, `biofuel`, `other_renewable` | Renewable source values |

The nine displayed source definitions and renewable subset are maintained in `src/config/energy-sources.js`.

## Calculations

- Total of displayed sources = sum of all nine source fields, not `primary_energy`.
- Renewable energy = hydro + solar + wind + biofuel + other_renewable.
- Renewable share = renewable energy / total of displayed sources × 100; N/A is shown when the denominator is zero.
- Ranking = descending source consumption, with equal values sharing the first matching rank (competition ranking). Share = source value / sum of the nine bar values × 100. Shares and ranks are unavailable for incomplete mixes.
- Treemap includes only positive values; rectangle area and share are relative to their sum.
- Line and stacked area charts use annual observations for the selected entity; the area chart stacks absolute TWh, not percentages. Line legend toggles do not affect the other charts or KPIs.

## Missing values and quality

Missing or invalid source values are preserved as null. The supplied snapshot has 44 incomplete Nigeria records (1980–2023), with seven missing source fields per record. Complete sums are calculated only when every required field is available. Line paths break at missing observations; stacked areas omit incomplete years; bars show N/A for missing values and suppress shares and ranks when the mix is incomplete; treemaps are suppressed for incomplete mixes. Genuine zero values remain zero. The selected year falls back to the last available year for the entity when unavailable. Verify upstream field definitions and consistency with primary_energy before publication.

## Formatting

`eprs-format.js` uses en-GB numeric formatting with non-breaking spaces as thousands separators, decimal points, up to one decimal place by default and a non-breaking space before the percent sign. Axis ticks use integer formatting. Rounding is for display, not intermediate calculations. Bar tooltip units use the shared formatter.

## Updating the data

Obtain the approved upstream snapshot, document its version/date and extraction mapping, preserve the schema, replace `src/data/energy.js`, validate coverage and totals, test all charts and rebuild. There is no automated ingestion pipeline in this version. Update the source attribution, coverage and changelog when the data changes. Verify upstream and original-provider reuse conditions.

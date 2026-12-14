import { useMemo, useState } from 'react';
import { numeric, completeSum } from './config/energy-values';
import { data } from './data/energy';
import { keys, renewableKeys } from './config/energy-sources';
import EnergyLineChart from './components/charts/EnergyLineChart';
import EnergyBarChart from './components/charts/EnergyBarChart';
import EnergyAreaChart from './components/charts/EnergyAreaChart';
import EnergyTreemap from './components/charts/EnergyTreemap';
import Dropdown from './components/common/Dropdown';
import { formatCountryName } from './config/geography';
import AnimatedNumber from './components/common/AnimatedNumber';
import './App.css';
// Data preparation

const records = data
    .map(d => ({
        ...d,
        sourceCountry: d.country,
        country: formatCountryName(d.country),
        year: Number(d.year),
        ...Object.fromEntries(
            keys.map(k => [k, numeric(d[k])])
        ),
    }))
    .filter(d => d.country && Number.isFinite(d.year));

// Dashboard component
export default function App() {
    // Filters and state
    const countries = useMemo(() => [...new Set(records.map(d => d.country))].filter(c => c !== 'Nigeria').sort(), []);
    const [country, setCountry] = useState(countries.includes('World') ? 'World' : countries.includes('Argentina') ? 'Argentina' : countries[0] ?? '');
    const [year, setYear] = useState(2024);
    const [active, setActive] = useState(keys);
    // Selected country and year
    const rows = useMemo(() => records.filter(d => d.country === country).sort((a, b) => a.year - b.year), [country]);
    const years = useMemo(() => [...new Set(rows.map(d => d.year))], [rows]);
    const selectedYear = years.includes(year) ? year : years.at(-1);
    const row = rows.find(d => d.year === selectedYear);
    // Key indicators
    const total = completeSum(row, keys);
    const renewables = completeSum(row, renewableKeys);
    // Dashboard layout
    return <main className="dashboard">

      <header className="dashboard-header">

        <div>
          <p className="eyebrow">DATA VISUALISATION / EPRS PROOF OF CONCEPT</p>
          <h1>Energy dashboard</h1>
          <p className="subtitle">Energy consumption by source</p>
        </div>

        <div className="controls">

          <Dropdown label="Country" options={countries} value={country}
            onChange={c => { setCountry(c); setActive(keys); }} />

        </div>

      </header>

      {/* Annual snapshot — the year filter updates annual values and historical reference markers. */}
      <section className="dashboard-section" aria-labelledby="annual-heading">
        <div className="section-heading">
          <div>
            <h2 id="annual-heading">Annual overview</h2>
            <p>Energy consumption in {selectedYear ?? '—'}</p>
          </div>
          <div className="controls">
            <Dropdown label="Year" options={years} value={selectedYear}
              onChange={setYear} />
          </div>
        </div>

        <div className="kpis" role="group" aria-label="Key indicators">

          <div className="kpi">
            <span>Total of displayed sources (TWh)</span>
            <strong>
              <AnimatedNumber value={total}/>
            </strong>
          </div>

          <div className="kpi">
            <span>Renewable energy (TWh)</span>
            <strong>
              <AnimatedNumber value={renewables}/>
            </strong>
          </div>

          <div className="kpi">
            <span>Renewable share</span>
            <strong>
              <AnimatedNumber value={total > 0 && renewables !== null ? renewables / total * 100 : null} percent/>
            </strong>
          </div>

        </div>

        {total === null && <p className="data-notice" role="status">Some energy source data are unavailable for {country} in {selectedYear}. N/A indicates missing data, not zero consumption.</p>}
        <div className="charts-grid">
          <article className="chart-card">
            <div className="chart-heading">
              <h3>Energy sources ranking</h3>
              <p>{selectedYear} · TWh</p>
            </div>
            <EnergyBarChart row={row}/>
          </article>

          <article className="chart-card">
            <div className="chart-heading">
              <h3>Energy mix composition</h3>
              <p>{selectedYear} · TWh</p>
            </div>
            <EnergyTreemap row={row}/>
          </article>
        </div>
      </section>

      {/* Historical trends — the full available period is preserved. */}
      <section className="dashboard-section" aria-labelledby="historical-heading">
        <div className="section-heading">
          <div>
            <h2 id="historical-heading">Historical trends</h2>
            <p>Full available period: {rows[0]?.year ?? '—'}–{rows.at(-1)?.year ?? '—'}</p>
          </div>
        </div>
        <div className="charts-grid">
          <article className="chart-card wide">
            <div className="chart-heading">
              <h3>Energy consumption over time</h3>
              <p>By source, {rows[0]?.year ?? '—'}–{rows.at(-1)?.year ?? '—'}</p>
            </div>
            <EnergyLineChart key={country} rows={rows} selectedYear={selectedYear} onSelectYear={setYear} active={active} setActive={setActive}/>
          </article>

          <article className="chart-card wide">
            <div className="chart-heading">
              <h3>Evolution of the energy mix</h3>
              <p>Stacked area chart · TWh</p>
            </div>
            <EnergyAreaChart key={country} rows={rows} selectedYear={selectedYear} onSelectYear={setYear}/>
          </article>
        </div>
      </section>

      <footer className="dashboard-footer">Source: <a href="https://github.com/owid/energy-data">Our World in Data — Energy Data</a>, based on the Energy Institute and other sources. · TWh · EPRS proof of concept, React + D3.</footer>

    </main>;
}

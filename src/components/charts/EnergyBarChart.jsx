import { motion, useReducedMotion } from 'motion/react';
import { dataTween, rankingSpring, noMotion } from '../../config/motion-config';
import { useMemo, useState } from "react";
import { max, scaleBand, scaleLinear } from "d3";

import { energyColors } from "../../config/energy-colors";
import { hasValue, completeSum } from "../../config/energy-values";
import { sources, keys } from "../../config/energy-sources";
import { formatNumber, formatPercent, formatUnit } from "../../design-system/eprs-format";
import useWidth from "../../hooks/useChartWidth";

import useTextWidth from "../../hooks/useTextWidth";

/* Horizontal energy sources ranking */
export default function EnergyBarChart({ row }) {
  // Responsive layout and interaction state
  const [ref, width] = useWidth();
  const reduced = useReducedMotion();
  const [focused, setFocused] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  // Rank sources and calculate their share of the displayed energy mix
  const values = useMemo(() => sources
    .map(s => ({ ...s, value: row?.[s.key] ?? null }))
    .sort((a, b) => (b.value ?? -Infinity) === (a.value ?? -Infinity) ? 0 : (b.value ?? -Infinity) - (a.value ?? -Infinity)), [row]);

  const total = completeSum(row, keys);
  const share = d => total > 0 && hasValue(d.value) ? formatPercent(d.value / total * 100) : "N/A";
  const rank = d => total !== null && hasValue(d.value) ? `${values.findIndex(v => v.value === d.value) + 1} / ${values.length}` : "N/A";

  // Chart dimensions and scales
  const labels = useMemo(() => sources.map(s => s.label), []);
  const numbers = useMemo(() => values.map(d => formatNumber(d.value)), [values]);
  const labelWidth = useTextWidth(ref, '.axis-label', labels, width);
  const numberWidth = useTextWidth(ref, '.bar-value', numbers, width);
  const margin = {
    top: 22,
    right: (numberWidth ?? 82) + 8 + 4,
    bottom: 28,
    left: (labelWidth ?? 145) + 12 + 4,
  };
  // Preserve readable labels on very narrow screens with horizontal scrolling.
  const chartWidth = Math.max(width, margin.left + margin.right + 48);
  const height = 390;
  const w = Math.max(1, chartWidth - margin.left - margin.right);
  const y = scaleBand()
    .domain(values.map(d => d.key))
    .range([0, 330])
    .padding(0.34);
  const x = scaleLinear()
    .domain([0, max(values, d => d.value) || 1])
    .range([0, w]);

  // Active source and tooltip positioning
  const active = dismissed ? null : values.find(d => d.key === (hovered ?? focused));
  const tooltipWidth = Math.min(width, width <= 600 ? 230 : 260);
  const tooltipLeft = active ? Math.max(0, Math.min(
    width - tooltipWidth,
    margin.left + x(active.value ?? 0) / 2 - tooltipWidth / 2
  )) : 0;
  const tooltipTop = active ? margin.top + y(active.key) : 0;
  const tooltipAbove = tooltipTop > height / 2;

  // Chart rendering
  return (
    <div ref={ref} className="chart-body">
      <div style={{ overflowX: chartWidth > width ? "auto" : "visible" }}>
      <svg
        width={chartWidth}
        viewBox={`0 0 ${chartWidth} ${height}`}
        role="group"
        aria-label={`Energy sources ranking for ${row?.year ?? "selected year"} in TWh`}
      >
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {values.map(d => (
            <motion.g
              key={d.key}
              initial={false}
              animate={{ y: y(d.key) }}
              transition={reduced ? noMotion : rankingSpring}
              tabIndex={0}
              role="group"
              aria-label={`${d.label}: ${hasValue(d.value) ? formatUnit(d.value, "TWh") : "data unavailable"}; share ${share(d)}; rank ${rank(d)}`}
              onPointerEnter={() => { setHovered(d.key); setDismissed(false); }}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => { setFocused(d.key); setDismissed(false); }}
              onBlur={() => setFocused(null)}
              onKeyDown={event => {
                if (event.key === "Escape") setDismissed(true);
              }}
            >
              {/* Full-row interaction target, including zero-value sources */}
              <rect x={-margin.left} y={0} width={chartWidth} height={y.bandwidth()} fill="transparent" aria-hidden="true" />

              {/* Source label */}
              <text x={-12} y={y.bandwidth() / 2} dominantBaseline="middle" textAnchor="end" className="axis-label" aria-hidden="true">
                {d.label}
              </text>

              {/* Energy consumption bar */}
              {hasValue(d.value) && <motion.rect initial={false} animate={{ width: x(d.value) }} transition={reduced ? noMotion : dataTween} x={0} y={0} height={y.bandwidth()} rx={2} fill={energyColors[d.key]} stroke={active?.key === d.key || focused === d.key ? "white" : "none"} strokeWidth={2} aria-hidden="true" />}

              {/* Numerical value */}
              <motion.text initial={false} animate={{ x: x(d.value ?? 0) + 8 }} transition={reduced ? noMotion : dataTween} y={y.bandwidth() / 2} dominantBaseline="middle" className="bar-value" aria-hidden="true">
                {formatNumber(d.value)}
              </motion.text>
            </motion.g>
          ))}
        </g>
      </svg>
      </div>

      {/* Tooltip — visual equivalent of the accessible bar description */}
      {active && row && (
        <div className="chart-tooltip" aria-hidden="true" style={{ left: tooltipLeft, width: tooltipWidth, top: tooltipAbove ? tooltipTop - 8 : tooltipTop + y.bandwidth() + 8, transform: tooltipAbove ? "translateY(-100%)" : undefined }}>
          <strong>{active.label}</strong>
          <div style={{ marginBottom: 8 }}>{row.country} · {row.year}</div>
          <div className="tooltip-line">
            <span className="tooltip-label" style={{ whiteSpace: "normal" }}><i style={{ background: energyColors[active.key] }} />Consumption</span>
            <span className="tooltip-number">{formatUnit(active.value, "TWh")}</span>
          </div>
          <div className="tooltip-line">
            <span className="tooltip-label" style={{ whiteSpace: "normal" }}>Share of energy mix</span>
            <span className="tooltip-number">{share(active)}</span>
          </div>
          <div className="tooltip-line">
            <span className="tooltip-label">Ranking</span>
            <span className="tooltip-number">{rank(active)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

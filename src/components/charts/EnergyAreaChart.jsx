import { motion, useReducedMotion } from 'motion/react';
import { dataTween, noMotion } from '../../config/motion-config';
import { useId, useRef, useState } from 'react';
import { area, bisector, hierarchy, line, max, scaleBand, scaleLinear, stack, sum, treemap } from 'd3';
import { hasValue, complete, completeSum } from '../../config/energy-values';
import { colors } from '../../config/dashboard-theme';
import { energyColors } from '../../config/energy-colors';
import { sources, keys, labelOf } from '../../config/energy-sources';
import { formatNumber, formatPercent } from '../../design-system/eprs-format';
import useWidth from '../../hooks/useChartWidth';
import { YGrid, YAxis, XAxis, UnitLabel, Ring, ChartTooltip } from '../common/ChartElements';
// Shared helpers
const energyColor = key => energyColors[key];
const summaryOf = (row, series = sources) => series.map(s => `${s.label}: ${hasValue(row[s.key]) ? `${formatNumber(row[s.key])} TWh` : 'data unavailable'}`).join('; ');
// Stacked area chart
export default function EnergyAreaChart({ rows, selectedYear, onSelectYear }) {
    // Responsive layout and interaction state
    const [ref, width] = useWidth();
    const svgRef = useRef(null);
    const [selected, setSelected] = useState(null);
    const [focusMode, setFocusMode] = useState(false);
    const descriptionId = useId();
    const reduced = useReducedMotion();
    // Chart dimensions
    const height = 390;
    const margin = { top: 32, right: 24, bottom: 52, left: 80 };
    const w = Math.max(1, width - margin.left - margin.right);
    const h = height - margin.top - margin.bottom;
    // Scales and domains
    const first = rows[0]?.year ?? 1965;
    const last = rows.at(-1)?.year ?? 2024;
    const x = scaleLinear().domain(first === last ? [first - 1, last + 1] : [first, last]).range([0, w]);
    const y = scaleLinear().domain([0, max(rows, d => completeSum(d, keys)) || 1]).nice().range([h, 0]);
    // Stacked series and area generator
    const layers = stack().keys(keys)(rows);
    const makeArea = area().defined(d => complete(d.data, keys)).x(d => x(d.data.year)).y0(d => y(d[0])).y1(d => y(d[1]));
    const row = rows.find(d => d.year === selected) ?? null;
    const bisect = bisector(d => d.year).center;
    // Pointer interaction
    const pointer = e => {
        const rect = svgRef.current?.getBoundingClientRect();
        if (!rect || !rows.length)
            return;
        const px = (e.clientX - rect.left) * width / rect.width - margin.left;
        const index = Math.min(rows.length - 1, Math.max(0, bisect(rows, x.invert(px))));
        setFocusMode(false);
        setSelected(rows[index].year);
    };
    // Keyboard navigation
    const keyboard = e => {
        if (!rows.length) return;
        const i = rows.findIndex(d => d.year === selected);
        let next;
        if (e.key === 'ArrowRight')
            next = i < 0 ? 0 : Math.min(rows.length - 1, i + 1);
        else if (e.key === 'ArrowLeft')
            next = i < 0 ? rows.length - 1 : Math.max(0, i - 1);
        else if (e.key === 'Home')
            next = 0;
        else if (e.key === 'End')
            next = rows.length - 1;
        else if (e.key === 'Escape') {
            setSelected(null);
            return;
        }
        else
            return;
        e.preventDefault();
        setFocusMode(true);
        setSelected(rows[next].year);
    };
    // Chart rendering and accessible status
    return <>
    
      <p id={descriptionId} className="sr-only">Stacked area chart. Focus with Tab; use arrow keys to explore yearly values, Home and End to jump to first or last year, Enter to select the explored year; Escape to dismiss.</p>
    
      {rows.some(d => !complete(d, keys)) && <p className="data-notice">Gaps indicate years with incomplete energy mix data.</p>}
      <div ref={ref} className="chart-body">
      
        <svg ref={svgRef} width="100%" viewBox={`0 0 ${width} ${height}`} role="group" tabIndex={0} aria-label="Stacked energy mix chart" aria-describedby={descriptionId} className="interactive-chart" onKeyDown={e => { if (e.key === 'Enter' && row) { e.preventDefault(); onSelectYear?.(row.year); } else keyboard(e); }} onFocus={() => { setFocusMode(true); setSelected(v => v ?? last); }} onBlur={() => { setFocusMode(false); setSelected(null); }}>
        
          <g transform={`translate(${margin.left},${margin.top})`}>
          
            <UnitLabel />
            <YGrid scale={y} width={w}/>
            <XAxis scale={x} first={first} last={last} height={h} width={w}/>
            <YAxis scale={y}/>
          
            {layers.map(layer => <path className="historical-series" key={layer.key} d={makeArea(layer) ?? ''} fill={energyColor(layer.key)} stroke={colors.background} strokeWidth={0.6} aria-hidden="true"/>)}
          
            {Number.isFinite(selectedYear) && <motion.line initial={false} animate={{ x1: x(selectedYear), x2: x(selectedYear) }} transition={reduced ? noMotion : dataTween} y1={0} y2={h} stroke="#F2CE68" strokeWidth={1.5} strokeDasharray="5 4" pointerEvents="none" aria-hidden="true"/>}
            {row && <line x1={x(row.year)} x2={x(row.year)} y1={0} y2={h} stroke="white" strokeWidth={1} strokeDasharray="3 4" strokeOpacity="0.6" pointerEvents="none" aria-hidden="true"/>}
          
            <rect x={0} y={0} width={w} height={h} fill="transparent" onClick={e => { pointer(e); const rect = svgRef.current?.getBoundingClientRect(); if (rect && rows.length) onSelectYear?.(rows[bisect(rows, x.invert((e.clientX - rect.left) * width / rect.width - margin.left))]?.year); }} onPointerMove={pointer} onPointerLeave={() => { if (!focusMode)
        setSelected(null); }} aria-hidden="true"/>
        
          </g>
      
        </svg>
      
        <ChartTooltip row={row} series={sources} x={row ? Math.max(0, Math.min(width - 264, margin.left + x(row.year) + 12)) : 0} y={42}/>
    
      </div>
    
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {focusMode && row ? `Year ${row.year}. ${summaryOf(row)}` : ''}
      </div>
  
    </>;
}

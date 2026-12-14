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
// Multi-series line chart
export default function EnergyLineChart({ rows, active, setActive, selectedYear, onSelectYear }) {
    // Responsive layout and interaction state
    const [ref, width] = useWidth();
    const svgRef = useRef(null);
    const [selected, setSelected] = useState(null);
    const [focusMode, setFocusMode] = useState(false);
    const descriptionId = useId();
    const reduced = useReducedMotion();
    // Chart dimensions
    const height = 420;
    const margin = { top: 32, right: 24, bottom: 52, left: 80 };
    const w = Math.max(1, width - margin.left - margin.right);
    const h = height - margin.top - margin.bottom;
    // Scales and domains
    const first = rows[0]?.year ?? 1965;
    const last = rows.at(-1)?.year ?? 2024;
    const x = scaleLinear().domain(first === last ? [first - 1, last + 1] : [first, last]).range([0, w]);
    const y = scaleLinear().domain([0, max(rows, d => max(keys, k => d[k])) || 1]).nice().range([h, 0]);
    // Visible series and marker sampling
    const visible = sources.filter(s => active.includes(s.key));
    const markerInterval = width < 600 ? 10 : 5;
    const markerRows = rows.filter(d => d.year % markerInterval === 0 || d.year === first || d.year === last);
    const row = rows.find(d => d.year === selected) ?? null;
    // Line generator and nearest-year lookup
    const path = key => line().defined(d => hasValue(d[key])).x(d => x(d.year)).y(d => y(d[key]))(rows) ?? '';
    const bisect = bisector(d => d.year).center;
    // Pointer interaction
    const selectFromPointer = e => {
        const rect = svgRef.current?.getBoundingClientRect();
        if (!rect || !rows.length)
            return;
        const px = (e.clientX - rect.left) * width / rect.width - margin.left;
        const index = Math.min(rows.length - 1, Math.max(0, bisect(rows, x.invert(px))));
        setFocusMode(false);
        setSelected(rows[index].year);
    };
    // Keyboard navigation
    const onKeyDown = e => {
        if (!rows.length)
            return;
        const current = rows.findIndex(d => d.year === selected);
        let next;
        switch (e.key) {
            case 'ArrowRight':
                next = current < 0 ? 0 : Math.min(rows.length - 1, current + 1);
                break;
            case 'ArrowLeft':
                next = current < 0 ? rows.length - 1 : Math.max(0, current - 1);
                break;
            case 'Home':
                next = 0;
                break;
            case 'End':
                next = rows.length - 1;
                break;
            case 'Escape':
                setSelected(null);
                return;
            default: return;
        }
        e.preventDefault();
        setFocusMode(true);
        setSelected(rows[next].year);
    };
    // Tooltip positioning
    const tooltipWidth = 260;
    const tipX = row ? Math.max(0, Math.min(width - tooltipWidth - 4, margin.left + x(row.year) + 14)) : 0;
    const tipY = 42;
    // Chart rendering and accessible legend
    return <>
    
      <p id={descriptionId} className="sr-only">Interactive energy chart. Use Tab to focus, left and right arrows to move one year, Home and End for the first and last years, and Escape to dismiss details. The legend buttons toggle series.</p>
    
      <div ref={ref} className="chart-body">
      
        <svg ref={svgRef} className="interactive-chart" width="100%" viewBox={`0 0 ${width} ${height}`} role="group" tabIndex={0} aria-label="Energy consumption by source, interactive chart" aria-describedby={descriptionId} onKeyDown={e => { if (e.key === 'Enter' && row) { e.preventDefault(); onSelectYear?.(row.year); } else onKeyDown(e); }} onFocus={() => { setFocusMode(true); setSelected(v => v ?? last); }} onBlur={() => { setFocusMode(false); setSelected(null); }}>
        
          <g transform={`translate(${margin.left},${margin.top})`}>
          
            <UnitLabel />
            <YGrid scale={y} width={w}/>
            <XAxis scale={x} first={first} last={last} height={h} width={w}/>
            <YAxis scale={y}/>
          
            {visible.map(s => <g key={s.key} aria-hidden="true">
            
              <path className="historical-series" d={path(s.key)} fill="none" stroke={energyColor(s.key)} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round"/>
            
              {markerRows.filter(d => hasValue(d[s.key])).map(d => <Ring key={d.year} x={x(d.year)} y={y(d[s.key])} stroke={energyColor(s.key)}/>)}
          
            </g>)}
          
            {Number.isFinite(selectedYear) && <motion.line initial={false} animate={{ x1: x(selectedYear), x2: x(selectedYear) }} transition={reduced ? noMotion : dataTween} y1={0} y2={h} stroke="#F2CE68" strokeWidth={1.5} strokeDasharray="5 4" pointerEvents="none" aria-hidden="true"/>}
            {row && <g aria-hidden="true" pointerEvents="none">
            
              <line x1={x(row.year)} x2={x(row.year)} y1={0} y2={h} stroke="white" strokeOpacity="0.45" strokeDasharray="3 4"/>
            
              {visible.filter(s => hasValue(row[s.key])).map(s => <Ring key={s.key} x={x(row.year)} y={y(row[s.key])} stroke={energyColor(s.key)} selected/>)}
          
            </g>}
          
            <rect x={0} y={0} width={w} height={h} fill="transparent" aria-hidden="true" onClick={e => { selectFromPointer(e); const rect = svgRef.current?.getBoundingClientRect(); if (rect && rows.length) onSelectYear?.(rows[bisect(rows, x.invert((e.clientX - rect.left) * width / rect.width - margin.left))]?.year); }} onPointerMove={selectFromPointer} onPointerLeave={() => { if (!focusMode)
        setSelected(null); }}/>
        
          </g>
      
        </svg>
      
        <ChartTooltip row={row} series={visible} x={tipX} y={tipY}/>
    
      </div>
    
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {focusMode && row ? `Year ${row.year}. ${summaryOf(row, visible)}` : ''}
      </div>
    
      <div className="legend" role="group" aria-label="Show or hide energy sources">
      
        {sources.map(s => <button key={s.key} type="button" aria-pressed={active.includes(s.key)} className={`legend-item ${active.includes(s.key) ? '' : 'inactive'}`} onClick={() => setActive(previous => previous.includes(s.key) ? previous.filter(k => k !== s.key) : [...previous, s.key])}>
        
          <span className="legend-dot" style={{ borderColor: energyColor(s.key) }} aria-hidden="true"/>
          {s.label}
      
        </button>)}
    
      </div>
  
    </>;
}

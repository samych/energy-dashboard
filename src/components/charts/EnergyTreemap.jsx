import { motion, useReducedMotion } from 'motion/react';
import { dataTween, noMotion } from '../../config/motion-config';
import { useId, useRef, useState } from 'react';
import { area, bisector, hierarchy, line, max, scaleBand, scaleLinear, stack, sum, treemap } from 'd3';
import { complete } from '../../config/energy-values';
import { colors } from '../../config/dashboard-theme';
import { energyColors } from '../../config/energy-colors';
import { sources, keys, labelOf } from '../../config/energy-sources';
import { formatNumber, formatPercent } from '../../design-system/eprs-format';
import useWidth from '../../hooks/useChartWidth';
import { YGrid, YAxis, XAxis, UnitLabel, Ring, ChartTooltip } from '../common/ChartElements';
// Colour helper
const energyColor = key => energyColors[key];
const summaryOf = (row, series = sources) => series.map(s => `${s.label}: ${formatNumber(row[s.key])} TWh`).join('; ');
// Treemap chart
export default function EnergyTreemap({ row }) {
    // Responsive layout and interaction state
    const [ref, width] = useWidth();
    const reduced = useReducedMotion();
    const [hover, setHover] = useState(null);
    // Data preparation
    const values = sources.map(s => ({ ...s, value: Math.max(0, row?.[s.key] || 0) })).filter(s => s.value > 0);
    const total = sum(values, d => d.value);
    const height = 340;
    if (!complete(row, keys))
        return <div ref={ref} className="empty-chart" role="status">Energy mix unavailable: one or more source values are missing.</div>;
    if (!total)
        return <div ref={ref} className="empty-chart">Total consumption is zero; no composition to display.</div>;
    // Hierarchy and treemap layout
    const root = hierarchy({ children: values }).sum(d => d.value || 0).sort((a, b) => b.value - a.value);
    treemap().size([width, height]).paddingInner(3).round(true)(root);
    // Chart rendering and accessible details
    return <div ref={ref} className="chart-body">
    
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} role="group" aria-label={`Energy mix composition for ${row.year}`}>
      
        {root.leaves().map(leaf => {
            const d = leaf.data, w = leaf.x1 - leaf.x0, h = leaf.y1 - leaf.y0;
            return <motion.g key={d.key} initial={false} animate={{ x: leaf.x0, y: leaf.y0 }} transition={reduced ? noMotion : dataTween} role="group" tabIndex={0} aria-label={`${d.label}: ${formatNumber(d.value)} TWh, ${formatPercent(d.value / total * 100)}`} onFocus={() => setHover(d.key)} onBlur={() => setHover(null)} onPointerEnter={() => setHover(d.key)} onPointerLeave={() => setHover(null)}>
          
          <motion.rect initial={false} animate={{ width: w, height: h }} transition={reduced ? noMotion : dataTween} rx={3} fill={energyColor(d.key)} stroke={hover === d.key ? 'white' : 'none'} strokeWidth={2}/>
          
          {w > 100 && h > 48 && <g aria-hidden="true" pointerEvents="none">
            
            <text x={10} y={22} className="treemap-label">
              {d.label}
            </text>
            
            <text x={10} y={43} className="treemap-value">
              {formatPercent(d.value / total * 100)}
            </text>
          
          </g>}
          
          <title>{d.label}: {formatNumber(d.value)} TWh ({formatPercent(d.value / total * 100)})</title>
        
        </motion.g>;
        })}
    
      </svg>
    
      <div className="treemap-caption" role="status" aria-live="polite">
      
        {hover ? `${labelOf(hover)}: ${formatNumber(row[hover])} TWh (${formatPercent(row[hover] / total * 100)})` : 'Tab through the rectangles for detailed values.'}
    
      </div>
  
    </div>;
}

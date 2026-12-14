import { colors } from '../../config/dashboard-theme';
import { energyColors } from '../../config/energy-colors';
import { formatNumber } from '../../design-system/eprs-format';
const energyColor = key => energyColors[key];
// Horizontal gridlines
export function YGrid({ scale, width }) {
    return <g aria-hidden="true" pointerEvents="none">
      {scale.ticks(5).map(v => <line key={v} x1={0} x2={width} y1={scale(v)} y2={scale(v)} stroke={colors.grid} strokeOpacity="0.09"/>)}
    </g>;
}
// Vertical axis
export function YAxis({ scale }) {
    return <g aria-hidden="true">
      {scale.ticks(5).map(v => <text key={v} className="axis-label" x={-12} y={scale(v)} dominantBaseline="middle" textAnchor="end">
        {formatNumber(v, 0)}
      </text>)}
    </g>;
}
// Responsive horizontal axis
export function XAxis({ scale, first, last, height, width }) {
    const limit = width < 500 ? 4 : 8;
    const threshold = width < 500 ? 8 : 5;
    const ticks = [...new Set([first, ...scale.ticks(limit).filter(v => v > first + threshold && v < last - threshold), last])];
    return <g transform={`translate(0,${height})`} aria-hidden="true">
      {ticks.map(v => <text key={v} className="axis-label" x={scale(v)} y={26} textAnchor={v === first ? 'start' : v === last ? 'end' : 'middle'}>
        {v}
      </text>)}
    </g>;
}
// Unit label
export function UnitLabel() { return <text x={0} y={-12} className="chart-unit" aria-hidden="true">TWh</text>; }
// Hollow data marker
export function Ring({ x, y, stroke, selected = false }) {
    return <g aria-hidden="true" pointerEvents="none">
    
      <circle cx={x} cy={y} r={selected ? 7.5 : 5.5} fill={colors.background}/>
    
      <circle cx={x} cy={y} r={selected ? 5.2 : 3.5} fill={colors.background} stroke={stroke} strokeWidth={selected ? 2.5 : 2}/>
  
    </g>;
}
// Shared tooltip
export function ChartTooltip({ row, series, x, y }) {
    if (!row || !series.length)
        return null;
    return <div className="chart-tooltip" style={{ left: x, top: y }} aria-hidden="true">
    
      <strong>
        {row.year}
      </strong>
    
      {series.map(s => <div className="tooltip-line" key={s.key}>
      
        <span className="tooltip-label">
          <i style={{ background: energyColor(s.key) }}/>
          {s.label}
        </span>
      
        <span className="tooltip-number">
          {formatNumber(row[s.key])}
        </span>
    
      </div>)}
    
      <span className="tooltip-unit">TWh</span>
  
    </div>;
}

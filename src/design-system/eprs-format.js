// Number formatting
export const formatNumber = (value, digits = 1) => !Number.isFinite(value) ? 'N/A' : new Intl.NumberFormat('en-GB', { maximumFractionDigits: digits }).format(value).replace(/,/g, '\u00A0');
// Percentage formatting
export const formatPercent = (value) => !Number.isFinite(value) ? 'N/A' : `${formatNumber(value, 1)}\u00A0%`;
// Unit formatting
export const formatUnit = (value, unit, digits = 1) => !Number.isFinite(value) ? 'N/A' : `${formatNumber(value, digits)}\u00A0${unit}`;

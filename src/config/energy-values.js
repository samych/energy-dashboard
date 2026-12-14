// Preserve missing observations; never substitute zero for unavailable data.
export const numeric = value => {
  if (value == null || (typeof value === 'string' && !value.trim())) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};
export const hasValue = value => Number.isFinite(value);
export const complete = (row, keys) => !!row && keys.every(k => hasValue(row[k]));
export const completeSum = (row, keys) => complete(row, keys)
  ? keys.reduce((total, key) => total + row[key], 0) : null;

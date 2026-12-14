// Energy source definitions
export const sources = [
    { key: 'coal', label: 'Coal' }, { key: 'oil', label: 'Oil' },
    { key: 'gas', label: 'Natural gas' }, { key: 'nuclear', label: 'Nuclear' },
    { key: 'hydro', label: 'Hydropower' }, { key: 'solar', label: 'Solar' },
    { key: 'wind', label: 'Wind' }, { key: 'biofuel', label: 'Biofuels' },
    { key: 'other_renewable', label: 'Other renewables' }
];
// Derived keys and labels
export const keys = sources.map(s => s.key);
export const renewableKeys = ['hydro', 'solar', 'wind', 'biofuel', 'other_renewable'];
export const labelOf = key => sources.find(s => s.key === key)?.label ?? key;

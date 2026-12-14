
// ==================================================
// EPRS DATAVIZ — GEOGRAPHICAL CONVENTIONS
// ==================================================

// 01 — Country name aliases

export const countryAliases = {
    'Turkey': 'Türkiye',
    'Czech Republic': 'Czechia',
    'Macedonia': 'North Macedonia',
    'Swaziland': 'Eswatini',
    'Cape Verde': 'Cabo Verde',
    'East Timor': 'Timor-Leste',
    'Ivory Coast': 'Côte d’Ivoire',
};


// 02 — EU institutional country code exceptions

export const countryCodeOverrides = {
    'GR': 'EL',
    'GB': 'UK',
};


// 03 — Country name formatting

export const formatCountryName = name =>
    countryAliases[name] ?? name;


// 04 — ISO alpha-2 to EU country code formatting

export const formatCountryCode = code =>
    countryCodeOverrides[code] ?? code;



// 05 — EU-27 protocol order

export const eu27ProtocolOrder = [
    'BE', 'BG', 'CZ', 'DK', 'DE',
    'EE', 'IE', 'EL', 'ES', 'FR',
    'HR', 'IT', 'CY', 'LV', 'LT',
    'LU', 'HU', 'MT', 'NL', 'AT',
    'PL', 'PT', 'RO', 'SI', 'SK',
    'FI', 'SE',
];


// 06 — EU protocol order comparator

export const compareProtocolOrder = (a, b) => {
    const rank = code => {
        const index = eu27ProtocolOrder.indexOf(
            formatCountryCode(code)
        );

        return index === -1
            ? Infinity
            : index;
    };

    return (rank(a) - rank(b))
        || a.localeCompare(b, 'en');
};

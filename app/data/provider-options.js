export const typeFilter = {
    id: 'type', label: 'Type', icon: 'tabler:building-store',
    matches: (provider, type) => provider.type === type,
    options: [
        { value: 'app', label: 'Apps' },
        { value: 'location', label: 'Fysieke locaties' },
    ],
}

export const distanceFilter = {
    id: 'afstand', label: 'Afstand', icon: 'tabler:map-pin',
    matches: (provider, km) => provider.distanceKm != null && provider.distanceKm <= km,
    options: [
        { value: 2, label: 'Binnen 2 km' },
        { value: 5, label: 'Binnen 5 km' },
    ],
}

export function getLocationActions(provider) {
    return [
        { id: 'call', label: 'Bel', icon: 'tabler:phone', message: `Bellen is in deze demo niet mogelijk. Openingstijden: ${provider.openingHours}.` },
        { id: 'directions', label: 'Route', icon: 'tabler:map-pin', message: `Voorbeeldadres — ${provider.address}` },
        { id: 'website', label: 'Website', icon: 'tabler:external-link', href: provider.website, message: 'Dit voorbeeldbedrijf heeft geen website.' },
    ]
}

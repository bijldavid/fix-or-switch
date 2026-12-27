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

export function getAppStoreAction(provider) {
    return {
        id: 'app-store', primary: true, label: 'Bekijk in de App Store',
        icon: 'tabler:brand-appstore', href: provider.appStoreUrl,
    }
}

export function getLocationActions(provider, { booking = false } = {}) {
    return [
        { id: 'call', label: 'Bel', icon: 'tabler:phone', href: provider.phone && `tel:${provider.phone}` },
        { id: 'directions', label: 'Route', icon: 'tabler:map-pin', href: provider.routeUrl },
        ...(booking ? [{ id: 'booking', label: 'Afspraak', icon: 'tabler:calendar', href: provider.bookingUrl }] : []),
        { id: 'website', label: 'Website', icon: 'tabler:external-link', href: provider.website },
    ]
}

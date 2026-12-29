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
    const [longitude, latitude] = provider.mapCoordinates ?? []
    const directions = latitude != null && longitude != null
        ? `https://www.google.com/maps/dir/?api=1&destination=${latitude}%2C${longitude}`
        : provider.routeUrl
    return [
        ...(booking ? [{
            id: 'booking', primary: true, label: 'Afspraak maken', icon: 'tabler:calendar', href: provider.bookingUrl,
        }] : []),
        { id: 'call', label: 'Bel', icon: 'tabler:phone', href: provider.phone && `tel:${provider.phone}` },
        { id: 'directions', label: 'Route', icon: 'tabler:map-pin', href: directions },
        { id: 'website', label: 'Website', icon: 'tabler:external-link', href: provider.website },
    ]
}

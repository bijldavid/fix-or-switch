import { distanceFilter, getAppStoreAction, getLocationActions, typeFilter } from './provider-options.js'
import { formatDistance } from '../utils/provider-display.js'

export const purchaseFilters = [
    typeFilter,
    distanceFilter,
    {
        id: 'prijs', label: 'Prijs', icon: 'tabler:coin-euro',
        matches: (provider, price) => provider.priceFrom != null && provider.priceFrom <= price,
        options: [
            { value: 30, label: 'Tot €30' },
            { value: 50, label: 'Tot €50' },
            { value: 75, label: 'Tot €75' },
            { value: 100, label: 'Tot €100' },
        ],
    },
]

function formatPrice({ priceFrom, priceTo }) {
    if (priceFrom == null) return 'Prijs onbekend'
    return priceTo == null ? `€${priceFrom}` : `€${priceFrom} – €${priceTo}`
}

export function getPurchaseFeatures(provider) {
    return [
        { icon: 'tabler:coin-euro', label: formatPrice(provider) },
        provider.type === 'app'
            ? { icon: 'tabler:world', label: 'Online' }
            : { icon: 'tabler:clock', label: provider.isOpen ? 'Open' : 'Gesloten' },
    ]
}

export function getPurchaseInfo(provider) {
    const { type, category, warranty, assortment, address, openingHours } = provider
    return [
        { icon: 'tabler:world', label: 'Type', value: type === 'app' ? category : 'Fysieke winkel' },
        { icon: 'tabler:cash', label: 'Prijsindicatie', value: formatPrice(provider) },
        { icon: 'tabler:rosette-discount-check-filled', label: 'Garantie', value: warranty },
        { icon: 'tabler:shopping-cart-filled', label: 'Assortiment', value: assortment },
        { icon: 'tabler:map-pin-filled', label: 'Adres', value: address ?? 'N.v.t.' },
        { icon: 'tabler:clock-filled', label: 'Openingstijden', value: openingHours ?? 'N.v.t.' },
    ]
}

export function getPurchaseReasons(provider, product, frequency) {
    return [
        frequency ? `Je hebt je ${product} ${frequency.toLowerCase()} nodig.` : `Je kunt hier een ${product} kopen.`,
        provider.benefit,
        provider.type === 'app'
            ? provider.onlineBenefit
            : `${provider.shortName ?? provider.name} zit op ${formatDistance(provider.distanceKm)} afstand.`,
    ]
}

export function getPurchaseActions(provider, product) {
    const actions = provider.appStoreUrl ? [getAppStoreAction(provider)] : []
    const catalog = { primary: !provider.appStoreUrl, icon: 'tabler:external-link', href: provider.catalogUrl }
    if (provider.type === 'app') {
        return [...actions, { ...catalog, id: 'search', label: `Zoek jouw ${product} op ${provider.name}` }]
    }
    return [
        ...actions,
        { ...catalog, id: 'catalog', label: catalog.primary ? 'Bekijk assortiment' : 'Aanbod' },
        ...getLocationActions(provider),
    ]
}

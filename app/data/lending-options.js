import { distanceFilter, getAppStoreAction, getLocationActions, typeFilter } from './provider-options.js'
import { formatDistance } from '../utils/provider-display.js'

export const lendingFilters = [
    typeFilter,
    distanceFilter,
    {
        id: 'prijs', label: 'Prijs per dag', icon: 'tabler:coin-euro',
        matches: (provider, price) => provider.pricePerDay != null && provider.pricePerDay <= price,
        options: [
            { value: 0, label: 'Gratis' },
            { value: 5, label: 'Tot €5' },
            { value: 10, label: 'Tot €10' },
        ],
    },
    {
        id: 'leenperiode', label: 'Leenperiode', icon: 'tabler:calendar',
        matches: (provider, days) => provider.maxDays != null && provider.maxDays >= days,
        options: [
            { value: 1, label: 'Een dag' },
            { value: 2, label: 'Een weekend' },
            { value: 7, label: 'Een week' },
            { value: 8, label: 'Langer' },
        ],
    },
]

function formatDeposit(deposit, compact = false) {
    if (deposit == null) return compact ? 'Borg in overleg' : 'In overleg'
    if (deposit === 0) return 'Geen borg'
    return compact ? `€${deposit} borg` : `€${deposit}`
}

export function getLendingFeatures(provider) {
    const { deposit, type, isOpen } = provider
    return [
        { icon: 'tabler:coin-euro', label: formatDeposit(deposit, true) },
        type === 'app'
            ? { icon: 'tabler:world', label: 'Online' }
            : { icon: 'tabler:calendar', label: isOpen ? 'Open' : 'Gesloten' },
    ]
}

export function getLendingInfo(provider) {
    const { type, pricePerDay, deposit, maxDays, address, openingHours } = provider
    const price = pricePerDay == null ? 'In overleg' : pricePerDay === 0 ? 'Gratis' : `€${pricePerDay} per dag`
    return [
        { icon: 'tabler:world', label: 'Type', value: type === 'app' ? 'Digitaal leenpunt' : 'Fysiek leenpunt' },
        { icon: 'tabler:cash', label: 'Leenkosten', value: price },
        { icon: 'tabler:coin-euro-filled', label: 'Borg', value: formatDeposit(deposit) },
        { icon: 'tabler:calendar', label: 'Leenperiode', value: maxDays == null ? 'In overleg' : `Tot ${maxDays} dagen` },
        { icon: 'tabler:map-pin-filled', label: 'Adres', value: address ?? 'N.v.t.' },
        { icon: 'tabler:clock-filled', label: 'Openingstijden', value: openingHours ?? 'N.v.t.' },
    ]
}

export function getLendingReasons(provider, product, frequency) {
    return [
        frequency ? `Je hebt je ${product} ${frequency.toLowerCase()} nodig.` : `Je kunt hier een ${product} lenen of huren.`,
        provider.type === 'app'
            ? 'Je spreekt zelf met de eigenaar af wanneer je het gereedschap ophaalt.'
            : `${provider.shortName ?? provider.name} zit op ${formatDistance(provider.distanceKm)} afstand.`,
        provider.benefit,
    ]
}

export function getLendingActions(provider, product) {
    const primary = getLendingPrimaryAction(provider, product)
    if (provider.type === 'app') return [primary]
    return [primary, ...getLocationActions(provider)]
}

function getLendingPrimaryAction(provider, product) {
    if (provider.appStoreUrl) return getAppStoreAction(provider)
    if (provider.action === 'search') {
        return { id: 'search', primary: true, label: `Zoek jouw ${product} op ${provider.name}`, icon: 'tabler:external-link' }
    }
    if (provider.action === 'ask') {
        return { id: 'ask', primary: true, label: 'Vraag naar beschikbaarheid', icon: 'tabler:phone' }
    }
    return { id: 'catalog', primary: true, label: 'Bekijk assortiment', icon: 'tabler:external-link' }
}

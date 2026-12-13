import { formatDistance } from '../utils/provider-display.js'

export const lendingFilters = [
    {
        id: 'type', label: 'Type', icon: 'tabler:building-store',
        matches: (provider, type) => provider.type === type,
        options: [
            { value: 'app', label: 'Apps' },
            { value: 'location', label: 'Fysieke locaties' },
        ],
    },
    {
        id: 'afstand', label: 'Afstand', icon: 'tabler:map-pin',
        matches: (provider, km) => provider.distanceKm != null && provider.distanceKm <= km,
        options: [
            { value: 2, label: 'Binnen 2 km' },
            { value: 5, label: 'Binnen 5 km' },
        ],
    },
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
    const primary = { ...getLendingPrimaryAction(provider, product), primary: true }
    if (provider.type === 'app') return [primary]
    return [
        primary,
        { id: 'call', label: 'Bel', icon: 'tabler:phone', message: `Bellen is in deze demo niet mogelijk. Openingstijden: ${provider.openingHours}.` },
        { id: 'directions', label: 'Route', icon: 'tabler:map-pin', message: `Voorbeeldadres — ${provider.address}` },
        { id: 'website', label: 'Website', icon: 'tabler:external-link', message: 'Dit voorbeeldbedrijf heeft geen website.' },
    ]
}

function getLendingPrimaryAction(provider, product) {
    if (provider.action === 'search') {
        return { id: 'search', label: `Zoek jouw ${product} op ${provider.name}`, icon: 'tabler:external-link',
            message: `In de volledige versie zoek je hier naar een ${product} op ${provider.name}.` }
    }
    if (provider.action === 'ask') {
        return { id: 'ask', label: 'Vraag naar beschikbaarheid', icon: 'tabler:phone',
            message: `Dit leenpunt deelt geen actuele voorraad. Bel tijdens de openingstijden (${provider.openingHours}). Bellen is in deze demo niet mogelijk.` }
    }
    return { id: 'catalog', label: 'Bekijk assortiment', icon: 'tabler:external-link', message: provider.catalog.join(' · ') }
}

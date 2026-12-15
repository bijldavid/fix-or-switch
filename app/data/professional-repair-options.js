import { formatPrice, formatDuration } from './repair-companies.js'
import { formatDistance } from '../utils/provider-display.js'

export const professionalRepairFilters = [
    {
        id: 'afstand',
        matches: (provider, km) => provider.distanceKm <= km,
        label: 'Afstand',
        icon: 'tabler:map-pin',
        options: [
            { value: 2, label: 'Binnen 2 km' },
            { value: 5, label: 'Binnen 5 km' },
            { value: 10, label: 'Binnen 10 km' },
        ],
    },
    {
        id: 'prijs',
        matches: (provider, price) => provider.priceFrom <= price,
        label: 'Prijs',
        icon: 'tabler:coin-euro',
        options: [
            { value: 25, label: 'Tot € 25' },
            { value: 50, label: 'Tot € 50' },
            { value: 100, label: 'Tot € 100' },
        ],
    },
    {
        id: 'snelheid',
        matches: (provider, days) => provider.daysMin <= days,
        label: 'Snelheid',
        icon: 'tabler:bolt',
        options: [
            { value: 2, label: 'Binnen 2 dagen' },
            { value: 5, label: 'Binnen 5 dagen' },
        ],
    },
]

export function getProfessionalRepairFeatures(company) {
    return [
        { icon: 'tabler:coin-euro', label: formatPrice(company, true) },
        { icon: 'tabler:calendar', label: formatDuration(company) },
    ]
}

export function getProfessionalRepairReasons(company, product, frequency) {
    return [
        frequency
            ? `Je hebt je ${product} ${frequency.toLowerCase()} nodig.`
            : `De prijsindicatie is ${formatPrice(company, true).toLowerCase()}.`,
        company.benefit,
        `Op ${formatDistance(company.distanceKm)} afstand, met een reparatieduur van ${formatDuration(company)}.`,
    ]
}

export function getProfessionalRepairActions(company) {
    const { phone, address, openingHours, appointment, bookingUrl, website, routeUrl } = company
    return [
        { id: 'call', label: 'Bel', icon: 'tabler:phone', href: phone && `tel:${phone}`,
            message: `Geen telefoonnummer beschikbaar in de demo. Open op ${openingHours}.` },
        { id: 'directions', label: 'Route', icon: 'tabler:map-pin', href: routeUrl,
            message: `Voorbeeldadres — ${address}` },
        { id: 'booking', label: 'Afspraak', icon: 'tabler:calendar', href: bookingUrl,
            message: `Op afspraak · ${appointment}. Online reserveren is niet beschikbaar in de demo.` },
        { id: 'website', label: 'Website', icon: 'tabler:external-link', href: website,
            message: 'Voor dit voorbeeldbedrijf is geen website beschikbaar.' },
    ]
}

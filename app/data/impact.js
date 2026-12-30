import { professionalRepairFlow, homeRepairFlow, lendingFlow, secondhandFlow, newFlow } from './provider-flows.js'
import { findItem } from './search-items.js'
import { modelPrice } from './product-models.js'

const notPurchased = { id: 'niet-gekocht', title: 'Niet gekocht' }

function option({ id, title }, color, icon, recordedLabel = title, shortLabel = title) {
    return { id, label: title, shortLabel, recordedLabel, color, icon }
}

export const impactOptions = [
    option(professionalRepairFlow, '#D174CB', 'fos:repair-person'),
    option(homeRepairFlow, '#CE6464', 'tabler:tool', 'Zelf gerepareerd'),
    option(lendingFlow, '#DFCC76', 'tabler:users', 'Geleend / gehuurd'),
    option(secondhandFlow, '#95DA6D', 'tabler:refresh', 'Tweedehands gekocht', 'Tweedehands'),
    option(newFlow, '#88BEC9', 'tabler:shopping-cart', 'Nieuw gekocht'),
    option(notPurchased, '#6699D3', 'tabler:shopping-cart-off'),
]

export const impactById = Object.fromEntries(impactOptions.map(option => [option.id, option]))

const euros = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' })
const wholeEuros = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const number = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 })

export function formatCO2(kg) {
    return `${number.format(kg)} kg CO₂e`
}

export function formatEstimatedCO2(kg) {
    return formatCO2(kg < 1 ? kg : Math.round(kg))
}

export function formatEuros(cents) {
    return Number.isSafeInteger(cents) ? euros.format(cents / 100) : ''
}

export function shortPrice(cents) {
    return Number.isSafeInteger(cents) && cents % 100 === 0 ? wholeEuros.format(cents / 100) : formatEuros(cents)
}

export function formatEstimatedEuros(cents) {
    if (!Number.isSafeInteger(cents)) return ''
    if (cents > 0 && cents < 100) return '< ' + wholeEuros.format(1)
    return wholeEuros.format(cents / 100)
}

export function formatDifference(cents) {
    const amount = formatEstimatedEuros(Math.abs(cents))
    if (cents && Math.abs(cents) < 100) return amount + (cents > 0 ? ' voordeel' : ' nadeel')
    const sign = cents > 0 ? '+' : cents < 0 ? '−' : ''
    return sign + amount
}

// Fictieve nieuwprijzen in euro's en uitstoot in kg CO₂e voor de demo.
// Producten zonder eigen voorbeeld gebruiken de waarde van hun categorie.
const categoryExamples = {
    gereedschap: { price: 90, kg: 22 },
    elektronica: { price: 150, kg: 40 },
    huishouden: { price: 210, kg: 58 },
    keuken: { price: 65, kg: 18 },
    kleding: { price: 50, kg: 12 },
    meubels: { price: 170, kg: 48 },
    tuin: { price: 110, kg: 30 },
    vervoer: { price: 450, kg: 96 },
    sport: { price: 85, kg: 20 },
    muziek: { price: 180, kg: 38 },
    baby: { price: 120, kg: 28 },
}

const productExamples = {
    Boormachine: { price: 75, kg: 24 },
    Accuboormachine: { price: 110, kg: 32 },
    Schuurmachine: { price: 60, kg: 16 },
    Hamer: { price: 15, kg: 3 },
    Schroevendraaier: { price: 8, kg: 2 },
    Rolmaat: { price: 10, kg: 2 },
    Laptop: { price: 850, kg: 220 },
    Camera: { price: 440, kg: 70 },
    Telefoon: { price: 500, kg: 65 },
    Koptelefoon: { price: 110, kg: 12 },
    Oortjes: { price: 70, kg: 8 },
    Koffiezetapparaat: { price: 100, kg: 30 },
    Waterkoker: { price: 35, kg: 9 },
    Wasmachine: { price: 600, kg: 240 },
    Koelkast: { price: 500, kg: 200 },
    Bank: { price: 800, kg: 160 },
    Sokken: { price: 6, kg: 1 },
    Fiets: { price: 550, kg: 90 },
    'Elektrische fiets': { price: 2000, kg: 180 },
    Fietshelm: { price: 45, kg: 5 },
    Auto: { price: 25000, kg: 6000 },
}

// Ook het vermeden aandeel en de autovergelijking zijn verzonnen.
const avoidedShare = {
    [professionalRepairFlow.id]: 0.7,
    [homeRepairFlow.id]: 0.8,
    [lendingFlow.id]: 0.9,
    [secondhandFlow.id]: 0.6,
}
export const carKmPerKg = 5

function estimateChoice(choice) {
    const { term, outcome, brand, paidCents } = choice
    if (outcome === newFlow.id) return { choice, reason: 'Nieuw gekocht' }
    if (outcome === notPurchased.id) return { choice, reason: 'Niet gekocht' }

    const item = findItem(term)
    const example = item && (productExamples[term] ?? categoryExamples[item.category])
    const newPrice = modelPrice(term, brand) ?? example?.price
    const newCents = Number.isFinite(newPrice) ? newPrice * 100 : null
    const spentCents = Number.isSafeInteger(paidCents) && paidCents >= 0 ? paidCents : null
    const entry = { choice }

    // Bij tijdelijk gebruik is het verschil met de nieuwprijs geen besparing.
    if (outcome === lendingFlow.id) {
        entry.access = { newCents, spentCents }
    } else if (newCents === null) {
        entry.reason = 'Geen schatting beschikbaar'
    } else if (spentCents === null) {
        entry.reason = 'Geen bedrag ingevuld'
    } else {
        entry.money = { newCents, spentCents, savedCents: newCents - spentCents }
    }

    if (!example) return { ...entry, reason: 'Geen schatting beschikbaar' }

    const share = avoidedShare[outcome]
    entry.environment = {
        newKg: example.kg,
        percent: Math.round(share * 100),
        kg: Math.round(example.kg * share * 10) / 10,
    }
    return entry
}

export function summarizeImpact(choices) {
    const counts = Object.fromEntries(impactOptions.map(({ id }) => [id, 0]))
    const environment = { count: 0, kg: 0, km: 0 }
    const money = { count: 0, spentCents: 0, newCents: 0, savedCents: 0 }
    const access = { count: 0, paidCount: 0, spentCents: null, newCents: 0 }

    const entries = choices.filter(choice => Object.hasOwn(counts, choice.outcome)).map(estimateChoice)
    for (const entry of entries) {
        counts[entry.choice.outcome]++
        if (entry.environment) {
            environment.count++
            environment.kg += entry.environment.kg
        }
        if (entry.money) {
            money.count++
            money.spentCents += entry.money.spentCents
            money.newCents += entry.money.newCents
            money.savedCents += entry.money.savedCents
        }
        if (entry.access) {
            access.count++
            const { spentCents, newCents } = entry.access
            if (spentCents !== null) {
                access.paidCount++
                access.spentCents = (access.spentCents ?? 0) + spentCents
            }
            if (newCents === null) access.newCents = null
            else if (access.newCents !== null) access.newCents += newCents
        }
    }

    environment.kg = Math.round(environment.kg * 10) / 10
    environment.km = Math.round(environment.kg * carKmPerKg)
    return { counts, environment, money, access, entries }
}

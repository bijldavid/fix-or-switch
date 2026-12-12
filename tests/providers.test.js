import test from 'node:test'
import assert from 'node:assert/strict'
import { getProviderFlow, providerPath, repairFlow } from '../app/data/provider-flows.js'
import { getPracticalInfo, getRepairCompany, getReviews } from '../app/data/repair-companies.js'
import { getRepairActions, getRepairFeatures, getRepairReasons, repairFilters } from '../app/data/repair-options.js'
import { formatDistance, starIcon } from '../app/utils/provider-display.js'

test('Elke reparateur heeft één unieke, direct te openen detailbestemming', () => {
    const { providers } = repairFlow
    const paths = providers.map(provider => providerPath(repairFlow, provider.id))
    assert.equal(new Set(paths).size, providers.length)
    for (const provider of providers) {
        assert.equal(getRepairCompany(provider.id), provider)
        assert.equal(providerPath(repairFlow, provider.id), '/repareren/' + provider.id)
    }
    assert.equal(getProviderFlow(repairFlow.id), repairFlow)
    assert.equal(getRepairCompany('onbekend'), undefined)
    assert.equal(getProviderFlow('onbekend'), undefined)
})

test('Een andere flow kan dezelfde slug onder een ander overzicht gebruiken', () => {
    const flow = { overviewPath: '/lenen/aanbod' }
    assert.equal(providerPath(flow, 'winkel'), '/lenen/aanbod/winkel')
    assert.notEqual(providerPath(flow, 'winkel'), providerPath(repairFlow, 'winkel'))
})

test('Filters gebruiken de ondergrens en nemen een exacte grenswaarde mee', () => {
    const company = { distanceKm: 2, priceFrom: 25, priceTo: 45, daysMin: 2, daysMax: 4 }
    const limits = { afstand: 2, prijs: 25, snelheid: 2 }
    for (const filter of repairFilters) {
        assert.ok(filter.matches(company, limits[filter.id]))
        assert.ok(!filter.matches(company, limits[filter.id] - 1))
    }
})

test('Kaartje, motivatie en praktische info volgen dezelfde bedrijfsgegevens', () => {
    const company = { ...repairFlow.providers[0], priceFrom: 17, priceTo: 39, distanceKm: 2.5 }
    const [price, duration] = getRepairFeatures(company)
    const info = Object.fromEntries(getPracticalInfo(company).map(row => [row.label, row.value]))
    assert.equal(price.label, '€17 – 39')
    assert.equal(info.Prijsindicatie, '€17,00 – 39,00')
    assert.equal(info.Reparatieduur, duration.label)
    assert.equal(info.Afstand, formatDistance(company.distanceKm))
    const reasons = getRepairReasons(company, 'boormachine', 'Eenmalig')
    assert.ok(reasons.some(text => text.includes('boormachine eenmalig')))
    assert.ok(reasons.some(text => text.includes(info.Afstand)))
})

test('Acties hebben een bestemming of demo-uitleg en de reviewselectie blijft stabiel', () => {
    for (const company of repairFlow.providers) {
        const actions = getRepairActions(company)
        assert.equal(actions.length, 4)
        assert.ok(actions.every(action => action.href || action.message))
        const reviews = getReviews(company)
        assert.equal(reviews.length, 6)
        assert.deepEqual(reviews, getReviews({ ...company }))
        assert.ok(reviews.every(review => review.text.includes(company.shortName ?? company.name)))
    }
    assert.equal(starIcon(4.5, 5), 'tabler:star-half-filled')
})

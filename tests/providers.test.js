import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import {
    getMapLocations, getProviderFlow, homeRepairFlow, lendingFlow, newFlow,
    providerPath, professionalRepairFlow, secondhandFlow,
} from '../app/data/provider-flows.js'
import { getPracticalInfo, getRepairCompany, getReviews } from '../app/data/repair-companies.js'
import {
    getProfessionalRepairActions,
    getProfessionalRepairFeatures,
    getProfessionalRepairReasons,
    professionalRepairFilters,
} from '../app/data/professional-repair-options.js'
import { formatDistance, starIcon } from '../app/utils/provider-display.js'

test('Elke reparateur heeft één unieke, direct te openen detailbestemming', () => {
    const { providers } = professionalRepairFlow
    assert.equal(professionalRepairFlow.startPath, '/laten-repareren')
    assert.equal(professionalRepairFlow.startPath, '/' + professionalRepairFlow.id)
    const paths = providers.map(provider => providerPath(professionalRepairFlow, provider.id))
    assert.equal(new Set(paths).size, providers.length)
    for (const provider of providers) {
        assert.equal(getRepairCompany(provider.id), provider)
        assert.equal(providerPath(professionalRepairFlow, provider.id), '/laten-repareren/' + provider.id)
    }
    assert.equal(getProviderFlow(professionalRepairFlow.id), professionalRepairFlow)
    assert.equal(getRepairCompany('onbekend'), undefined)
    assert.equal(getProviderFlow('onbekend'), undefined)
})

test('Zelf repareren heeft een eigen route zonder aanbieders', () => {
    assert.equal(getProviderFlow('zelf-repareren'), homeRepairFlow)
    assert.equal(homeRepairFlow.startPath, '/zelf-repareren')
    assert.deepEqual(homeRepairFlow.providers, [])
})

test('Aanbieders hebben een logo of initialen en verwijzen naar bestaande afbeeldingen', () => {
    for (const flow of [professionalRepairFlow, lendingFlow, secondhandFlow, newFlow]) {
        for (const provider of flow.providers) {
            assert.ok(provider.logo || provider.initials, provider.id)
            for (const path of [provider.logo, provider.banner]) {
                if (path) assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), path)
            }
        }
    }
})

test('Elke kaart toont alle fysieke locaties en onderscheidt de gekozen richting', () => {
    const flows = [professionalRepairFlow, lendingFlow, secondhandFlow, newFlow]
    const expected = flows.flatMap(flow => flow.providers.filter(provider => provider.mapCoordinates))
    for (const current of flows) {
        const locations = getMapLocations(current.id)
        assert.equal(locations[0].flow, current)
        assert.equal(locations.length, expected.length)
        assert.deepEqual(new Set(locations.map(location => location.provider)), new Set(expected))

        for (const { provider, flow, active, to } of locations) {
            assert.ok(flow.providers.includes(provider))
            assert.equal(active, flow === current)
            if (active) {
                assert.equal(to, providerPath(flow, provider.id))
            } else {
                const url = new URL(to, 'https://example.test')
                assert.equal(url.pathname, flow.overviewPath)
                assert.equal(url.searchParams.get('locatie'), provider.id)
            }
        }
    }
})

test('Een andere flow kan dezelfde slug onder een ander overzicht gebruiken', () => {
    const flow = { overviewPath: '/lenen/aanbod' }
    assert.equal(providerPath(flow, 'winkel'), '/lenen/aanbod/winkel')
    assert.notEqual(providerPath(flow, 'winkel'), providerPath(professionalRepairFlow, 'winkel'))
})

test('Filters gebruiken de ondergrens en nemen een exacte grenswaarde mee', () => {
    const company = { distanceKm: 2, priceFrom: 25, priceTo: 45, daysMin: 2, daysMax: 4 }
    const limits = { afstand: 2, prijs: 25, snelheid: 2 }
    for (const filter of professionalRepairFilters) {
        assert.ok(filter.matches(company, limits[filter.id]))
        assert.ok(!filter.matches(company, limits[filter.id] - 1))
    }
})

test('Kaartje, motivatie en praktische info volgen dezelfde bedrijfsgegevens', () => {
    const company = { ...professionalRepairFlow.providers[0], priceFrom: 17, priceTo: 39, distanceKm: 2.5 }
    const [price, duration] = getProfessionalRepairFeatures(company)
    const info = Object.fromEntries(getPracticalInfo(company).map(row => [row.label, row.value]))
    assert.equal(price.label, '€17 – 39')
    assert.equal(info.Prijsindicatie, '€17,00 – 39,00')
    assert.equal(info.Reparatieduur, duration.label)
    assert.equal(info.Afstand, formatDistance(company.distanceKm))
    const reasons = getProfessionalRepairReasons(company, 'boormachine', 'Eenmalig')
    assert.ok(reasons.some(text => text.includes('boormachine eenmalig')))
    assert.ok(reasons.some(text => text.includes(info.Afstand)))
})

test('Alle reparateurs tonen eerst de afspraakknop en openen de kaartlocatie in Google Maps', () => {
    for (const company of professionalRepairFlow.providers) {
        const [primary, ...actions] = getProfessionalRepairActions(company)
        assert.equal(primary.id, 'booking')
        assert.equal(primary.primary, true)
        assert.deepEqual(actions.map(action => action.id), ['call', 'directions', 'website'])
        assert.ok(actions.every(action => !action.primary))
        const route = new URL(actions[1].href)
        assert.equal(route.origin + route.pathname, 'https://www.google.com/maps/dir/')
        assert.equal(route.searchParams.get('destination'), [...company.mapCoordinates].reverse().join(','))
        assert.equal(actions.at(-1).href, company.website)
    }
})

test('De reviewselectie blijft stabiel', () => {
    for (const company of professionalRepairFlow.providers) {
        const reviews = getReviews(company)
        assert.equal(reviews.length, 6)
        assert.deepEqual(reviews, getReviews({ ...company }))
        assert.ok(reviews.every(review => review.text.includes(company.shortName ?? company.name)))
    }
    assert.equal(starIcon(4.5, 5), 'tabler:star-half-filled')
})

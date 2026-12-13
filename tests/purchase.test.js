import test from 'node:test'
import assert from 'node:assert/strict'
import { getProvider, getProviderFlow, newFlow, providerPath, secondhandFlow } from '../app/data/provider-flows.js'
import { getPurchaseReviews } from '../app/data/purchase-providers.js'
import {
    getPurchaseActions, getPurchaseFeatures, getPurchaseInfo, getPurchaseReasons, purchaseFilters,
} from '../app/data/purchase-options.js'
import { formatDistance } from '../app/utils/provider-display.js'

const filters = Object.fromEntries(purchaseFilters.map(group => [group.id, group.matches]))

test('Beide koopkeuzes openen direct hun eigen aanbod en herkennen alleen eigen aanbieders', () => {
    for (const flow of [secondhandFlow, newFlow]) {
        assert.equal(getProviderFlow(flow.id), flow)
        assert.equal(flow.startPath, '/' + flow.id)
        assert.equal(flow.overviewPath, flow.startPath)
        assert.ok(flow.providers.some(provider => provider.type === 'app'))
        assert.ok(flow.providers.some(provider => provider.type === 'location'))
        for (const provider of flow.providers) {
            assert.equal(getProvider(flow.id, provider.id), provider)
            assert.equal(providerPath(flow, provider.id), flow.startPath + '/' + provider.id)
        }
    }
    assert.equal(getProvider('nieuw', 'marktplaats'), undefined)
    assert.equal(getProvider('tweedehands', 'bol'), undefined)
})

test('Prijsfilter gebruikt de ondergrens van een prijsbereik en telt onbekende prijzen niet mee', () => {
    assert.deepEqual(Object.keys(filters), ['type', 'afstand', 'prijs'])
    const app = getProvider('tweedehands', 'marktplaats')
    assert.ok(filters.prijs(app, 30))
    assert.ok(!filters.prijs(app, 29))
    assert.ok(!filters.prijs({ priceFrom: null }, 100))
    assert.equal(getPurchaseFeatures(app)[0].label, '€30 – €60')
    assert.equal(getPurchaseFeatures(getProvider('nieuw', 'gamma-amsterdam-oost'))[0].label, '€65')
})

test('Kaart, detail en contactacties onderscheiden winkels van online aanbieders', () => {
    for (const provider of [...secondhandFlow.providers, ...newFlow.providers]) {
        const [price, status] = getPurchaseFeatures(provider)
        const info = Object.fromEntries(getPurchaseInfo(provider).map(row => [row.label, row.value]))
        const [primary, ...contacts] = getPurchaseActions(provider, 'boormachine')
        const reasons = getPurchaseReasons(provider, 'boormachine', 'Regelmatig')
        const reviews = getPurchaseReviews(provider)
        assert.equal(info.Prijsindicatie, price.label)
        assert.ok(info.Garantie && info.Assortiment)
        assert.ok(reasons.every(Boolean))
        assert.ok(reasons.some(text => text.includes('boormachine regelmatig')))
        assert.equal(primary.primary, true)
        assert.ok([primary, ...contacts].every(action => action.href || action.message))
        if (filters.type(provider, 'app')) {
            assert.equal(provider.mapCoordinates, undefined)
            assert.ok(!filters.afstand(provider, 5))
            assert.equal(status.label, 'Online')
            assert.equal(primary.id, 'search')
            assert.match(primary.href, /^https:\/\//)
            assert.match(provider.appStoreUrl, /^https:\/\/apps\.apple\.com\//)
            assert.deepEqual(contacts, [])
            assert.deepEqual(reviews, [])
            assert.ok(!provider.reviewCount)
        } else {
            assert.equal(provider.mapCoordinates.length, 2)
            assert.ok(filters.afstand(provider, provider.distanceKm))
            assert.ok(reasons.some(text => text.includes(formatDistance(provider.distanceKm))))
            assert.equal(info.Type, 'Fysieke winkel')
            assert.equal(primary.id, 'catalog')
            assert.deepEqual(contacts.map(action => action.id), ['call', 'directions', 'website'])
            assert.ok(reviews.length > 0 && reviews.length <= provider.reviewCount)
        }
    }
})

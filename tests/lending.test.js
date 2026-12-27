import test from 'node:test'
import assert from 'node:assert/strict'
import { getProviderFlow, lendingFlow, providerPath } from '../app/data/provider-flows.js'
import { getLendingProvider, getLendingReviews } from '../app/data/lending-providers.js'
import { getLendingActions, getLendingFeatures, getLendingInfo, lendingFilters } from '../app/data/lending-options.js'

test('De hoofdactie staat vooraan en alleen fysieke leenpunten krijgen contactknoppen', () => {
    for (const provider of lendingFlow.providers) {
        const [primary, ...contacts] = getLendingActions(provider, 'boormachine')
        assert.equal(primary.primary, true)
        if (provider.id === 'peerby') {
            assert.equal(primary.id, 'app-store')
            assert.equal(primary.href, 'https://apps.apple.com/nl/app/peerby/id611218631')
        } else {
            assert.equal(primary.id, provider.action)
            assert.equal(primary.href, undefined)
        }
        assert.ok(contacts.every(action => !action.primary))
        assert.deepEqual(contacts.map(action => action.id), provider.type === 'app' ? [] : ['call', 'directions', 'website'])
    }
})

test('Alle leenopties hebben een eigen detailpagina en alleen locaties hebben een kaartpin', () => {
    const { providers } = getProviderFlow('lenen-huren')
    assert.ok(providers.some(provider => provider.type === 'app'))
    assert.ok(providers.some(provider => provider.type === 'location'))
    for (const provider of providers) {
        assert.equal(getLendingProvider(provider.id), provider)
        assert.equal(providerPath(lendingFlow, provider.id), '/lenen-huren/aanbod/' + provider.id)
        assert.equal(!!provider.mapCoordinates, provider.type === 'location')
        assert.equal(provider.distanceKm != null, provider.type === 'location')
        assert.equal(getLendingReviews(provider).length, provider.reviewCount ?? 0)
    }
    assert.equal(getLendingProvider('onbekend'), undefined)
})

test('Borg, leenkosten en duur blijven consistent bij gratis lenen en bedragen in overleg', () => {
    const filters = Object.fromEntries(lendingFilters.map(group => [group.id, group.matches]))
    const peerby = getLendingProvider('peerby')
    const blueThumb = getLendingProvider('blue-thumb')
    assert.ok(filters.type(peerby, 'app'))
    assert.ok(!filters.afstand(peerby, 5))
    assert.ok(!filters.prijs(peerby, 0))
    assert.ok(filters.prijs(getLendingProvider('buurtklus'), 0))
    assert.ok(!filters.prijs(blueThumb, 0))
    assert.ok(filters.leenperiode(blueThumb, 7))
    assert.ok(!filters.leenperiode(blueThumb, 8))
    const info = Object.fromEntries(getLendingInfo(blueThumb).map(row => [row.label, row.value]))
    assert.equal(info.Borg, 'Geen borg')
    assert.equal(getLendingFeatures(blueThumb)[0].label, info.Borg)
    assert.equal(info.Leenkosten, '€4 per dag')
})

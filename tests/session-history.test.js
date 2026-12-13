import test from 'node:test'
import assert from 'node:assert/strict'
import { getProvider, getProviderFlow, providerPath } from '../app/data/provider-flows.js'
import { findItem, getIcon } from '../app/data/search-items.js'
import { demoVisits, groupSessionsByDate } from '../app/data/session-history.js'

test('De vijf demosessies openen verschillende aanbieders in alle vier de richtingen', () => {
    const visits = demoVisits()
    const paths = visits.map(visit => {
        const provider = getProvider(visit.flow, visit.id)
        assert.ok(provider && visit.situation && visit.frequency)
        return providerPath(getProviderFlow(visit.flow), provider.id)
    })
    assert.equal(visits.length, 5)
    assert.equal(new Set(paths).size, 5)
    assert.equal(new Set(visits.map(visit => visit.flow)).size, 4)
})

test('De demosessies tonen vijf herkenbare apparaten met verschillende iconen', () => {
    const icons = demoVisits().map(({ term }) => getIcon(findItem(term)))
    assert.ok(icons.every(Boolean))
    assert.equal(new Set(icons).size, 5)
})

test('Gisteren volgt de lokale kalender, ook over de jaargrens en bij de wisseling van zomertijd', () => {
    for (const now of [new Date(2027, 0, 1, 0, 15), new Date(2026, 2, 30, 0, 15), new Date(2026, 9, 25, 23, 45)]) {
        const visits = demoVisits(now)
        const expected = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
        assert.equal(new Date(visits[0].visitedAt).toDateString(), expected.toDateString())
        const groups = groupSessionsByDate(visits, now)
        assert.deepEqual([...groups.keys()], ['Gisteren', 'Eerder'])
        assert.equal(groups.get('Gisteren').length, 1)
        assert.equal(groups.get('Eerder').length, 4)
        visits[0].visitedAt = now.toISOString()
        assert.deepEqual([...groupSessionsByDate(visits, now).keys()], ['Vandaag', 'Eerder'])
    }
})

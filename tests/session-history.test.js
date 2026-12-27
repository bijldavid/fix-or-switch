import test from 'node:test'
import assert from 'node:assert/strict'
import { getProvider, getProviderFlow, providerPath } from '../app/data/provider-flows.js'
import { findItem, getIcon } from '../app/data/search-items.js'
import {
    choicesBySession, demoVisits, getFavoriteCards, groupSessionsByDate, pendingSessions, readFavorites, sessionId,
    toggleSavedProvider,
} from '../app/data/session-history.js'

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

test('De favorieten tonen de nieuwste bewaarde aanbieder eerst, met dezelfde kaart en link als in het aanbod', () => {
    const now = new Date(2026, 11, 27, 10)
    const yesterday = new Date(2026, 11, 26, 22)
    let records = toggleSavedProvider([], 'lenen-huren', 'peerby', yesterday)
    records = toggleSavedProvider(records, 'nieuw', 'gamma-amsterdam-oost', now)
    records = toggleSavedProvider(records, 'tweedehands', 'vinted', now)
    const cards = getFavoriteCards(readFavorites(JSON.parse(JSON.stringify(records))))
    assert.deepEqual(cards.map(entry => entry.provider.to), [
        '/tweedehands/vinted', '/nieuw/gamma-amsterdam-oost', '/lenen-huren/aanbod/peerby',
    ])
    assert.ok(cards.every(entry => entry.provider.features.length === 2))
    assert.equal(cards[0].provider.badge, 'APP')
    assert.equal(cards[1].provider.badge, undefined)
    assert.deepEqual([...groupSessionsByDate(cards, now).keys()], ['Vandaag', 'Gisteren'])
    assert.deepEqual(getFavoriteCards(records, 'nieuw'), [cards[1]])

    records = toggleSavedProvider(records, 'lenen-huren', 'peerby', now)
    assert.equal(getFavoriteCards(records, 'lenen-huren').length, 0)
    records = toggleSavedProvider(records, 'lenen-huren', 'peerby', now)
    assert.equal(getFavoriteCards(records)[0].id, 'peerby')
    assert.equal(records.length, 3)
})

test('Bestaande favorieten zonder datum blijven onder Eerder staan en onbekende aanbieders vallen weg', () => {
    const records = readFavorites(['toolfix-amsterdam', 'lenen-huren:peerby', 'nieuw:verdwenen', null])
    const cards = getFavoriteCards(records)
    assert.deepEqual(cards.map(card => card.provider.to), ['/lenen-huren/aanbod/peerby', '/laten-repareren/toolfix-amsterdam'])
    assert.deepEqual([...groupSessionsByDate(cards).keys()], ['Eerder'])
    assert.deepEqual(getFavoriteCards([]), [])
})

test('Alleen een gekoppelde keuze vervangt een suggestie, ook na opnieuw laden van de demo', () => {
    const sessions = demoVisits()
    const manual = { term: sessions[0].term, outcome: 'nieuw', session: null }
    const linked = { ...manual, session: { ...sessions[0], visitedAt: '2026-10-10' } }
    assert.deepEqual(pendingSessions(sessions, [manual]), sessions.slice(0, 3))
    assert.deepEqual(pendingSessions(sessions, [linked]), sessions.slice(1, 4))
    assert.deepEqual(pendingSessions(sessions, [{ ...linked, outcome: 'zelf-repareren' }]), sessions.slice(1, 4))
    assert.deepEqual(pendingSessions(sessions, []), sessions.slice(0, 3))
    assert.deepEqual(pendingSessions(sessions, sessions.map(session => ({ session }))), [])

    const other = { ...sessions[0], term: 'Hamer' }
    assert.deepEqual(pendingSessions([other, sessions[0]], [linked]), [other])
})

test('Sessies koppelt de vastgelegde uitkomst alleen aan hetzelfde bezoek', () => {
    const [visit] = demoVisits()
    const manual = { term: visit.term, outcome: 'nieuw', session: null }
    const linked = { term: visit.term, outcome: 'zelf-repareren', session: visit }
    const recorded = choicesBySession([linked, manual])
    assert.equal(recorded.size, 1)
    assert.equal(recorded.get(sessionId({ ...visit, visitedAt: null })), linked)
    assert.equal(recorded.has(sessionId({ ...visit, id: 'andere-aanbieder' })), false)
    assert.equal(recorded.has(sessionId({ ...visit, flow: 'lenen-huren' })), false)
    assert.equal(recorded.has(sessionId({ ...visit, term: 'Laptop' })), false)
    assert.equal(choicesBySession([manual]).size, 0)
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

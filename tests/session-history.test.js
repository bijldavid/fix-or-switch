import test from 'node:test'
import assert from 'node:assert/strict'
import { getProvider, getProviderFlow, providerPath } from '../app/data/provider-flows.js'
import { findItem, getIcon } from '../app/data/search-items.js'
import { choicesBySession, demoVisits, groupChoicesByDate, groupSessionsByDate, pendingSessions, sessionId } from '../app/data/session-history.js'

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

test('Alle keuzes sorteert op keuzedatum en laat de registratievolgorde van Impact intact', () => {
    const choices = [
        { id: 6, date: '' },
        { id: 5, date: '2026-03-28' },
        { id: 4, date: '2026-03-29' },
        { id: 3, date: '2026-03-30' },
        { id: 2, date: '2026-03-30' },
        { id: 1, date: '2026-01-31' },
    ]
    const days = groupChoicesByDate(choices, new Date(2026, 2, 30, 0, 15))
    assert.deepEqual([...days.keys()], ['Vandaag', 'Gisteren', '28 maart 2026', '31 januari 2026', 'Zonder datum'])
    assert.deepEqual([...days.values()].flat().map(choice => choice.id), [3, 2, 4, 5, 1, 6])
    assert.deepEqual(choices.map(choice => choice.id), [6, 5, 4, 3, 2, 1])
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

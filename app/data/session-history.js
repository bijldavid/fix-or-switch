import {
    getProvider, getProviderCard, getProviderFlow, lendingFlow, newFlow, professionalRepairFlow, secondhandFlow,
} from './provider-flows.js'
import { prototypeItem } from './search-items.js'

function yesterday(now) {
    const date = new Date(now)
    date.setDate(date.getDate() - 1)
    return date
}

export function demoVisits(now = new Date()) {
    return [
        { flow: professionalRepairFlow.id, term: prototypeItem.term, id: 'toolfix-amsterdam', situation: 'optie0', frequency: 'optie1',
            brand: 'Bosch EasyDrill', damage: 'De accu laadt niet meer op', visitedAt: yesterday(now).toISOString() },
        { flow: newFlow.id, term: 'Laptop', id: 'coolblue', situation: 'optie1', frequency: 'optie2' },
        { flow: secondhandFlow.id, term: 'Koffiezetapparaat', id: 'marktplaats', situation: 'optie1', frequency: 'optie1' },
        { flow: lendingFlow.id, term: 'Camera', id: 'peerby', situation: 'optie1', frequency: 'optie0' },
        { flow: lendingFlow.id, term: 'Schuurmachine', id: 'blue-thumb', situation: 'optie1', frequency: 'optie0' },
    ]
}

const dateFormat = new Intl.DateTimeFormat('nl-NL', { dateStyle: 'long' })

export const historyFlowOptions = [professionalRepairFlow, lendingFlow, secondhandFlow, newFlow].map(flow => ({
    value: flow.id, label: flow.title,
}))

// Oudere favorieten bevatten alleen een sleutel, eerst zelfs alleen de slug van de reparateur.
export function readFavorites(stored) {
    const records = []
    for (const entry of stored) {
        let { flow, id, savedAt } = entry ?? {}
        if (typeof entry === 'string') {
            [flow, id] = entry.includes(':') ? entry.split(':') : [professionalRepairFlow.id, entry]
        }
        if (getProvider(flow, id)) {
            records.push({ flow, id, savedAt: Number.isFinite(Date.parse(savedAt)) ? savedAt : null })
        }
    }
    return records
}

export function toggleSavedProvider(records, flow, id, now = new Date()) {
    const others = records.filter(record => record.flow !== flow || record.id !== id)
    if (others.length === records.length) others.push({ flow, id, savedAt: now.toISOString() })
    return others
}

// Favorieten worden achteraan toegevoegd. Een nieuw bezoek verandert de volgorde niet.
export function getFavoriteCards(records, filterFlow) {
    return records.filter(entry => !filterFlow || entry.flow === filterFlow).reverse().map(entry => ({
        ...entry,
        provider: getProviderCard(getProviderFlow(entry.flow), getProvider(entry.flow, entry.id)),
    }))
}

// Voorbeeldsessies en oudere bezoeken en keuzes hebben nog geen eigen sessie-ID.
export function sessionId(visit) {
    return visit.sessionId ?? `${visit.flow ?? professionalRepairFlow.id}:${visit.id}:${visit.term}`
}

export function updateSessionVisits(visits, visit) {
    const key = sessionId(visit)
    return [visit, ...visits.filter(previous => sessionId(previous) !== key)]
}

export function choicesBySession(choices) {
    const recorded = new Map()
    for (const choice of choices) {
        if (choice.session) recorded.set(sessionId(choice.session), choice)
    }
    return recorded
}

export function pendingSessions(sessions, choices) {
    const recorded = choicesBySession(choices)
    return sessions.filter(session => !recorded.has(sessionId(session)))
}

export function sessionDateLabel(session, now = new Date()) {
    const timestamp = session.savedAt ?? session.visitedAt
    if (!timestamp) return 'Eerder'
    const date = dateFormat.format(new Date(timestamp))
    if (date === dateFormat.format(now)) return 'Vandaag'
    if (date === dateFormat.format(yesterday(now))) return 'Gisteren'
    return date
}

export function groupSessionsByDate(sessions, now = new Date()) {
    const days = new Map()
    for (const session of sessions) {
        const label = sessionDateLabel(session, now)
        if (!days.has(label)) days.set(label, [])
        days.get(label).push(session)
    }
    return days
}

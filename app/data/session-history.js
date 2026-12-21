import { lendingFlow, newFlow, professionalRepairFlow, secondhandFlow } from './provider-flows.js'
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
        { flow: lendingFlow.id, term: 'Camera', id: 'peerby', situation: 'optie2', frequency: 'optie0' },
        { flow: lendingFlow.id, term: 'Schuurmachine', id: 'blue-thumb', situation: 'optie2', frequency: 'optie0' },
    ]
}

const dateFormat = new Intl.DateTimeFormat('nl-NL', { dateStyle: 'long' })

// Bezoeken worden ook in useProviderHistory per richting, aanbieder en product samengevoegd.
export function sessionId({ flow, id, term }) {
    return `${flow}:${id}:${term}`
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
    return sessions.filter(session => !recorded.has(sessionId(session))).slice(0, 3)
}

export function sessionDateLabel(session, now = new Date()) {
    if (!session.visitedAt) return 'Eerder'
    const date = dateFormat.format(new Date(session.visitedAt))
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

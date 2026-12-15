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

export function groupSessionsByDate(sessions, now = new Date()) {
    const today = dateFormat.format(now)
    const previousDay = dateFormat.format(yesterday(now))
    const days = new Map()
    for (const session of sessions) {
        const date = session.visitedAt ? dateFormat.format(new Date(session.visitedAt)) : 'Eerder'
        const label = date === today ? 'Vandaag' : date === previousDay ? 'Gisteren' : date
        if (!days.has(label)) days.set(label, [])
        days.get(label).push(session)
    }
    return days
}

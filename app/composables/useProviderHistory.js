import { getProviderFlow, lendingFlow, providerPath, professionalRepairFlow } from '~/data/provider-flows.js'
import { demoVisits, readFavorites, sessionId, toggleSavedProvider, updateSessionVisits } from '~/data/session-history.js'
import { findItem, prototypeItem } from '~/data/search-items.js'
import { clearSessionData, sessionDataKeys, useSessionStorage } from './useSessionStorage'

const providerKey = (flow, id) => `${flow}:${id}`
const formFields = ['situation', 'frequency', 'brand', 'damage', 'other']

function visitFields(flow) {
    return flow === lendingFlow.id ? [...formFields, 'lendingDate', 'lendingDuration'] : formFields
}

// De eerste versie bewaarde alleen reparateurs, zonder flow in de sleutel.
export function resolveSession(visit) {
    const flow = getProviderFlow(visit.flow ?? professionalRepairFlow.id)
    const provider = flow?.providers.find(entry => entry.id === visit.id)
    const item = findItem(visit.term)
    if (!provider || !item) return null

    return {
        ...visit,
        sessionId: sessionId(visit),
        visitedAt: Number.isFinite(Date.parse(visit.visitedAt)) ? visit.visitedAt : null,
        flow: flow.id,
        label: flow.historyLabel,
        key: providerKey(flow.id, provider.id),
        to: providerPath(flow, provider.id),
        provider,
        item,
    }
}

export function useProviderHistory() {
    const terms = useSessionStorage('fix-or-switch:searches', ['Waterkoker', 'Telefoon', 'Oortjes', 'Wasmachine'])
    const visits = useSessionStorage('fix-or-switch:visits', demoVisits())
    const storedFavorites = useSessionStorage('fix-or-switch:favorites', [])
    const savedProviders = computed(() => readFavorites(storedFavorites.value))
    const favorites = computed(() => savedProviders.value.map(({ flow, id }) => providerKey(flow, id)))
    const history = computed(() => terms.value.map(findItem).filter(Boolean))
    const sessions = computed(() => visits.value.map(resolveSession).filter(Boolean))

    function startSession(event, item, session, situation) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return
        clearSessionData()
        window.sessionStorage.setItem(sessionDataKeys.item, session?.term ?? prototypeItem.term)
        if (!session && situation) window.sessionStorage.setItem(sessionDataKeys.situation, situation)
        if (session) {
            window.sessionStorage.setItem(sessionDataKeys.sessionId, session.sessionId)
            for (const field of visitFields(session.flow)) {
                if (session[field]) window.sessionStorage.setItem(sessionDataKeys[field], session[field])
            }
            if (session.flow === professionalRepairFlow.id && !session.situation) {
                window.sessionStorage.setItem(sessionDataKeys.situation, 'optie0')
            }
            if (session.flow === lendingFlow.id) {
                window.sessionStorage.setItem(sessionDataKeys.lendingMethod, 'search')
            }
        }
        terms.value = [item.term, ...terms.value.filter(term => term !== item.term)]
    }

    function recordVisit(flow, id, defaultTerm) {
        const term = window.sessionStorage.getItem(sessionDataKeys.item) || defaultTerm
        if (!term) return
        // Ook een rechtstreeks geopende detailpagina kan het eerste bezoek zijn.
        let activeId = window.sessionStorage.getItem(sessionDataKeys.sessionId)
        if (!activeId) {
            activeId = crypto.randomUUID?.() ?? String(Date.now())
            window.sessionStorage.setItem(sessionDataKeys.sessionId, activeId)
        }
        const visit = { sessionId: activeId, flow, id, term, visitedAt: new Date().toISOString() }
        for (const field of visitFields(flow)) {
            const value = window.sessionStorage.getItem(sessionDataKeys[field])
            if (value) visit[field] = value
        }
        visits.value = updateSessionVisits(visits.value, visit)
    }

    function hasFavorite(flow, id) {
        return favorites.value.includes(providerKey(flow, id))
    }

    function toggleFavorite(flow, id) {
        storedFavorites.value = toggleSavedProvider(savedProviders.value, flow, id)
    }

    return { history, sessions, startSession, recordVisit, favorites, savedProviders, hasFavorite, toggleFavorite }
}

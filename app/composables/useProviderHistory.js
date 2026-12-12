import { getProviderFlow, providerPath, repairFlow } from '~/data/provider-flows.js'
import { findItem, prototypeItem } from '~/data/search-items.js'
import { clearSessionData, sessionDataKeys, useSessionStorage } from './useSessionStorage'

const providerKey = (flow, id) => `${flow}:${id}`

// De eerste versie bewaarde alleen reparateurs, zonder flow in de sleutel.
function resolveSession(visit) {
    const flow = getProviderFlow(visit.flow ?? repairFlow.id)
    const provider = flow?.providers.find(entry => entry.id === visit.id)
    const item = findItem(visit.term)
    if (!provider || !item) return null

    return {
        ...visit,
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
    const visits = useSessionStorage('fix-or-switch:visits', [
        { flow: repairFlow.id, term: 'Waterkoker', id: 'toolfix-amsterdam', frequency: 'optie1' },
        { flow: repairFlow.id, term: 'Telefoon', id: 'mediamarkt', frequency: 'optie2' },
    ])
    const storedFavorites = useSessionStorage('fix-or-switch:favorites', [])
    const favorites = computed(() => storedFavorites.value.map(key =>
        key.includes(':') ? key : providerKey(repairFlow.id, key)
    ))
    const history = computed(() => terms.value.map(findItem).filter(Boolean))
    const sessions = computed(() => visits.value.map(resolveSession).filter(Boolean))

    function startSession(event, item, session) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return
        clearSessionData()
        window.sessionStorage.setItem(sessionDataKeys.item, prototypeItem.term)
        if (session?.frequency) {
            window.sessionStorage.setItem(sessionDataKeys.frequency, session.frequency)
            const situation = session.situation || (session.flow === repairFlow.id ? 'optie0' : '')
            window.sessionStorage.setItem(sessionDataKeys.situation, situation)
        }
        terms.value = [item.term, ...terms.value.filter(term => term !== item.term)]
    }

    function recordVisit(flow, id, term, frequency) {
        if (!term) return
        const situation = window.sessionStorage.getItem(sessionDataKeys.situation)
        const others = visits.value.filter(visit =>
            (visit.flow ?? repairFlow.id) !== flow || visit.id !== id || visit.term !== term
        )
        visits.value = [{ flow, id, term, frequency, situation }, ...others]
    }

    function hasFavorite(flow, id) {
        return favorites.value.includes(providerKey(flow, id))
    }

    function toggleFavorite(flow, id) {
        const key = providerKey(flow, id)
        storedFavorites.value = favorites.value.includes(key)
            ? favorites.value.filter(value => value !== key)
            : [...favorites.value, key]
    }

    return { history, sessions, startSession, recordVisit, favorites, hasFavorite, toggleFavorite }
}

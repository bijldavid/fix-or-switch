import { getRepairCompany } from '~/data/repair-companies.js'
import { findItem, prototypeItem } from '~/data/search-items.js'
import { clearSessionData, sessionDataKeys, useSessionStorage } from './useSessionStorage'

// Start met voorbeeldsessies. Nieuwe keuzes komen bovenaan in dit tabblad.
export function useRepairHistory() {
    const terms = useSessionStorage('fix-or-switch:searches', ['Waterkoker', 'Telefoon', 'Oortjes', 'Wasmachine'])
    const visits = useSessionStorage('fix-or-switch:visits', [
        { term: 'Waterkoker', id: 'toolfix-amsterdam', frequency: 'optie1' },
        { term: 'Telefoon', id: 'mediamarkt', frequency: 'optie2' },
    ])
    const favorites = useSessionStorage('fix-or-switch:favorites', [])
    const history = computed(() => terms.value.map(findItem).filter(Boolean))
    const sessions = computed(() => visits.value.map(visit => ({
        ...visit, item: findItem(visit.term), company: getRepairCompany(visit.id),
    })).filter(visit => visit.item && visit.company))

    function startSession(event, item, frequency) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return
        clearSessionData()
        window.sessionStorage.setItem(sessionDataKeys.item, prototypeItem.term)
        if (frequency) {
            window.sessionStorage.setItem(sessionDataKeys.frequency, frequency)
            window.sessionStorage.setItem(sessionDataKeys.situation, 'optie0')
        }
        terms.value = [item.term, ...terms.value.filter(term => term !== item.term)]
    }

    function recordVisit(id, term, frequency) {
        if (!term) return
        const others = visits.value.filter(visit => visit.term !== term || visit.id !== id)
        visits.value = [{ id, term, frequency }, ...others]
    }

    function toggleFavorite(id) {
        favorites.value = favorites.value.includes(id)
            ? favorites.value.filter(value => value !== id)
            : [...favorites.value, id]
    }

    return { history, sessions, startSession, recordVisit, favorites, toggleFavorite }
}

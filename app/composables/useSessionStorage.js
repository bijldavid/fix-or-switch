import { onMounted, ref, watch } from 'vue'

export const sessionDataKeys = {
    sessionId: 'fix-or-switch:session-id',
    item: 'fix-or-switch:item',
    situation: 'fix-or-switch:situation',
    frequency: 'fix-or-switch:frequency',
    brand: 'fix-or-switch:brand',
    damage: 'fix-or-switch:damage',
    other: 'fix-or-switch:other',
    lendingMethod: 'fix-or-switch:lending-method',
    lendingDate: 'fix-or-switch:lending-date',
    lendingDuration: 'fix-or-switch:lending-duration',
}

const legacySearchQueryKey = 'fix-or-switch:search-query'

export function clearSessionData() {
    if (!import.meta.client) return

    for (const key of [...Object.values(sessionDataKeys), legacySearchQueryKey]) {
        window.sessionStorage.removeItem(key)
    }
}

export function useSessionStorage(key, initialValue = '') {
    // The form and the persistent item ticket can show the same field at once.
    const isField = typeof initialValue === 'string'
    const value = isField ? useState(key, () => initialValue) : ref(initialValue)
    if (import.meta.server) return value

    function restore() {
        const stored = window.sessionStorage.getItem(key)
        if (isField) {
            // De oude optie 'Ik heb nog geen product' valt nu onder 'Ik heb iets nodig'.
            value.value = key === sessionDataKeys.situation && stored === 'optie2' ? 'optie1' : stored ?? initialValue
            return
        }
        if (stored === null) return
        try {
            const parsed = JSON.parse(stored)
            if (Array.isArray(parsed)) value.value = parsed
        } catch {
            window.sessionStorage.removeItem(key)
        }
    }

    if (useNuxtApp().isHydrating) onMounted(restore)
    else restore()

    watch(value, stored => {
        window.sessionStorage.setItem(key, typeof stored === 'string' ? stored : JSON.stringify(stored))
    }, { flush: 'sync' })

    return value
}

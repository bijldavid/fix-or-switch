import { onMounted, ref, watch } from 'vue'

export const sessionDataKeys = {
    situation: 'fix-or-switch:situation',
    frequency: 'fix-or-switch:frequency',
    brand: 'fix-or-switch:brand',
    damage: 'fix-or-switch:damage',
    other: 'fix-or-switch:other',
}

const legacySearchQueryKey = 'fix-or-switch:search-query'

export function clearSessionData() {
    if (!import.meta.client) return

    for (const key of [...Object.values(sessionDataKeys), legacySearchQueryKey]) {
        window.sessionStorage.removeItem(key)
    }
}

export function useSessionStorage(key, initialValue = '') {
    const value = ref(initialValue)

    if (import.meta.client) {
        watch(value, storedValue => {
            window.sessionStorage.setItem(key, storedValue)
        }, { flush: 'sync' })

        onMounted(() => {
            const storedValue = window.sessionStorage.getItem(key)
            if (storedValue !== null) value.value = storedValue
        })
    }

    return value
}

// Een refresh start de demo opnieuw, navigeren binnen de app behoudt de sessie.
export default defineNuxtPlugin(() => {
    const [navigation] = performance.getEntriesByType('navigation')
    if (navigation?.type !== 'reload') return

    for (const key of Object.keys(sessionStorage)) {
        if (key.startsWith('fix-or-switch:')) sessionStorage.removeItem(key)
    }
})

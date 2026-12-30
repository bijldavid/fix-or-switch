export const homePath = '/home'

export const navigationTabs = [
    { to: homePath, label: 'Home', icon: 'tabler:home' },
    { to: '/sessies', label: 'Sessies', icon: 'tabler:receipt' },
    { to: '/impact', label: 'Impact', icon: 'fos:impact' },
]

export function isNavigationTab(path) {
    return navigationTabs.some(tab => tab.to === path)
}

export function isEmptyDemo(route) {
    return route.query.empty === '1'
}

export function demoTabPath(route, path) {
    if (isEmptyDemo(route) && (path === homePath || path === '/sessies')) return `${path}?empty=1`
    return path
}

export function sessionChoiceRoute(session) {
    return { path: '/impact/keuze', query: { sessie: session.sessionId, product: session.term } }
}

export function editChoiceRoute(choice) {
    return { path: '/impact/keuze', query: { bewerken: choice.id } }
}

// Resolve against the active route to inherit the purchase type and provider slug.
export function getParentRoute(router, route, name = route.meta.parentPage) {
    return name ? router.resolve({ name }, route) : null
}

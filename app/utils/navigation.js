export const homePath = '/home'

export const navigationTabs = [
    { to: homePath, label: 'Home', icon: 'tabler:home' },
    { to: '/sessies', label: 'Sessies', icon: 'tabler:receipt' },
    { to: '/impact', label: 'Impact', icon: 'fos:impact' },
]

export function isNavigationTab(path) {
    return navigationTabs.some(tab => tab.to === path)
}

export function sessionChoiceRoute(session) {
    return { path: '/impact/keuze', query: { sessie: session.key, product: session.term } }
}

export function editChoiceRoute(choice) {
    return { path: '/impact/keuze', query: { bewerken: choice.id } }
}

// Resolve against the active route to inherit the purchase type and provider slug.
export function getParentRoute(router, route) {
    const name = route.meta.parentPage
    return name ? router.resolve({ name }, route) : null
}

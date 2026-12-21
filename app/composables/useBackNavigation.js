import { navigateTo, useRouter } from '#app'
import { getParentRoute, homePath, isNavigationTab } from '~/utils/navigation.js'
import { clearSessionData } from './useSessionStorage'

export function usePreviousStep({ parentOnly = false } = {}) {
    const router = useRouter()
    return function navigateBack() {
        const route = router.currentRoute.value
        const parent = getParentRoute(router, route)
        const previous = router.options.history.state.back
        const previousPath = previous && router.resolve(previous).path

        if (!parent) {
            clearSessionData()
            // Tabs return to Home. A session returns to the tab that opened it.
            const returnToTab = !isNavigationTab(route.path) && isNavigationTab(previousPath)
            if (previousPath === homePath || returnToTab) return router.back()
            return navigateTo(homePath, { replace: true })
        }

        // A resumed session skips the earlier steps. Replace the current step
        // until we reach the tab that opened it, without creating a back loop.
        if (previousPath === parent.path) return router.back()
        if (!parentOnly && route.meta.returnTo && previousPath === route.meta.returnTo) return router.back()
        return navigateTo(parent.fullPath, { replace: true })
    }
}

export function useIsBackNavigation() {
    return useState('isBackNavigation', () => false)
}

// Both layouts must use the current navigation's animation, including the one leaving.
export function useNavigationDirection() {
    const router = useRouter()
    const history = router.options.history
    const isBack = useIsBackNavigation()
    const isTabSwitch = ref(false)

    if (import.meta.client) {
        let position = history.state.position
        const unsubscribe = router.afterEach((to, from, failure) => {
            if (failure) return
            const nextPosition = history.state.position
            isTabSwitch.value = nextPosition > position && isNavigationTab(from.path) && isNavigationTab(to.path)
            isBack.value = nextPosition < position
                || to.name === from.meta.parentPage
                || (to.name === 'situatie' && !!from.meta.selectedItemTicket)
            position = nextPosition
        })
        onScopeDispose(unsubscribe)
    }

    return { isBack, isTabSwitch }
}

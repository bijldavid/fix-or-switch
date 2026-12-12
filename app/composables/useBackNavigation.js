import { navigateTo, useRouter } from '#app'
import { clearSessionData } from './useSessionStorage'

export function useBackNavigation() {
    const router = useRouter()
    const history = router.options.history
    const isBack = ref(false)
    let backTarget

    if (import.meta.client) {
        let position = history.state.position
        const unsubscribe = router.afterEach((to, _from, failure) => {
            if (!failure) {
                isBack.value = history.state.position < position || to.fullPath === backTarget
                position = history.state.position
            }
            backTarget = undefined
        })
        onScopeDispose(unsubscribe)
    }

    // Editing an earlier step is a push, but should look like going back.
    function navigateBackTo(destination) {
        backTarget = destination
        return navigateTo(destination)
    }

    function navigateBack() {
        const previousRoute = history.state.back
        if (!previousRoute || router.resolve(previousRoute).path === '/') clearSessionData()

        return previousRoute ? router.back() : navigateTo('/')
    }

    return { isBack, navigateBack, navigateBackTo }
}

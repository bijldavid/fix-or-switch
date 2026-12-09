import { navigateTo, useRouter } from '#app'
import { clearSessionData } from './useSessionStorage'

export function useBackNavigation() {
    const router = useRouter()

    function navigateBackTo(destination, event) {
        prepareBackTransition(event.currentTarget, router, destination)
        return navigateTo(destination)
    }

    function navigateBack(event) {
        const previousRoute = router.options.history.state.back
        const destination = previousRoute ? router.resolve(previousRoute).fullPath : '/'
        prepareBackTransition(event.currentTarget, router, destination)

        if (previousRoute) {
            if (router.resolve(previousRoute).path === '/') clearSessionData()
            router.back()
            return
        }

        clearSessionData()
        navigateTo('/')
    }

    return { navigateBack, navigateBackTo }
}

function prepareBackTransition(button, router, destination) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const shell = button.closest('.app-shell')
    if (!shell) return

    shell.classList.add('page-slide-back')
    let waitingForBackNavigation = true
    let removeNavigationGuard

    const clearTransitionMarker = () => {
        shell.classList.remove('page-slide-back')
        shell.removeEventListener('animationend', onAnimationEnd)
        removeNavigationGuard?.()
    }

    const onAnimationEnd = (event) => {
        if (event.animationName === 'page-slide-out-right'
            || event.animationName === 'page-shell-slide-out-right') {
            clearTransitionMarker()
        }
    }

    removeNavigationGuard = router.beforeEach((to) => {
        if (waitingForBackNavigation && to.fullPath === destination) {
            waitingForBackNavigation = false
            return
        }

        clearTransitionMarker()
    })

    shell.addEventListener('animationend', onAnimationEnd)
}

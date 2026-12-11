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

    const currentLayout = router.currentRoute.value.meta.layout ?? 'default'
    const destinationLayout = router.resolve(destination).meta.layout ?? 'default'
    const isFullShellBack = currentLayout !== destinationLayout

    shell.classList.add('page-slide-back')
    let waitingForBackNavigation = true
    let removeNavigationGuard
    let removeNavigationAfter

    const removeNavigationListeners = () => {
        shell.removeEventListener('animationend', onAnimationEnd)
        removeNavigationGuard?.()
        removeNavigationAfter?.()
    }

    const clearTransitionMarker = () => {
        if (!isFullShellBack || waitingForBackNavigation) {
            shell.classList.remove('page-slide-back')
        }
        removeNavigationListeners()
    }

    const onAnimationEnd = (event) => {
        if (event.animationName === 'page-shell-slide-out-right') {
            removeNavigationListeners()
        } else if (event.animationName === 'page-slide-out-right' && !isFullShellBack) {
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

    removeNavigationAfter = router.afterEach((_to, _from, failure) => {
        if (failure) {
            shell.classList.remove('page-slide-back')
            removeNavigationListeners()
        }
    })

    shell.addEventListener('animationend', onAnimationEnd)
}

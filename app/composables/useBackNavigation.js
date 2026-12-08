import { navigateTo, useRouter } from '#app'
import { clearSessionData } from './useSessionStorage'

export function useBackNavigation() {
    const router = useRouter()

    function navigateBack(event) {
        prepareBackTransition(event.currentTarget)

        const previousRoute = router.options.history.state.back
        if (previousRoute) {
            if (router.resolve(previousRoute).path === '/') clearSessionData()
            router.back()
            return
        }

        clearSessionData()
        navigateTo('/')
    }

    return { navigateBack }
}

function prepareBackTransition(button) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const shell = button.closest('.app-shell')
    if (!shell) return

    shell.classList.add('page-slide-back')

    const clearTransitionMarker = () => {
        shell.classList.remove('page-slide-back')
        shell.removeEventListener('animationend', onAnimationEnd)
    }

    const onAnimationEnd = (event) => {
        if (event.animationName === 'page-slide-out-right'
            || event.animationName === 'page-shell-slide-out-right') {
            clearTransitionMarker()
        }
    }

    shell.addEventListener('animationend', onAnimationEnd)
}

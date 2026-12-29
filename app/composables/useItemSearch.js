// null means a normal visit. A string is a pending search from the welcome screen.
export function useDirectSearch() {
    return useState('direct-search', () => null)
}

// Home verplaatst het zoekveld via een view transition. Impact past alleen de breedte aan.
export function useItemSearch(searching = ref(false), { viewTransition = true } = {}) {
    const searchInput = ref(null)
    const query = ref('')
    let requested = searching.value

    useHead({
        bodyAttrs: {
            class: computed(() => searching.value ? 'is-searching' : undefined),
        },
    })

    function updateViewport() {
        const style = document.documentElement.style
        if (!searching.value) {
            style.removeProperty('--search-viewport-height')
            return
        }
        const height = window.visualViewport?.height ?? window.innerHeight
        style.setProperty('--search-viewport-height', `${height}px`)
    }

    onMounted(() => {
        window.visualViewport?.addEventListener('resize', updateViewport)
        if (searching.value) updateViewport()
    })
    onBeforeUnmount(() => {
        window.visualViewport?.removeEventListener('resize', updateViewport)
        document.documentElement.style.removeProperty('--search-viewport-height')
    })

    function setSearching(next) {
        if (requested === next) return
        requested = next
        if (!next) searchInput.value.blur()

        async function update() {
            searching.value = next
            if (!next) query.value = ''
            await nextTick()
            if (!searchInput.value) return

            updateViewport()
            searchInput.value.closest('.page-panel, .tabs > main')?.scrollTo(0, 0)
            window.scrollTo(0, 0)
        }

        if (viewTransition && document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.startViewTransition(update)
        } else {
            update()
        }
    }

    return { searchInput, query, searching, setSearching }
}

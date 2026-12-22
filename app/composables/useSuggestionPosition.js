// De pagina zelf kan hoger blijven dan het zichtbare deel boven het schermtoetsenbord.
// Zonder toetsenbord blijven de suggesties gewoon onder het actieve veld staan.
export function useSuggestionPosition(field, suggestions, active) {
    const keyboardTop = ref(null)

    watch(active, (focused, _, onCleanup) => {
        if (!focused) return

        const viewport = window.visualViewport
        const input = field.value
        const panel = input.closest('.page-panel')
        const form = input.form
        const initialHeight = window.matchMedia('(pointer: coarse)').matches ? window.innerHeight : 0
        let settle

        function position() {
            const height = Math.max(initialHeight, window.innerHeight, document.documentElement.clientHeight)
            const keyboardOpen = viewport && viewport.scale <= 1.05 && height - viewport.height > 100
            keyboardTop.value = keyboardOpen ? viewport.offsetTop + viewport.height : null
        }

        function alignField() {
            if (!panel || document.activeElement !== input) return
            const row = suggestions.value
            if (keyboardTop.value === null) {
                row?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
                return
            }

            const bottom = keyboardTop.value - (row?.offsetHeight ?? 0) - 12
            const room = Math.max(0, panel.getBoundingClientRect().bottom - bottom)
            form.style.setProperty('--keyboard-space', room + 'px')
            panel.scrollTop += input.getBoundingClientRect().bottom - bottom
        }

        function resize() {
            position()
            if (keyboardTop.value === null) form.style.removeProperty('--keyboard-space')
            // Wacht tot de browser het veld zelf in beeld heeft gebracht.
            clearTimeout(settle)
            settle = setTimeout(alignField, 120)
        }

        // Bij het wissen van tekst kan de balk pas na de eerste focus verschijnen.
        const stopWatching = watch(suggestions, row => { if (row) resize() })
        resize()
        viewport?.addEventListener('resize', resize)
        viewport?.addEventListener('scroll', position)
        onCleanup(() => {
            stopWatching()
            clearTimeout(settle)
            viewport?.removeEventListener('resize', resize)
            viewport?.removeEventListener('scroll', position)
            form.style.removeProperty('--keyboard-space')
            keyboardTop.value = null
        })
    })

    return keyboardTop
}

function canAnimate(control) {
    return control && !control.matches(':disabled, [aria-disabled="true"], .btn-disabled')
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Start before navigation, leaving the button's text, arrow and shadow untouched.
export function animateButtonSheen(event) {
    if (event.type === 'pointerdown' && (event.button !== 0 || !event.isPrimary)) return
    const button = event.target.closest('.btn')
    if (!canAnimate(button)) return

    const back = button.matches('.btn-secondary')
    const sheen = {
        backgroundImage: 'linear-gradient(112deg, transparent 40%, var(--button-glint) 50%, transparent 60%)',
        backgroundSize: '260% 100%',
    }
    button.animate([
        { ...sheen, backgroundPosition: back ? '0% 50%' : '100% 50%' },
        { ...sheen, backgroundPosition: back ? '100% 50%' : '0% 50%' },
    ], { duration: 300, easing: 'cubic-bezier(.27, .38, .55, 1)' })
}

// Animate confirmed clicks, including keyboard activation, without intercepting swipes.
export function animatePress(event) {
    const control = event.target.closest(
        'button, a[href], [role="button"], summary, input.visually-hidden:is([type="radio"], [type="checkbox"]), input[data-press-label]'
    )
    if (!canAnimate(control)) return
    if (event.detail === 0) animateButtonSheen(event)

    // These controls already animate, or are positioned by MapLibre.
    if (control.matches('.field-trigger, .options-toggle, .favorite[aria-pressed="false"]')) return
    if (control.closest('.maplibregl-marker, .maplibregl-ctrl')) return

    // Use the input click so a tap on its label triggers just one bounce.
    const surface = control.matches('input') ? control.labels[0] ?? control : control
    // Keep popover anchors stationary while their icons give feedback.
    const target = control.hasAttribute('popovertarget') ? control.querySelector('svg') : surface
    if (!target) return

    // Keep the movement within 3px per side, even on full-width cards.
    const depth = Math.min(.09, 6 / surface.offsetWidth)
    target.animate([
        { scale: 1, easing: 'ease-out' },
        { scale: 1 - depth, offset: .22, easing: 'cubic-bezier(.2, .85, .3, 1.65)' },
        { scale: 1 },
    ], { duration: 300 })
}

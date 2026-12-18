<template>
    <div ref="container" aria-hidden="true"></div>
</template>

<script setup>
const props = defineProps({
    src: { type: String, required: true },
    loop: { type: Boolean, default: true },
})

const container = ref(null)
let animation

onMounted(async () => {
    const startedAt = performance.now()
    try {
        const [lottieModule, animationData] = await Promise.all([
            import('lottie-web'),
            $fetch(props.src),
        ])

        if (!container.value) return

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        animation = lottieModule.default.loadAnimation({
            container: container.value,
            renderer: 'svg',
            loop: props.loop,
            autoplay: props.loop && !reducedMotion,
            animationData,
        })

        // Keep a one-shot animation in sync with its screen even on a cold load.
        if (!props.loop && !reducedMotion) {
            animation.goToAndPlay(performance.now() - startedAt, false)
        }
    } catch (error) {
        console.warn('Could not load animation', props.src, error)
    }
})

onUnmounted(async () => {
    // Keep the SVG in the departing layout until the fade finishes.
    const leaving = animation?.wrapper.closest('.shell-slide-leave-active')
    if (leaving) await Promise.allSettled(leaving.getAnimations().map(item => item.finished))
    animation?.destroy()
})
</script>

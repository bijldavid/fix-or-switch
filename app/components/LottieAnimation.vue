<template>
    <div ref="container" aria-hidden="true"></div>
</template>

<script setup>
const props = defineProps({
    src: { type: String, required: true },
})

const container = ref(null)
let animation

onMounted(async () => {
    try {
        const [lottieModule, animationData] = await Promise.all([
            import('lottie-web'),
            $fetch(props.src),
        ])

        if (!container.value) return

        animation = lottieModule.default.loadAnimation({
            container: container.value,
            renderer: 'svg',
            loop: true,
            autoplay: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            animationData,
        })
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

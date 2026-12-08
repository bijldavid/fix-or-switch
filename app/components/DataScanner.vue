<template>
    <div ref="container" class="data-scanner" aria-hidden="true"></div>
</template>

<script setup>
const container = ref(null)
let animation
let disposed = false

onMounted(async () => {
    const [lottieModule, animationData] = await Promise.all([
        import('lottie-web'),
        fetch('/animations/data-scanner.json').then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load data scanner animation: ${response.status}`)
            }

            return response.json()
        }),
    ])

    if (disposed) return

    animation = lottieModule.default.loadAnimation({
        container: container.value,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData,
    })
})

onBeforeUnmount(() => {
    disposed = true
    animation?.destroy()
})
</script>

<style scoped>
.data-scanner {
    width: 1.5rem;
    height: 1.5rem;
    flex-shrink: 0;
}
</style>
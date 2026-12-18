<template>
    <main>
        <LottieAnimation class="profile-setup" src="/animations/profile-setup.json" />
        <h1 aria-live="polite">{{ guest ? 'We zetten alles voor je klaar…' : 'We stellen je profiel in…' }}</h1>
    </main>
</template>

<script setup>
import { homePath } from '~/utils/navigation.js'

definePageMeta({
    layout: 'preparing',
})

const guest = 'gast' in useRoute().query
let loadingTimeout

onMounted(() => {
    preloadRouteComponents(homePath)
    // Replace this temporary screen so Back returns to the last real step.
    loadingTimeout = window.setTimeout(() => navigateTo(homePath, { replace: true }), 1800)
})

onBeforeUnmount(() => window.clearTimeout(loadingTimeout))
</script>

<style scoped>
main {
    display: flex;
    flex-direction: column;
    flex: 1;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    text-align: center;
}

.profile-setup {
    width: 5rem;
    height: 5rem;
}

.profile-setup :deep(path) {
    stroke-width: 3px;
}

h1 {
    font-size: var(--large-text);
}
</style>

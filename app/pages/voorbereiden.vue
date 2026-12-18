<template>
    <main>
        <LottieAnimation class="profile-setup" src="/animations/profile-setup.json" :loop="false" />
        <p role="status" aria-atomic="true">
            <span :key="message">{{ message }}</span>
        </p>
    </main>
</template>

<script setup>
import { homePath } from '~/utils/navigation.js'

definePageMeta({
    layout: 'preparing',
})

const guest = 'gast' in useRoute().query
const { preference, repair, location } = useOnboarding().value
const message = ref(guest ? 'Als gast starten…' : 'Profiel instellen…')
const timeouts = []

function nextMessage() {
    if (!guest && (preference || repair)) return 'Voorkeuren toepassen…'
    if (!guest && location) return 'Locatie instellen…'
    return 'Overzicht laden…'
}

onMounted(() => {
    preloadRouteComponents(homePath)

    // Match the gear's second turn and the checkmark in profile-setup.json.
    timeouts.push(
        window.setTimeout(() => { message.value = nextMessage() }, 650),
        window.setTimeout(() => { message.value = 'Klaar!' }, 1150),
        window.setTimeout(() => navigateTo(homePath, { replace: true }), 1500),
    )
})

onBeforeUnmount(() => timeouts.forEach(id => window.clearTimeout(id)))
</script>

<style scoped>
main {
    display: flex;
    flex-direction: column;
    flex: 1;
    align-items: center;
    justify-content: center;
    gap: .625rem;
    text-align: center;
}

.profile-setup {
    width: 2.5rem;
    height: 2.5rem;
}

p {
    font-size: var(--h2-size);
    color: var(--neutral-700);
}

p span {
    display: block;
    animation: status-in 120ms ease-out;
}

@keyframes status-in {
    from {
        opacity: 0;
        transform: translateY(.1875rem);
    }
}
</style>

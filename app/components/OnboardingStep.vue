<template>
    <section class="onboarding-step">
        <header>
            <p class="step-label">0{{ step }} · {{ label }}</p>
            <h1>{{ title }}</h1>
            <p>{{ description }}</p>
        </header>
        <slot />
    </section>
</template>

<script setup>
defineProps({
    label: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
})

const step = useRoute().meta.step
</script>

<style scoped>
.onboarding-step {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: var(--block-padding) var(--inline-padding);
}

header {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

header .step-label {
    font-size: var(--h3-size);
    color: var(--neutral-900);
}

header h1 {
    font-size: var(--large-text);
}

header p {
    line-height: 1.4em;
}

@media (max-width: 600px) and (max-height: 720px) {
    .onboarding-step {
        padding-block: 1rem .75rem;
        gap: .75rem;
    }

    header {
        gap: .5rem;
    }

    header h1 {
        font-size: 1.375rem;
    }
}
</style>

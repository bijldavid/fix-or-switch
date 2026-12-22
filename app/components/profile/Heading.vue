<template>
    <header>
        <slot />
        <div>
            <h2>{{ title }}</h2>
            <p>{{ description }}</p>
        </div>
    </header>
</template>

<script setup>
defineProps({
    title: { type: String, required: true },
    description: { type: String, required: true },
})
</script>

<style scoped>
header {
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--neutral-400);
    overflow-wrap: anywhere;
}

p {
    margin-top: .5rem;
    line-height: 1.4;
}

header h2 {
    font-family: cal-sans, sans-serif;
    font-weight: 600;
    font-size: var(--large-text);
}
</style>

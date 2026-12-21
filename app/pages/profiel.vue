<template>
    <main>
            <Icon name="tabler:alert-hexagon" class="icon" aria-hidden="true" />
            <h2>Profiel niet beschikbaar</h2>
            <p>Deze pagina is niet uitgewerkt voor de demo.</p>
    </main>
</template>

<script setup>
definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: 'Profiel',
    showFooter: true,
})
</script>

<style scoped>
main {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .5rem;
    padding-bottom: 0;
    text-align: center;
}

.icon {
    width: 2.5rem;
    height: 2.5rem;
    padding: .375rem;
    border: 1px solid var(--neutral-400);
    border-radius: .875rem;
    background: var(--neutral-300);
    color: var(--neutral-700);
}

.icon :deep(path) {
    stroke-width: 1.875px;
}

p {
    max-width: 32ch;
    line-height: 1.4em;
    text-wrap: balance;
}
</style>

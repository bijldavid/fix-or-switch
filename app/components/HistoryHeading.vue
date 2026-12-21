<template>
    <div class="history-heading">
        <h2>{{ title }}</h2>
        <NuxtLink :to="to">
            {{ linkLabel }}
            <Icon name="tabler:chevron-right" class="icon" aria-hidden="true" />
        </NuxtLink>
    </div>
</template>

<script setup>
defineProps({
    title: { type: String, required: true },
    to: { type: String, required: true },
    linkLabel: { type: String, required: true },
})
</script>

<style scoped>
.history-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

a {
    display: flex;
    gap: .25rem;
    align-items: center;
}

.icon {
    max-height: 100%;
}
</style>

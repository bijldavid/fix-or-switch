<template>
    <main>
        <ImpactCarousel :summary="summary" @change="metric = $event" />

        <NuxtLink to="/impact/product" class="btn btn-primary">
            Leg een keuze vast
            <Icon name="tabler:plus" class="icon" aria-hidden="true" />
        </NuxtLink>

        <p v-if="error" role="alert">{{ error }}</p>

        <ImpactChoiceList :entries="summary.entries" :metric="metric" :confirmation="confirmation" />
    </main>
</template>

<script setup>
import { summarizeImpact } from '~/data/impact.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: 'Impact',
    showFooter: true,
})

const { choices, error, confirmation } = useImpactChoices()
const metric = ref('choices')
const summary = computed(() => summarizeImpact(choices.value))

let timeout
onMounted(() => {
    if (confirmation.value) timeout = setTimeout(() => confirmation.value = '', 3000)
})
onBeforeUnmount(() => {
    clearTimeout(timeout)
    confirmation.value = ''
})
</script>

<style scoped>
main {
    padding-top: 0;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.carousel {
    border-bottom: 1px solid var(--neutral-400);
}

.btn-primary {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.btn-primary::after {
    content: none;
}

.btn-primary .icon {
    width: 1.125rem;
    height: 1.125rem;
}
</style>

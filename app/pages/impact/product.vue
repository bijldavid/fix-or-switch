<template>
    <main>
        <p v-if="error" role="alert">{{ error }}</p>
        <ImpactProductPicker :history="history" :sessions="suggestions" @select="selectProduct" />
    </main>
</template>

<script setup>
import { pendingSessions } from '~/data/session-history.js'

definePageMeta({
    layout: 'breadcrumbs',
    parentPage: 'impact',
    headerTitle: 'Keuze vastleggen',
})

const { bewerken } = useRoute().query
const { sessions, history } = useProviderHistory()
const { choices, error } = useImpactChoices()
// Een handmatige keuze blijft bij het wijzigen los van eerdere sessies.
const suggestions = computed(() => bewerken ? [] : pendingSessions(sessions.value, choices.value))

function selectProduct(item) {
    return navigateTo({
        path: '/impact/keuze',
        query: { product: item.term, bewerken },
    }, { replace: Boolean(bewerken) })
}
</script>

<style scoped>
main {
    display: flex;
    flex-direction: column;
    flex: 1 0 auto;
    padding-top: 1.33rem;
}

[role="alert"] {
    margin-bottom: 1rem;
    color: var(--red);
}
</style>

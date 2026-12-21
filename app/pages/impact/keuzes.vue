<template>
    <HistoryOverview v-slot="{ entries }" v-model="filters" title="Vastgelegde keuzes" :by-date="byDate" :groups="groups"
        :count-label="results.length === 1 ? '1 keuze' : results.length + ' keuzes'"
        :empty-message="error || (choices.length ? 'Geen keuzes met dit filter.' : 'Je hebt nog geen keuzes vastgelegd.')">
        <ImpactChoiceList :choices="entries" />
    </HistoryOverview>
</template>

<script setup>
import { impactOptions } from '~/data/impact.js'
import { groupChoicesByDate } from '~/data/session-history.js'

definePageMeta({
    layout: 'breadcrumbs',
    parentPage: 'impact',
    headerTitle: 'Alle keuzes',
    showFooter: true,
})

const { choices, error } = useImpactChoices()
const groups = [
    {
        id: 'outcome', label: 'Type keuze', icon: 'fos:impact',
        options: impactOptions.map(({ id, label }) => ({ value: id, label })),
    },
]
const filters = ref({})
const results = computed(() => choices.value.filter(choice =>
    !filters.value.outcome || choice.outcome === filters.value.outcome
))
const byDate = computed(() => groupChoicesByDate(results.value))
</script>

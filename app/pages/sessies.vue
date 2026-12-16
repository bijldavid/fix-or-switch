<template>
    <main>
        <header>
            <h2>Vorige sessies</h2>
            <p aria-live="polite">{{ results.length }} {{ results.length === 1 ? 'sessie' : 'sessies' }}</p>
            <ProviderFilters v-model="filters" :groups="groups" />
        </header>

        <div v-if="activeFilters.length" class="selected-filters">
            <button v-for="group in activeFilters" :key="group.id" type="button"
                @click="filters[group.id] = null">
                {{ group.options.find(option => option.value === filters[group.id]).label }}
                <Icon name="tabler:x" aria-label="Filter verwijderen" />
            </button>
        </div>

        <section v-for="[date, entries] in byDate" :key="date">
            <h3 class="date-label">{{ date }}</h3>
            <SessionList :sessions="entries" :favorites="favorites" @open="startSession" />
        </section>

        <p v-if="!results.length" class="empty white-card" role="status">
            {{ sessions.length ? 'Geen sessies met deze filters.' : 'Zodra je een aanbieder bekijkt, verschijnt die hier.' }}
            <button v-if="activeFilters.length" type="button" @click="filters = {}">Wis filters</button>
        </p>
    </main>
</template>

<script setup>
import { professionalRepairFlow, lendingFlow, secondhandFlow, newFlow } from '~/data/provider-flows.js'
import { groupSessionsByDate } from '~/data/session-history.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: 'Sessies',
    showFooter: true,
})

const { sessions, favorites, startSession } = useProviderHistory()
const groups = [
    {
        id: 'flow', label: 'Type sessie', icon: 'tabler:receipt',
        options: [professionalRepairFlow, lendingFlow, secondhandFlow, newFlow].map(flow => ({
            value: flow.id, label: flow.title,
        })),
    },
    {
        id: 'favorite', label: 'Favorieten', icon: 'tabler:heart',
        options: [{ value: true, label: 'Alleen favorieten' }],
    },
]
const filters = ref({})
const activeFilters = computed(() => groups.filter(group => filters.value[group.id] != null))
const results = computed(() => sessions.value.filter(session =>
    (!filters.value.flow || session.flow === filters.value.flow) &&
    (!filters.value.favorite || favorites.value.includes(session.key))
))

const byDate = computed(() => groupSessionsByDate(results.value))
</script>

<style scoped>
main {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    padding-top: 1.33rem;
}

header {
    --options-heading-height: 1.25rem;
    display: flex;
    align-items: center;
    gap: .75rem;
}

.date-label {
    width: fit-content;
    margin-bottom: .75rem;
    padding: .2rem .4rem;
    border: 1px solid var(--neutral-400);
    border-radius: .25rem;
    background: var(--neutral-300);
    font-size: .5rem;
    letter-spacing: .05em;
    text-transform: uppercase;
}

.empty {
    background: var(--neutral-100);
    padding: 1.25rem;
    border-radius: 1.25rem;
    line-height: 1.5;
}

.selected-filters {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
    margin-top: -.5rem;
}

.selected-filters button, .empty button {
    color: var(--blue);
    font: 500 var(--p-size) cal-sans-ui, sans-serif;
}

.selected-filters button {
    display: flex;
    align-items: center;
    gap: .375rem;
    color: var(--neutral-900);
    background: var(--blue-accent);
    padding: .5rem .625rem;
    border-radius: .5rem;
}

.empty button {
    margin-left: .5rem;
}
</style>

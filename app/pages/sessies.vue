<template>
    <HistoryOverview v-model="filters" title="Vorige sessies" :by-date="byDate" :groups="hasSessions ? groups : []"
        :count-label="results.length === 1 ? '1 sessie' : results.length + ' sessies'"
        empty-message="Geen sessies met deze filters.">
        <template v-if="!hasSessions" #empty>
            <SessionSkeleton />
        </template>
        <template #default="{ entries }">
            <SessionList :sessions="entries" :favorites="favorites" @open="startSession">
                <template #outcome="{ session }">
                    <NuxtLink v-if="session.choice" :to="editChoiceRoute(session.choice)" class="outcome recorded">
                        <Icon name="tabler:circle-check-filled" aria-hidden="true" />
                        Keuze vastgelegd • {{ impactById[session.choice.outcome].recordedLabel }}
                        <span class="visually-hidden">Keuze voor {{ session.term }} aanpassen</span>
                    </NuxtLink>
                    <NuxtLink v-else :to="sessionChoiceRoute(session)" class="outcome">
                        Wat heb je uiteindelijk gedaan?
                        <span class="visually-hidden">Keuze voor {{ session.term }} toevoegen</span>
                        <Icon name="tabler:plus" aria-hidden="true" />
                    </NuxtLink>
                </template>
            </SessionList>
        </template>
    </HistoryOverview>
</template>

<script setup>
import { choicesBySession, groupSessionsByDate, historyFlowOptions, sessionId } from '~/data/session-history.js'
import { impactById } from '~/data/impact.js'
import { editChoiceRoute, isEmptyDemo, sessionChoiceRoute } from '~/utils/navigation.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: 'Sessies',
    showFooter: true,
})

const route = useRoute()
const { sessions, favorites, startSession } = useProviderHistory()
const hasSessions = computed(() => !isEmptyDemo(route) && sessions.value.length > 0)
const { choices } = useImpactChoices()
const groups = [
    {
        id: 'flow', label: 'Type sessie', icon: 'tabler:receipt',
        options: historyFlowOptions,
    },
    {
        id: 'favorite', label: 'Favorieten', icon: 'tabler:heart',
        options: [{ value: true, label: 'Alleen favorieten' }],
    },
]
const filters = ref({})
const results = computed(() => !hasSessions.value ? [] : sessions.value.filter(session =>
    (!filters.value.flow || session.flow === filters.value.flow) &&
    (!filters.value.favorite || favorites.value.includes(session.key))
))

const byDate = computed(() => {
    const recorded = choicesBySession(choices.value)
    return groupSessionsByDate(results.value.map(session => ({
        ...session, choice: recorded.get(sessionId(session)),
    })))
})
</script>

<style scoped>
.outcome {
    display: flex;
    align-items: center;
    gap: .375rem;
    min-height: 2.75rem;
    margin-inline: .875rem;
    padding-block: .625rem;
    border-top: 1px solid var(--neutral-400);
    color: var(--blue);
}

.outcome svg {
    flex: none;
    width: 1.125rem;
    height: 1.125rem;
    margin-left: auto;
}

.recorded {
    color: var(--green);
}

.recorded svg {
    margin-left: 0;
    width: .875rem;
    height: .875rem;
}
</style>

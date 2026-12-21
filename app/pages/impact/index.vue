<template>
    <main>
        <ImpactCarousel :summary="summary" @change="metric = $event" />

        <NuxtLink to="/impact/keuze" class="btn btn-primary">
            Voeg een keuze toe
            <Icon name="tabler:plus" class="icon" aria-hidden="true" />
        </NuxtLink>

        <p v-if="error" role="alert">{{ error }}</p>

        <section v-if="suggestions.length">
            <h2>Hoe is het afgelopen?</h2>
            <ul class="session-list">
                <li v-for="session in suggestions" :key="sessionId(session)">
                    <SessionCard class="suggestion" :item="session.item" :detail="sessionDateLabel(session)"
                        :to="sessionChoiceRoute(session)">
                        <span class="visually-hidden">Keuze toevoegen voor bekeken optie</span>
                        {{ session.label }} • {{ session.provider.name }}
                        <template #action>
                            <span class="add-choice" aria-hidden="true">
                                <Icon name="tabler:plus" class="icon" />
                            </span>
                        </template>
                    </SessionCard>
                </li>
            </ul>
        </section>

        <ImpactChoiceList v-if="summary.entries.length" :entries="summary.entries" :metric="metric" />
    </main>
</template>

<script setup>
import { summarizeImpact } from '~/data/impact.js'
import { pendingSessions, sessionDateLabel, sessionId } from '~/data/session-history.js'
import { sessionChoiceRoute } from '~/utils/navigation.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: 'Impact',
    showFooter: true,
})

const { sessions } = useProviderHistory()
const { choices, error } = useImpactChoices()
const metric = ref('choices')
const summary = computed(() => summarizeImpact(choices.value))
const suggestions = computed(() => pendingSessions(sessions.value, choices.value))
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

.btn-primary .icon,
.add-choice .icon {
    width: 1.125rem;
    height: 1.125rem;
}

h2 {
    margin-bottom: .875rem;
}

.session-card.suggestion {
    overflow: hidden;
    padding-right: 0;
}

.add-choice {
    display: grid;
    place-items: center;
    align-self: stretch;
    flex: 0 0 2.375rem;
    margin-block: calc(-1 * var(--card-padding));
    margin-left: .5rem;
    border-left: 1px solid #fff;
    background: #f8f6f1;
    color: var(--neutral-900);
}
</style>

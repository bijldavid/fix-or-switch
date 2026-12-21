<template>
    <main>
        <ImpactChoiceForm v-if="ready && !missing" :initial="initial" :session="session" :history="history"
            @save="save" @remove="remove" />
        <p v-if="error" role="alert">{{ error }}</p>
        <p v-else-if="ready && missing" role="status">
            Deze keuze of sessie is niet meer beschikbaar.
            <NuxtLink to="/impact">Terug naar Impact</NuxtLink>
        </p>
    </main>
</template>

<script setup>
import { findItem } from '~/data/search-items.js'
import { choicesBySession, sessionId } from '~/data/session-history.js'

definePageMeta({
    layout: 'breadcrumbs',
    parentPage: 'impact',
    returnTo: ['/sessies', '/impact/keuzes'],
    headerTitle: route => route.query.bewerken ? 'Keuze aanpassen'
        : findItem(route.query.product)?.term ?? 'Keuze toevoegen',
    showFooter: true,
})

const { query } = useRoute()
const { sessions, history } = useProviderHistory()
const { choices, ready, error, saveChoice, removeChoice } = useImpactChoices()
// Terug volgt het vorige overzicht. Na een wijziging tonen we de bijgewerkte grafieken.
const showImpact = usePreviousStep({ parentOnly: true })

const initial = shallowRef(null)
const session = shallowRef(null)
const missing = computed(() => (query.bewerken && !initial.value) || (query.sessie && !session.value))

// Houd het formulier tijdens de teruganimatie intact, ook na verwijderen.
function prepareForm() {
    if (query.bewerken) {
        initial.value = choices.value.find(choice => choice.id === query.bewerken) ?? null
    } else if (query.sessie) {
        session.value = sessions.value.find(entry => entry.key === query.sessie && entry.term === query.product)
        // Een eerder geopende link mag geen tweede keuze voor dezelfde sessie maken.
        if (session.value) {
            initial.value = choicesBySession(choices.value).get(sessionId(session.value)) ?? null
        }
    }
    if (initial.value?.session) session.value = resolveSession(initial.value.session)
}

if (ready.value) prepareForm()
else onMounted(prepareForm)

function save(values) {
    if (saveChoice(values, initial.value, session.value)) showImpact()
}

function remove() {
    if (removeChoice(initial.value.id)) showImpact()
}
</script>

<style scoped>
main {
    display: flex;
    flex-direction: column;
    flex: 1 0 auto;
}

main > p {
    margin-top: 1rem;
    color: var(--neutral-700);
}

main > p a {
    color: var(--blue);
}
</style>

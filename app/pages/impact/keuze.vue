<template>
    <main>
        <ImpactChoiceForm v-if="ready && item" :item="item" :initial="initial" :session="session"
            :edit-product="!session" @edit-product="changeProduct" @save="save" @remove="remove" />
        <p v-if="error" role="alert">{{ error }}</p>
        <p v-else-if="ready && !item" role="status">
            Dit product of deze keuze is niet meer beschikbaar.
            <NuxtLink to="/impact/product">Kies een product</NuxtLink>
        </p>
    </main>
</template>

<script setup>
import { findItem } from '~/data/search-items.js'
import { choicesBySession, sessionId } from '~/data/session-history.js'

definePageMeta({
    layout: 'breadcrumbs',
    parentPage: 'impact',
    returnTo: ['/sessies', '/impact/product'],
    middleware: [(to, from) => {
        if (!to.query.product && !to.query.bewerken && !to.query.sessie) {
            return navigateTo('/impact/product', { replace: true })
        }
        // Alleen bij Impact → product → keuze kunnen we na opslaan twee stappen terug.
        to.meta.viaProduct = from.fullPath === '/impact/product' && useRouter().options.history.state.back === '/impact'
    }],
    headerTitle: route => route.query.bewerken ? 'Keuze aanpassen'
        : findItem(route.query.product)?.term ?? 'Keuze vastleggen',
})

const router = useRouter()
const { query, meta } = useRoute()
const { sessions } = useProviderHistory()
const { choices, ready, error, saveChoice, removeChoice } = useImpactChoices()
const showOverview = usePreviousStep({ parentOnly: true })

const initial = shallowRef(null)
const session = shallowRef(null)
const item = shallowRef(null)

// Houd het formulier tijdens de teruganimatie intact, ook na verwijderen.
function prepareForm() {
    if (query.bewerken) {
        initial.value = choices.value.find(choice => choice.id === query.bewerken)
        if (!initial.value) return
    } else if (query.sessie) {
        session.value = sessions.value.find(entry => entry.sessionId === query.sessie && entry.term === query.product)
        if (!session.value) return
        // Een eerder geopende link mag geen tweede keuze voor dezelfde sessie maken.
        initial.value = choicesBySession(choices.value).get(sessionId(session.value)) ?? null
    }
    if (initial.value?.session) {
        session.value = resolveSession(initial.value.session)
        if (!session.value) return
    }
    item.value = session.value?.item ?? findItem(query.product ?? initial.value?.term)
}

if (ready.value) prepareForm()
else onMounted(prepareForm)

function changeProduct() {
    if (initial.value) {
        return navigateTo({ path: '/impact/product', query: { bewerken: initial.value.id } }, { replace: true })
    }
    if (router.options.history.state.back === '/impact/product') return router.back()
    return navigateTo('/impact/product', { replace: true })
}

function showImpact() {
    if (meta.viaProduct) return router.go(-2)
    return showOverview()
}

function save(values) {
    if (saveChoice(values, initial.value, session.value)) showImpact()
}

function remove() {
    if (removeChoice(initial.value.id)) showImpact()
}
</script>

<style scoped>
main {
    padding-top: 1.33rem;
}

main > p {
    margin-top: 1rem;
    color: var(--neutral-700);
}

main > p a {
    color: var(--blue);
}
</style>

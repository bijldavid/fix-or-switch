<template>
    <ProviderDetail :provider="provider" :is-favorite="hasFavorite(lendingFlow.id, provider.id)"
        :actions="getLendingActions(provider, product)" :practical-info="getLendingInfo(provider)"
        :reasons="getLendingReasons(provider, product, frequencyLabels[frequency])"
        :reviews-to="provider.reviewCount ? { name: 'lenen-huren-aanbod-slug-reviews', params: { slug: provider.id } } : undefined"
        @toggle-favorite="toggleFavorite(lendingFlow.id, provider.id)" @show-options="showOptions" />
</template>

<script setup>
import { getLendingProvider } from '~/data/lending-providers.js'
import { getLendingActions, getLendingInfo, getLendingReasons } from '~/data/lending-options.js'
import { lendingFlow } from '~/data/provider-flows.js'

definePageMeta({
    layout: 'breadcrumbs',
    validate: route => !!getLendingProvider(route.params.slug),
    headerTitle: route => getLendingProvider(route.params.slug)?.name,
    parentPage: 'lenen-huren-aanbod',
})

const route = useRoute()
const router = useRouter()
const provider = computed(() => getLendingProvider(route.params.slug))
const { item, product } = useSelectedItem()
const frequency = useSessionStorage(sessionDataKeys.frequency)
const { hasFavorite, toggleFavorite, recordVisit } = useProviderHistory()

onMounted(() => recordVisit(lendingFlow.id, provider.value.id, item.term, frequency.value))

function showOptions() {
    if (router.options.history.state.back === lendingFlow.overviewPath) return router.back()
    return navigateTo(lendingFlow.overviewPath)
}
</script>

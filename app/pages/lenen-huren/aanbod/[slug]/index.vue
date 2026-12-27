<template>
    <ProviderDetail :provider="provider" :is-favorite="hasFavorite(lendingFlow.id, provider.id)"
        :actions="getLendingActions(provider, product)" :practical-info="getLendingInfo(provider)"
        :reasons="getLendingReasons(provider, product, frequencyLabels[frequency])"
        :reviews-to="provider.reviewCount ? { name: 'lenen-huren-aanbod-slug-reviews', params: { slug: provider.id } } : undefined"
        @toggle-favorite="toggleFavorite(lendingFlow.id, provider.id)" @show-options="navigateBack" />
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
    returnTo: '/profiel/favorieten',
})

const route = useRoute()
const navigateBack = usePreviousStep({ parentOnly: true })
const provider = computed(() => getLendingProvider(route.params.slug))
const { item, product } = useSelectedItem()
const frequency = useSessionStorage(sessionDataKeys.frequency)
const { hasFavorite, toggleFavorite, recordVisit } = useProviderHistory()

onMounted(() => recordVisit(lendingFlow.id, provider.value.id, item.term))
</script>

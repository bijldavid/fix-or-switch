<template>
    <ProviderDetail :provider="provider" :is-favorite="hasFavorite(flow.id, provider.id)"
        :actions="getPurchaseActions(provider, product)" :practical-info="getPurchaseInfo(provider)"
        :reasons="getPurchaseReasons(provider, product, frequencyLabels[frequency])"
        :reviews-to="provider.reviewCount ? { name: 'koop-slug-reviews', params: route.params } : undefined"
        @toggle-favorite="toggleFavorite(flow.id, provider.id)" @show-options="navigateBack" />
</template>

<script setup>
import { getProvider, getProviderFlow } from '~/data/provider-flows.js'
import { getPurchaseActions, getPurchaseInfo, getPurchaseReasons } from '~/data/purchase-options.js'

definePageMeta({
    path: '/:koop(tweedehands|nieuw)/:slug',
    layout: 'breadcrumbs',
    validate: route => !!getProvider(route.params.koop, route.params.slug),
    headerTitle: route => getProvider(route.params.koop, route.params.slug)?.name,
    parentPage: 'koop',
    returnTo: '/profiel/favorieten',
})

const route = useRoute()
const navigateBack = usePreviousStep({ parentOnly: true })
const flow = getProviderFlow(route.params.koop)
const provider = computed(() => getProvider(flow.id, route.params.slug))
const { item, product } = useSelectedItem()
const frequency = useSessionStorage(sessionDataKeys.frequency)
const { hasFavorite, toggleFavorite, recordVisit } = useProviderHistory()

onMounted(() => recordVisit(flow.id, provider.value.id, item.term))
</script>

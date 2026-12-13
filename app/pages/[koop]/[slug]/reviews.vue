<template>
    <ProviderReviews :provider="provider" :reviews="getPurchaseReviews(provider)" />
</template>

<script setup>
import { getProvider } from '~/data/provider-flows.js'
import { getPurchaseReviews } from '~/data/purchase-providers.js'

definePageMeta({
    path: '/:koop(tweedehands|nieuw)/:slug/reviews',
    layout: 'breadcrumbs',
    validate: route => !!getProvider(route.params.koop, route.params.slug)?.reviewCount,
    headerTitle: 'Reviews',
    parentPage: 'koop-slug',
})

const route = useRoute()
const provider = computed(() => getProvider(route.params.koop, route.params.slug))
</script>

<template>
    <ProviderReviews :provider="provider" :reviews="getLendingReviews(provider)" />
</template>

<script setup>
import { getLendingProvider, getLendingReviews } from '~/data/lending-providers.js'

definePageMeta({
    layout: 'breadcrumbs',
    validate: route => !!getLendingProvider(route.params.slug)?.reviewCount,
    headerTitle: 'Reviews',
    parentPage: 'lenen-huren-aanbod-slug',
})

const route = useRoute()
const provider = computed(() => getLendingProvider(route.params.slug))
</script>

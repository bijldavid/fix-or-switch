<template>
    <ProviderReviews :provider="company" :reviews="getReviews(company)" />
</template>

<script setup>
import { getRepairCompany, getReviews } from '~/data/repair-companies.js'

definePageMeta({
    layout: 'breadcrumbs',
    validate: route => !!getRepairCompany(route.params.slug),
    headerTitle: 'Reviews',
    parentPage: 'laten-repareren-slug',
})

const route = useRoute()
const company = computed(() => getRepairCompany(route.params.slug))
</script>

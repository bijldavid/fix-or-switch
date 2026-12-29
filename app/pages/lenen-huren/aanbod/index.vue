<template>
    <ProviderOverview
        :flow-id="lendingFlow.id"
        title="Uitleenpunten in de buurt"
        map-label="Kaart met uitleenpunten in Amsterdam"
        :providers="providers"
        :filter-groups="lendingFilters"
    />
</template>

<script setup>
import { getProviderCard, lendingFlow } from '~/data/provider-flows.js'
import { lendingFilters } from '~/data/lending-options.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: lendingFlow.title,
    breadcrumbParent: 'suggesties',
    parentPage: 'lenen-huren',
    selectedItemTicket: 'details',
})

const providers = lendingFlow.providers.map(provider => getProviderCard(lendingFlow, provider))
</script>

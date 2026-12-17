<template>
    <ProviderOverview
        :flow-id="lendingFlow.id"
        title="Uitleenpunten"
        map-label="Kaart met uitleenpunten in Amsterdam"
        :providers="providers"
        :filter-groups="lendingFilters"
    />
</template>

<script setup>
import { lendingFlow, providerPath } from '~/data/provider-flows.js'
import { getLendingFeatures, lendingFilters } from '~/data/lending-options.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: 'Aanbod',
    parentPage: 'lenen-huren',
    selectedItemTicket: 'details',
})

const providers = lendingFlow.providers.map(provider => ({
    ...provider,
    to: providerPath(lendingFlow, provider.id),
    badge: provider.type === 'app' ? 'APP' : undefined,
    features: getLendingFeatures(provider),
}))
</script>

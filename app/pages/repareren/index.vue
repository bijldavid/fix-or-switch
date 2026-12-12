<template>
    <ProviderOverview title="Reparatie opties" map-label="Kaart met reparatieopties in Amsterdam"
        :providers="providers" :filter-groups="repairFilters" />
</template>

<script setup>
import { providerPath, repairFlow } from '~/data/provider-flows.js'
import { getRepairFeatures, repairFilters } from '~/data/repair-options.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: repairFlow.title,
    parentPage: 'suggesties',
    selectedItemTicket: 'details',
})

const providers = repairFlow.providers.map(company => ({
    ...company,
    to: providerPath(repairFlow, company.id),
    features: getRepairFeatures(company),
}))
</script>

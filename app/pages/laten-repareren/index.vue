<template>
    <ProviderOverview :flow-id="professionalRepairFlow.id" title="Reparateurs in de buurt" map-label="Kaart met reparatieopties in Amsterdam"
        :providers="providers" :filter-groups="professionalRepairFilters" />
</template>

<script setup>
import { getProviderCard, professionalRepairFlow } from '~/data/provider-flows.js'
import { professionalRepairFilters } from '~/data/professional-repair-options.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: professionalRepairFlow.title,
    parentPage: 'suggesties',
    selectedItemTicket: 'details',
})

const providers = professionalRepairFlow.providers.map(provider => getProviderCard(professionalRepairFlow, provider))
</script>

<template>
    <ProviderOverview :flow-id="professionalRepairFlow.id" title="Reparatie opties" map-label="Kaart met reparatieopties in Amsterdam"
        :providers="providers" :filter-groups="professionalRepairFilters" />
</template>

<script setup>
import { providerPath, professionalRepairFlow } from '~/data/provider-flows.js'
import { getProfessionalRepairFeatures, professionalRepairFilters } from '~/data/professional-repair-options.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: professionalRepairFlow.title,
    parentPage: 'suggesties',
    selectedItemTicket: 'details',
})

const providers = professionalRepairFlow.providers.map(company => ({
    ...company,
    to: providerPath(professionalRepairFlow, company.id),
    features: getProfessionalRepairFeatures(company),
}))
</script>

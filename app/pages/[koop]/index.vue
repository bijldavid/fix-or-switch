<template>
    <ProviderOverview :flow-id="flow.id" :title="flow.overviewTitle" :map-label="flow.mapLabel"
        :providers="providers" :filter-groups="purchaseFilters" />
</template>

<script setup>
import { getProviderFlow, providerPath } from '~/data/provider-flows.js'
import { getPurchaseFeatures, purchaseFilters } from '~/data/purchase-options.js'

definePageMeta({
    path: '/:koop(tweedehands|nieuw)',
    layout: 'breadcrumbs',
    validate: route => !!getProviderFlow(route.params.koop),
    headerTitle: route => getProviderFlow(route.params.koop)?.title,
    parentPage: 'suggesties',
    selectedItemTicket: 'details',
})

const route = useRoute()
const flow = getProviderFlow(route.params.koop)
const providers = flow.providers.map(provider => ({
    ...provider,
    to: providerPath(flow, provider.id),
    badge: provider.type === 'app' ? 'APP' : undefined,
    features: getPurchaseFeatures(provider),
}))
</script>

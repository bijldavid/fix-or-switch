<template>
    <ProviderDetail :provider="company" :is-favorite="isFavorite"
        :actions="getRepairActions(company)" :practical-info="getPracticalInfo(company)"
        :reasons="getRepairReasons(company, product, frequencyLabels[frequency])"
        :reviews-to="{ name: 'repareren-slug-reviews', params: { slug: company.id } }"
        @toggle-favorite="toggleFavorite(repairFlow.id, company.id)" @show-options="showOptions" />
</template>

<script setup>
import { getPracticalInfo, getRepairCompany } from '~/data/repair-companies.js'
import { getRepairActions, getRepairReasons } from '~/data/repair-options.js'
import { repairFlow } from '~/data/provider-flows.js'

definePageMeta({
    layout: 'breadcrumbs',
    validate: route => !!getRepairCompany(route.params.slug),
    headerTitle: route => getRepairCompany(route.params.slug)?.name,
    parentPage: 'repareren',
})

const route = useRoute()
const company = computed(() => getRepairCompany(route.params.slug))
const router = useRouter()
const { item, product } = useSelectedItem()
const frequency = useSessionStorage(sessionDataKeys.frequency)
const { hasFavorite, toggleFavorite, recordVisit } = useProviderHistory()
const isFavorite = computed(() => hasFavorite(repairFlow.id, company.value.id))

onMounted(() => recordVisit(repairFlow.id, company.value.id, item.term, frequency.value))

function showOptions() {
    if (router.options.history.state.back === repairFlow.overviewPath) return router.back()
    return navigateTo(repairFlow.overviewPath)
}
</script>

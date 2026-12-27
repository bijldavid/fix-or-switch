<template>
    <ProviderDetail :provider="company" :is-favorite="isFavorite"
        :actions="getProfessionalRepairActions(company)" :practical-info="getPracticalInfo(company)"
        :reasons="getProfessionalRepairReasons(company, product, frequencyLabels[frequency])"
        :reviews-to="{ name: 'laten-repareren-slug-reviews', params: { slug: company.id } }"
        @toggle-favorite="toggleFavorite(professionalRepairFlow.id, company.id)" @show-options="navigateBack" />
</template>

<script setup>
import { getPracticalInfo, getRepairCompany } from '~/data/repair-companies.js'
import { getProfessionalRepairActions, getProfessionalRepairReasons } from '~/data/professional-repair-options.js'
import { professionalRepairFlow } from '~/data/provider-flows.js'

definePageMeta({
    layout: 'breadcrumbs',
    validate: route => !!getRepairCompany(route.params.slug),
    headerTitle: route => getRepairCompany(route.params.slug)?.name,
    parentPage: 'laten-repareren',
    returnTo: '/profiel/favorieten',
})

const route = useRoute()
const company = computed(() => getRepairCompany(route.params.slug))
const navigateBack = usePreviousStep({ parentOnly: true })
const { item, product } = useSelectedItem()
const frequency = useSessionStorage(sessionDataKeys.frequency)
const { hasFavorite, toggleFavorite, recordVisit } = useProviderHistory()
const isFavorite = computed(() => hasFavorite(professionalRepairFlow.id, company.value.id))

onMounted(() => recordVisit(professionalRepairFlow.id, company.value.id, item.term))
</script>

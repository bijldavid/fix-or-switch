<template>
    <ProductTicket :item="item" :details="showDetails ? ticketDetails : []" truncate
        :edit-label="showDetails ? 'Situatie bewerken' : ''" @edit="$emit('edit')" />
</template>

<script setup>
import { computed } from 'vue'
import { sessionDataKeys, useSessionStorage } from '~/composables/useSessionStorage'

defineProps({
    showDetails: {
        type: Boolean,
        default: true,
    },
})

defineEmits(['edit'])
const { item, situationLabels } = useSelectedItem()
const situatie = useSessionStorage(sessionDataKeys.situation)
const frequentie = useSessionStorage(sessionDataKeys.frequency)
const merk = useSessionStorage(sessionDataKeys.brand)
const stuk = useSessionStorage(sessionDataKeys.damage)
const overig = useSessionStorage(sessionDataKeys.other)

const ticketDetails = computed(() => {
    const details = []

    if (situatie.value === 'optie0') {
        details.push(
            { label: 'Kapot:', value: stuk.value.trim() || 'Onbekend' },
            { label: 'Model:', value: merk.value.trim() || 'Onbekend' },
        )
    } else if (situationLabels[situatie.value]) {
        details.push({ label: 'Situatie:', value: situationLabels[situatie.value] })
    }

    details.push({ label: 'Gebruik:', value: frequencyLabels[frequentie.value] ?? 'Onbekend' })

    if (overig.value.trim()) {
        details.push({ label: 'Overig:', value: overig.value })
    }

    return details
})
</script>

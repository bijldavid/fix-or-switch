<template>
    <ul class="session-list">
        <li v-for="choice in choices" :key="choice.id">
            <SessionCard :item="findItem(choice.term)" :detail="showDate ? formatDate(choice.date) : ''"
                :to="editChoiceRoute(choice)">
                <span class="visually-hidden">Keuze aanpassen</span>
                <span class="swatch" :style="{ background: impactById[choice.outcome].color }"></span>
                {{ impactById[choice.outcome].label }}
                <template v-if="choice.paidCents != null"> • {{ formatEuros(choice.paidCents) }}</template>
                <template #action>
                    <Icon name="tabler:pencil" class="edit" aria-hidden="true" />
                </template>
            </SessionCard>
        </li>
    </ul>
</template>

<script setup>
import { formatEuros, impactById } from '~/data/impact.js'
import { findItem } from '~/data/search-items.js'
import { editChoiceRoute } from '~/utils/navigation.js'

defineProps({
    choices: { type: Array, required: true },
    showDate: Boolean,
})

const dateFormat = new Intl.DateTimeFormat('nl-NL', { dateStyle: 'short' })

function formatDate(date) {
    return date ? dateFormat.format(new Date(`${date}T00:00:00`)) : ''
}
</script>

<style scoped>
.edit {
    flex: none;
    align-self: flex-start;
    width: .875rem;
    height: .875rem;
    margin-left: .25rem;
    color: var(--neutral-900);
}

.swatch {
    display: inline-block;
    width: .5rem;
    height: .5rem;
    margin-right: .25rem;
    border-radius: 2px;
}
</style>

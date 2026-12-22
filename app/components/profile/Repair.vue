<template>
    <fieldset class="repair-options">
        <legend :class="{ 'visually-hidden': !label }">{{ label || 'Ga jij graag zelf aan de slag?' }}</legend>
        <label v-for="option in repairOptions" :key="option.value" class="radio-card shadow"
            :class="{ 'white-card': repair !== option.value }">
            <Icon :name="option.icon" class="icon" aria-hidden="true" />
            <span class="details">
                <span>{{ option.label }}</span>
                <span class="radio-description">{{ option.description }}</span>
            </span>
            <ClearableRadio v-model="repair" name="repair" :value="option.value" />
        </label>
    </fieldset>
</template>

<script setup>
import { repairOptions } from '~/data/profile.js'

defineProps({ label: String })
const repair = defineModel({ type: String, required: true })
</script>

<style scoped>
.repair-options {
    display: grid;
    grid-auto-rows: 1fr;
    gap: .5rem;
}

.repair-options legend:not(.visually-hidden) {
    margin-bottom: .75rem;
    font: 500 var(--h2-size)/1.15 cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

.repair-options label {
    align-items: center;
    gap: .625rem;
    padding: .875rem;
}

.repair-options .details {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: .25rem;
}
</style>

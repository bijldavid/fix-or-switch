<template>
    <fieldset class="preferences">
        <legend>
            Kies maximaal {{ limit }} opties
            <span class="counter" role="status" aria-atomic="true">
                {{ preferences.length }}/{{ limit }}<span class="visually-hidden"> gekozen</span>
            </span>
        </legend>
        <label v-for="option in options" :key="option" class="radio-card shadow"
            :class="{ 'white-card': !preferences.includes(option) }">
            <AppImage :src="`/images/${option}.webp`" width="1158" height="464" alt="" draggable="false" />
            <span class="caption">
                <input v-model="preferences" type="checkbox" name="preferences" :value="option"
                    :disabled="atLimit && !preferences.includes(option)" data-press-label>
                {{ option }}
            </span>
        </label>
    </fieldset>
</template>

<script setup>
const preferences = defineModel({ type: Array, required: true })
const options = ['Geld besparen', 'Duurzaamheid', 'Tijd besparen', 'Gemak', 'Kwaliteit', 'Dichtbij huis']
const limit = 3
const atLimit = computed(() => preferences.value.length >= limit)
</script>

<style scoped>
.preferences {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .5rem;
    min-width: 0;
}

.preferences legend {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: .75rem;
    font: 500 var(--h2-size) cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

.counter {
    font-size: var(--p-size);
    color: var(--neutral-600);
    font-weight: 400;
}

.preferences label {
    flex-direction: column;
    overflow: hidden;
}

.preferences label:has(input:checked) {
    outline: 1px solid var(--blue);
}

.preferences label:has(input:disabled) {
    opacity: .5;
    cursor: not-allowed;
}

.preferences input[type="checkbox"] {
    border-radius: .3125rem;
}

.preferences img {
    width: 100%;
    height: auto;
}

.preferences .caption {
    display: flex;
    flex: 1;
    align-items: center;
    gap: .625rem;
    padding: .75rem .875rem;
}

@media (max-width: 360px) {
    .preferences .caption {
        gap: .5rem;
        padding-inline: .625rem;
    }
}

@media (max-width: 600px) and (max-height: 640px) {
    .preferences legend {
        margin-bottom: .5rem;
    }

    .preferences .caption {
        padding-block: .375rem;
    }
}
</style>

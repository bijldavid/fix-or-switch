<template>
    <fieldset>
        <legend class="visually-hidden">{{ label }}</legend>
        <label :for="id">{{ label }} <span>Optioneel</span></label>
        <textarea :id="id" ref="field" v-model="value" :name="id" rows="3" :placeholder="placeholder"></textarea>
        <ul v-if="matches.length" ref="suggestions" :aria-label="'Suggesties voor ' + label.toLowerCase()">
            <li v-for="suggestion in matches" :key="suggestion">
                <button type="button" class="white-card shadow" @click="choose(suggestion, $event)">
                    <Icon name="tabler:plus" aria-hidden="true" />
                    {{ suggestion }}
                </button>
            </li>
        </ul>
    </fieldset>
</template>

<script setup>
import { matchingSuggestions } from '~/data/situation-suggestions.js'

const props = defineProps({
    id: { type: String, required: true },
    label: { type: String, required: true },
    placeholder: { type: String, required: true },
    options: { type: Array, required: true },
})
const value = defineModel({ type: String, required: true })
const field = ref(null)
const suggestions = ref(null)
const matches = computed(() => matchingSuggestions(props.options, value.value))

watch(matches, () => {
    if (suggestions.value) suggestions.value.scrollLeft = 0
}, { flush: 'post' })

function choose(suggestion, event) {
    value.value = suggestion
    if (event.detail === 0) field.value.focus()
}
</script>

<style scoped>
fieldset {
    min-width: 0;
}

textarea {
    display: block;
    width: 100%;
    min-height: 6rem;
    margin-top: .5rem;
    padding: .875rem;
    border-radius: .875rem;
    background: var(--neutral-400);
    color: var(--neutral-900);
    font: 400 var(--h3-size)/1.5 cal-sans-ui, sans-serif;
    resize: vertical;
}

@supports (-webkit-touch-callout: none) {
    textarea {
        font-size: 16px;
    }
}

textarea::placeholder {
    font-size: var(--h3-size);
    color: var(--neutral-700);
}

ul {
    display: flex;
    gap: .5rem;
    margin: 0 calc(-1 * var(--inline-padding)) -.75rem;
    padding: .625rem var(--inline-padding) .75rem;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-padding-inline: var(--inline-padding);
}

button {
    display: flex;
    align-items: center;
    gap: .375rem;
    padding: .625rem .875rem .625rem .75rem;
    border-radius: .875rem;
    white-space: nowrap;
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    color: var(--neutral-700);
    background: var(--neutral-100);
}

button svg {
    width: 1rem;
    height: 1rem;
}
</style>

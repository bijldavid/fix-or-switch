<template>
    <textarea :id="id" ref="field" v-model="value" :name="id" :rows="compact ? 2 : 3"
        :class="{ compact }" :placeholder="placeholder" :aria-controls="showSuggestions ? listId : undefined"
        @focus="active = true" @blur="leave" @keydown.esc="active = false"
        @input="active = $event.target.matches(':focus')"></textarea>
    <Teleport v-if="showSuggestions" to="body" :disabled="keyboardTop === null">
        <ul :id="listId" ref="suggestions" class="text-suggestions" aria-label="Suggesties"
            :class="{ docked: keyboardTop !== null }" :style="{ top: keyboardTop === null ? null : keyboardTop + 'px' }"
            @mousedown.prevent @focusout="leave">
            <li v-for="suggestion in matches" :key="suggestion">
                <button type="button" @click="choose(suggestion)">{{ suggestion }}</button>
            </li>
        </ul>
    </Teleport>
</template>

<script setup>
import { matchingSuggestions } from '~/data/situation-suggestions.js'

const props = defineProps({
    id: { type: String, required: true },
    placeholder: { type: String, required: true },
    options: { type: Array, required: true },
    compact: Boolean,
})
const value = defineModel({ type: String, required: true })
const listId = useId()
const field = ref(null)
const suggestions = ref(null)
const active = ref(false)
const matches = computed(() => matchingSuggestions(props.options, value.value))
const showSuggestions = computed(() => active.value && matches.value.length > 0)
const keyboardTop = useSuggestionPosition(field, suggestions, computed(() => active.value && props.options.length > 0))

watch(matches, () => {
    if (suggestions.value) suggestions.value.scrollLeft = 0
}, { flush: 'post' })

function leave(event) {
    if (event.relatedTarget === field.value || suggestions.value?.contains(event.relatedTarget)) return
    active.value = false
}

function choose(suggestion) {
    field.value.focus({ preventScroll: true })
    value.value = suggestion
}
</script>

<style scoped>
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

textarea.compact {
    min-height: 0;
    background: var(--neutral-300);
    border: 1px solid var(--neutral-400);
}

textarea.compact::placeholder {
    color: var(--neutral-600);
}

.text-suggestions {
    display: flex;
    align-items: center;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
}

.docked {
    position: fixed;
    z-index: 20;
    inset-inline: 0;
    translate: 0 -100%;
    background: var(--neutral-100);
    border-top: 1px solid var(--neutral-400);
}

li + li {
    border-left: 1px solid var(--neutral-400);
}

button {
    padding-inline: .875rem;
    min-height: 2.75rem;
    white-space: nowrap;
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    color: var(--neutral-700);
}

button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: -2px;
}
</style>

<template>
    <textarea :id="id" ref="field" v-model="value" :name="id" :rows="compact ? 2 : 3"
        :class="{ compact }" :placeholder="placeholder" :aria-controls="showSuggestions ? listId : undefined"
        @focus="active = true" @click="active = true" @blur="leave" @keydown.esc="active = false"
        @input="active = $event.target.matches(':focus')"></textarea>
    <div v-if="options.length" class="suggestion-row" :class="{ expanded: showSuggestions }" :inert="!showSuggestions">
        <Transition name="pills" @after-enter="reveal">
            <ul v-if="showSuggestions" :id="listId" ref="suggestions" class="text-suggestions"
                aria-label="Suggesties" @mousedown.prevent @focusout="leave" @keydown.esc="dismiss">
                <li v-for="(suggestion, index) in matches" :key="suggestion" :style="{ '--index': index }">
                    <button type="button" class="white-card shadow" @click="choose(suggestion)">
                        <Icon name="tabler:plus" aria-hidden="true" />
                        {{ suggestion }}
                    </button>
                </li>
            </ul>
        </Transition>
    </div>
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

watch(matches, () => {
    if (suggestions.value) suggestions.value.scrollLeft = 0
}, { flush: 'post' })

function leave(event) {
    if (event.relatedTarget === field.value || suggestions.value?.contains(event.relatedTarget)) return
    active.value = false
}

function reveal(row) {
    if (document.activeElement !== field.value) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    row.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reducedMotion ? 'instant' : 'smooth' })
}

function dismiss() {
    field.value.focus({ preventScroll: true })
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

/* Laat de hoogte ook bij snel wissen of typen vanaf de huidige positie bewegen. */
.suggestion-row {
    display: grid;
    grid-template-rows: 0fr;
    margin-inline: calc(-1 * var(--inline-padding));
}

.suggestion-row.expanded {
    grid-template-rows: 1fr;
    margin-bottom: -.75rem;
}

.text-suggestions {
    display: flex;
    min-height: 0;
    gap: .5rem;
    padding-inline: var(--inline-padding);
    overflow: auto hidden;
    overscroll-behavior-x: contain;
    scroll-padding-inline: var(--inline-padding);
    scrollbar-width: none;
}

li {
    padding-block: .625rem .75rem;
}

button {
    display: flex;
    align-items: center;
    gap: .375rem;
    padding: .625rem .875rem .625rem .75rem;
    border-radius: .875rem;
    white-space: nowrap;
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    color: var(--neutral-900);
    background: var(--neutral-100);
}

button svg {
    width: 1rem;
    height: 1rem;
}

button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: -2px;
}

@media (prefers-reduced-motion: no-preference) {
    .suggestion-row {
        transition: grid-template-rows var(--page-slide-duration) var(--page-slide-easing),
            margin-bottom var(--page-slide-duration) var(--page-slide-easing);
    }

    .pills-enter-active,
    .pills-leave-active {
        transition: opacity var(--page-slide-duration) var(--page-slide-easing);
    }

    .pills-enter-from,
    .pills-leave-to {
        opacity: 0;
    }

    .pills-enter-active li,
    .pills-leave-active li {
        transition: opacity .16s ease-out, scale .2s var(--page-slide-easing), filter .18s ease-out;
    }

    .pills-enter-active li {
        transition-delay: calc(30ms + min(var(--index), 3) * 22ms);
    }

    .pills-enter-from li,
    .pills-leave-to li {
        opacity: 0;
        scale: .92;
        filter: blur(2px);
    }
}
</style>

<template>
    <ul class="actions" :style="{ '--columns': columns }">
        <li v-for="action in actions" :key="action.id" :class="{ 'primary-action': action.primary }">
            <a v-if="action.href" :href="action.href" class="white-card shadow"
                :target="action.id === 'directions' ? '_blank' : undefined" rel="noopener noreferrer">
                <Icon :name="action.icon" class="icon" aria-hidden="true" />
                {{ action.label }}
            </a>
            <button v-else class="white-card shadow" type="button" @click="startLoading(action, $event)">
                <Icon :name="action.icon" class="icon" aria-hidden="true" />
                {{ action.label }}
            </button>
        </li>
    </ul>

    <Teleport v-if="panel" :to="panel.parentElement">
        <Transition name="loading">
            <section v-if="pending" class="action-loading" :style="{ '--duration': duration + 'ms' }"
                @keydown.esc="stopLoading">
                <div role="status">
                    <Icon :name="pending.icon" class="icon" aria-hidden="true" />
                    <h2>{{ providerName }}</h2>
                    <p>{{ loadingText[pending.id] ?? 'Laden…' }}</p>
                </div>
                <button ref="cancel" class="btn btn-secondary" type="button" @click="stopLoading">Annuleren</button>
            </section>
        </Transition>
    </Teleport>
</template>

<script setup>
const props = defineProps({
    providerName: { type: String, required: true },
    actions: { type: Array, required: true },
})

const columns = computed(() => Math.max(1, props.actions.filter(action => !action.primary).length))
const duration = 5000
const loadingText = {
    call: 'Telefoon openen…',
    ask: 'Telefoon openen…',
    directions: 'Route laden…',
    booking: 'Agenda openen…',
    website: 'Website laden…',
    search: 'Aanbod zoeken…',
    catalog: 'Assortiment laden…',
}
const panel = shallowRef(null)
const pending = shallowRef(null)
const cancel = ref(null)
let trigger
let timer

function startLoading(action, event) {
    if (pending.value) return
    trigger = event.currentTarget
    // Cover the scroll area without remounting the details or losing their scroll position.
    panel.value = trigger.closest('.page-panel')
    panel.value.inert = true
    pending.value = action
    nextTick(() => cancel.value?.focus({ preventScroll: true }))
    timer = setTimeout(stopLoading, duration)
}

function stopLoading() {
    clearTimeout(timer)
    pending.value = null
    panel.value.inert = false
    trigger.focus({ preventScroll: true })
}

onBeforeUnmount(() => {
    clearTimeout(timer)
    if (panel.value) panel.value.inert = false
})
</script>

<style scoped>
.actions {
    display: grid;
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
    gap: .5rem .33rem;
}

.actions li :is(a, button) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .33rem;
    width: 100%;
    height: 100%;
    overflow-wrap: anywhere;
    padding: .5rem .125rem;
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    border-radius: .875rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

.actions li :is(a, button) .icon {
    width: 1.25rem;
    height: 1.25rem;
}

.primary-action {
    grid-column: 1 / -1;
}

.actions .primary-action :is(a, button) {
    flex-direction: row-reverse;
    gap: .5rem;
    padding: .65rem .875rem;
    font-size: var(--h3-size);
    text-align: center;
    text-wrap: balance;
}

.action-loading {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-rows: 1fr auto;
    padding: var(--block-padding) var(--inline-padding);
    background: var(--neutral-200);
}

.action-loading div {
    display: grid;
    justify-items: center;
    align-self: center;
    gap: .625rem;
}

.action-loading .icon {
    width: 2.5rem;
    height: 2.5rem;
    padding: .375rem;
    border: 1px solid var(--neutral-400);
    border-radius: .875rem;
    background: var(--neutral-300);
    color: var(--neutral-700);
}

.action-loading .icon :deep(path) {
    stroke-width: 1.875px;
}

.action-loading p {
    color: var(--neutral-700);
}

@media (prefers-reduced-motion: no-preference) {
    .loading-enter-active,
    .loading-leave-active {
        transition: opacity .2s ease;
    }

    .loading-enter-from,
    .loading-leave-to {
        opacity: 0;
    }

    .action-loading div::after {
        content: '';
        width: 9rem;
        height: .2rem;
        margin-top: .375rem;
        border-radius: 1rem;
        background: linear-gradient(var(--blue) 0 0) left no-repeat var(--neutral-400);
        animation: progress var(--duration) linear forwards;
    }

    @keyframes progress {
        from { background-size: 0 100%; }
        15% { background-size: 46% 100%; }
        75% { background-size: 85% 100%; }
        to { background-size: 100% 100%; }
    }
}
</style>

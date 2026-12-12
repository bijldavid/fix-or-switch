<template>
    <button type="button" class="filter-toggle" :popovertarget="menuId"
        :aria-controls="menuId" aria-label="Filters openen">
        <Icon name="tabler:adjustments-horizontal" class="icon" aria-hidden="true" />
    </button>

    <fieldset :id="menuId" class="filters" popover="auto">
        <legend class="visually-hidden">Filter opties</legend>
        <fieldset v-for="group in groups" :key="group.id" class="filter-group">
            <legend>
                <Icon :name="group.icon" class="icon" aria-hidden="true" />
                <span>{{ group.label }}</span>
            </legend>
            <label v-for="option in [all, ...group.options]" :key="option.value ?? 'all'" class="filter-option">
                <input type="radio" class="visually-hidden" :name="group.id" :value="option.value"
                    :checked="(filters[group.id] ?? null) === option.value"
                    @change="filters = { ...filters, [group.id]: option.value }">
                <span>{{ option.label }}</span>
            </label>
        </fieldset>
    </fieldset>
</template>

<script setup>
defineProps({
    groups: { type: Array, required: true },
})

const filters = defineModel({ type: Object, required: true })
const menuId = useId()
const all = { value: null, label: 'Alles' }
</script>

<style scoped>
.filter-toggle {
    anchor-name: --provider-filter-toggle;
    position: relative;
    display: grid;
    place-items: center;
    margin-left: auto;
    color: var(--neutral-900);
    isolation: isolate;
    z-index: 1;
}

.filter-toggle:has(+ .filters:popover-open) {
    color: var(--blue);
}

.filter-toggle:has(+ .filters:popover-open) .icon :deep(path) {
    stroke: var(--blue);
}

.filter-toggle .icon {
    width: var(--options-heading-height);
    height: var(--options-heading-height);
}

.filters {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    width: min(24rem, calc(100vw - 2 * var(--inline-padding)));
    max-height: min(65dvh, 32rem);
    overflow-y: auto;
}

.filters:popover-open {
    display: flex;
}

.filters[popover] {
    position-anchor: --provider-filter-toggle;
    position: absolute;
    inset: auto;
    margin: .5rem 0;
    padding: 1rem;
    border: 0;
    border-radius: 1rem;
    background: var(--neutral-100);
    outline: 1px solid #fff;
    box-shadow:
        inset 0 4px 20px rgba(0, 0, 0, 0.025),
        0 4px 20px rgba(0, 0, 0, 0.05);
}

@supports (position-area: bottom span-left) {
    .filters[popover] {
        position-area: bottom span-left;
        position-try-fallbacks: flip-block;
        translate: 0 2px;
    }
}

.filters .filter-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: .375rem;
    border: 0;
}

.filters .filter-group legend {
    display: flex;
    align-items: center;
    gap: .5rem;
    width: 100%;
    margin-bottom: .5rem;
    color: var(--neutral-900);
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--p-size);
    font-weight: 500;
}

.filters .filter-group legend .icon {
    width: 1rem;
    height: 1rem;
}

.filters .filter-option {
    position: relative;
    cursor: pointer;
}

.filters .filter-option span {
    display: block;
    padding: .4rem .625rem;
    border: 1px solid var(--neutral-300);
    border-radius: 5px;
    background: var(--neutral-100);
    color: var(--neutral-900);
    font-family: cal-sans-ui, sans-serif;
    font-weight: 400;
    font-size: var(--p-size);
    line-height: 1.2;
    transition: background-color .15s ease, border-color .15s ease;
}

.filters .filter-option input:checked+span {
    border-color: var(--blue);
    background: var(--blue-accent);
}

.filters .filter-option input:focus-visible+span {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
}

.filters .filter-option input {
    position: absolute;
    inset: 0;
    cursor: pointer;
}
</style>

<template>
    <ul class="actions" :style="{ '--columns': columns }">
        <li v-for="action in actions" :key="action.id" :class="{ 'primary-action': action.primary }">
            <a v-if="action.href" :href="action.href" class="white-card shadow">
                <Icon :name="action.icon" class="icon" />
                {{ action.label }}
            </a>
            <template v-else>
                <button class="white-card shadow" type="button" :popovertarget="prefix + action.id">
                    <Icon :name="action.icon" class="icon" />
                    {{ action.label }}
                </button>
                <div :id="prefix + action.id" popover>
                    <h3>{{ providerName }}</h3>
                    <p>{{ action.message }}</p>
                </div>
            </template>
        </li>
    </ul>
</template>

<script setup>
const props = defineProps({
    providerName: { type: String, required: true },
    actions: { type: Array, required: true },
})

const prefix = useId()
const columns = computed(() => Math.max(1, props.actions.filter(action => !action.primary).length))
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

[popover] {
    margin: auto;
    max-width: min(18rem, 85vw);
    padding: 1rem;
    border: 1px solid var(--neutral-400);
    border-radius: 1rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

[popover]::backdrop {
    background: #31271c33;
}

[popover] p {
    margin-top: .5rem;
}
</style>

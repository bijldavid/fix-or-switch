<template>
    <ul class="actions">
        <li v-for="action in actions" :key="action.id">
            <a v-if="action.href" :href="action.href" class="shadow">
                <Icon :name="action.icon" class="icon" />
                {{ action.label }}
            </a>
            <template v-else>
                <button class="shadow" type="button" :popovertarget="prefix + action.id">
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
defineProps({
    providerName: { type: String, required: true },
    actions: { type: Array, required: true },
})

const prefix = useId()
</script>

<style scoped>
.actions {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: .33rem;
}

.actions li :is(a, button) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .33rem;
    width: 100%;
    padding: .5rem .125rem;
    font: 400 var(--p-size)/1.2 cal-sans-ui, sans-serif;
    border-radius: .875rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

.actions li :is(a, button) .icon {
    width: 1.25rem;
    height: 1.25rem;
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

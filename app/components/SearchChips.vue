<template>
    <ul>
        <li v-for="item in items" :key="item.term">
            <component :is="to ? NuxtLink : 'button'" v-bind="to ? { to } : { type: 'button' }"
                class="result white-card shadow" @click="$emit('open', $event, item)">
                <Icon :name="icon || getIcon(item)" aria-hidden="true" />
                {{ item.label ?? item.term }}
            </component>
        </li>
    </ul>
</template>

<script setup>
import { NuxtLink } from '#components'
import { getIcon } from '~/data/search-items.js'

defineProps({
    items: { type: Array, required: true },
    icon: String,
    to: String,
})
defineEmits(['open'])
</script>

<style scoped>
ul {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
}

.result {
    display: flex;
    align-items: center;
    gap: .5rem;
    padding: .625rem .875rem .625rem .75rem;
    border-radius: .875rem;
    background: var(--neutral-100);
    color: var(--neutral-700);
    font: 400 var(--h3-size)/1.15 cal-sans-ui, sans-serif;
    text-align: left;
}

svg {
    flex: none;
    width: 1rem;
    height: 1rem;
}

svg :deep(path) {
    stroke-width: 1.125px;
}
</style>

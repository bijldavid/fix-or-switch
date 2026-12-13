<template>
    <ul class="session-list">
        <li v-for="session in sessions" :key="session.key + session.term">
            <NuxtLink :to="session.to" class="shadow" @click="$emit('open', $event, session.item, session)">
                <Icon :name="`tabler:${getIcon(session.item)}`" class="icon" aria-hidden="true" />
                <div>
                    <h3>{{ session.term }}</h3>
                    <p>{{ session.label }} • {{ session.provider.name }}</p>
                </div>
                <Icon v-if="favorites.includes(session.key)" name="tabler:heart-filled" class="heart" aria-label="Favoriet" />
                <Icon name="tabler:chevron-right" class="icon" aria-hidden="true" />
            </NuxtLink>
        </li>
    </ul>
</template>

<script setup>
import { getIcon } from '~/data/search-items.js'

defineProps({
    sessions: { type: Array, required: true },
    favorites: { type: Array, required: true },
})
defineEmits(['open'])
</script>

<style scoped>
.session-list {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

.session-list a {
    display: flex;
    gap: .5rem;
    align-items: center;
    background: var(--neutral-100);
    padding: .875rem;
    border-radius: 1.25rem;
}

.session-list a .icon:first-of-type {
    height: 2.5rem;
    width: 2.5rem;
    background: var(--neutral-300);
    padding: .33rem;
    border-radius: .75rem;
}

.session-list a .icon:first-of-type :deep(path) {
    stroke-width: 1.875px;
    stroke: var(--neutral-700);
}

.session-list a>div {
    margin-right: auto;
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

.session-list a .icon {
    height: 1.25rem;
    width: 1.25rem;
}

.session-list a .icon :deep(path) {
    stroke: var(--neutral-900);
}

.icon, .heart {
    flex-shrink: 0;
}

.heart {
    color: var(--blue);
    width: 1rem;
    height: 1rem;
}
</style>

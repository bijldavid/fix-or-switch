<template>
    <ul class="session-list">
        <li v-for="session in sessions" :key="session.key + session.term"
            :class="{ 'white-card shadow': $slots.outcome }">
            <SessionCard :item="session.item" :to="session.to" :favorite="favorites.includes(session.key)"
                :detail="showDate && session.visitedAt ? sessionDateLabel(session) : undefined"
                :embedded="!!$slots.outcome" @click="$emit('open', $event, session.item, session)">
                {{ session.label }} • {{ session.provider.name }}
            </SessionCard>
            <slot name="outcome" :session="session" />
        </li>
    </ul>
</template>

<script setup>
import { sessionDateLabel } from '~/data/session-history.js'

defineProps({
    showDate: Boolean,
    sessions: { type: Array, required: true },
    favorites: { type: Array, required: true },
})
defineEmits(['open'])
</script>

<style scoped>
li.white-card {
    background: var(--neutral-100);
    border-radius: 1.25rem;
}

li.white-card .session-card {
    background: transparent;
}
</style>

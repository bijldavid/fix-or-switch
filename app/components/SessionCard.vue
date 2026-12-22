<template>
    <NuxtLink :to="to" class="session-card" :class="{ 'white-card shadow': !embedded }">
        <Icon :name="getIcon(item)" class="icon" aria-hidden="true" />
        <div>
            <h3>{{ item.term }}</h3>
            <span v-if="detail || $slots.detail" class="detail">
                <slot name="detail">{{ detail }}</slot>
            </span>
            <p class="sub-text">
                <slot />
            </p>
        </div>
        <Icon v-if="favorite" name="tabler:heart-filled" class="heart" aria-label="Favoriet" />
        <slot name="action">
            <Icon name="tabler:chevron-right" class="icon last-icon" aria-hidden="true" />
        </slot>
    </NuxtLink>
</template>

<script setup>
import { getIcon } from '~/data/search-items.js'

defineProps({
    item: { type: Object, required: true },
    to: { type: [String, Object], required: true },
    detail: String,
    favorite: Boolean,
    embedded: Boolean,
})
</script>

<style scoped>
.session-card {
    --card-padding: .875rem;
    display: flex;
    gap: .5rem;
    align-items: center;
    background: var(--neutral-100);
    padding: var(--card-padding);
    border-radius: 1.25rem;
}

.session-card .icon:first-of-type {
    height: 2.5rem;
    width: 2.5rem;
    background: var(--neutral-300);
    padding: .33rem;
    border-radius: .75rem;
}

.session-card .icon:first-of-type :deep(path) {
    stroke-width: 1.875px;
    stroke: var(--neutral-700);
}

.session-card>div {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: .25rem .5rem;
    min-width: 0;
    overflow-wrap: anywhere;
}

.session-card p {
    width: 100%;
}

.session-card .sub-text {
    line-height: 1.4;
}

.session-card .icon {
    width: 1.25rem;
    height: 1.25rem;
}

.session-card .icon :deep(path) {
    stroke: var(--neutral-900);
}

.detail {
    margin-left: auto;
    font-size: var(--small-text);
    white-space: nowrap;
}

.icon,
.heart {
    flex-shrink: 0;
}

.heart {
    color: var(--blue);
    width: 1rem;
    height: 1rem;
}
</style>

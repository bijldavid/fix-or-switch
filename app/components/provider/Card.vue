<template>
    <NuxtLink class="company-card white-card shadow" :to="provider.to"
        :aria-current="active ? 'true' : undefined">
        <div class="company-labels">
            <div class="company-info">
                <AppImage v-if="provider.logo" :class="{ 'logo-border': provider.logoBorder }"
                    :src="provider.logo" :alt="`Logo van ${provider.name}`" />
                <div v-else class="company-logo" aria-hidden="true"
                    :style="{ backgroundColor: provider.logoBackground, color: provider.logoForeground }">
                    {{ provider.initials }}
                </div>
                <div class="company-description">
                    <h3>{{ provider.name }}</h3>
                    <p>{{ provider.category }}</p>
                    <div v-if="provider.features?.length" class="features">
                        <div v-for="feature in provider.features" :key="feature.icon">
                            <Icon :name="feature.icon" class="icon" />
                            <p>{{ feature.label }}</p>
                        </div>
                    </div>
                </div>
                <div v-if="provider.badge" class="rating">
                    <p class="badge">{{ provider.badge }}</p>
                </div>
                <div v-else-if="provider.rating != null" class="rating">
                    <Icon name="tabler:star-filled" class="icon" />
                    <p>{{ formatRating(provider.rating) }}</p>
                </div>
            </div>
            <div v-if="provider.service || provider.distanceKm != null" class="label-container">
                <div v-if="provider.service" class="service">
                    <Icon :name="provider.service.icon" class="icon" aria-hidden="true" />
                    <p>{{ provider.service.label }}</p>
                </div>
                <div v-if="provider.distanceKm != null" class="distance">
                    <Icon name="tabler:map-pin-filled" class="icon" />
                    <p>{{ formatDistance(provider.distanceKm) }}</p>
                </div>
            </div>
        </div>
        <Icon name="tabler:chevron-right" class="chevron" />
    </NuxtLink>
</template>

<script setup>
import { formatDistance, formatRating } from '~/utils/provider-display.js'

defineProps({
    provider: { type: Object, required: true },
    active: Boolean,
})
</script>

<style scoped>
.company-card .icon {
    height: 1rem;
    width: 1rem;
}

.company-card {
    background: var(--neutral-100);
    display: grid;
    grid-template-columns: 1fr max-content;
    align-items: center;
    padding: .875rem;
    border-radius: 1.25rem;
}

.company-card[aria-current="true"] {
    outline: 2px solid var(--blue);
    outline-offset: -2px;
}

.company-card .chevron {
    height: 1.25rem;
    width: 1.25rem;
    color: var(--neutral-900);
}

.company-labels {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

.label-container {
    display: flex;
    gap: .5rem;
}

.label-container>div {
    display: flex;
    align-items: center;
    gap: .25rem;
    padding: .25rem .5rem;
    border-radius: 5px;
}

.label-container>div p {
    color: var(--neutral-900);
    line-height: 1em;
}

.service {
    background: #dbe4ff;
}

.distance {
    background: #fffed0;
}

:is(.service, .distance) .icon {
    color: var(--neutral-900);
}

.company-info {
    position: relative;
    display: flex;
    gap: .5rem;
    width: 100%;
}

.company-info img {
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 1rem;
    object-fit: cover;
}

.company-info .company-logo {
    display: grid;
    flex: 0 0 3.5rem;
    place-items: center;
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 1rem;
    font-weight: 700;
}

.rating {
    position: absolute;
    top: 0;
    right: 0;
    display: flex;
    align-items: center;
    gap: .25rem;
    color: var(--neutral-900);
}

.rating .icon {
    height: .75rem;
    width: .75rem;
}

.rating p {
    color: var(--neutral-900);
    line-height: 1em;
}

.rating .badge {
    padding: .2rem .4rem;
    border-radius: .25rem;
    border: 1px solid var(--neutral-400);
    background: var(--neutral-200);
    font-size: var(--small-text);
}

.company-description h3 {
    padding-right: 2.5rem;
}

.company-description {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

.features {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem 1rem;
}

/* Keep the price and duration on one row in the narrow map preview. */
@media (max-width: 360px) {
    .features {
        column-gap: .5rem;
    }
}

.features>div {
    display: flex;
    gap: .25rem;
    align-items: center;
    color: var(--neutral-900);
}

.features>div p {
    color: var(--neutral-900);
    line-height: 1em;
}
</style>

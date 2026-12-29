<template>
    <main>
        <div v-if="provider.type !== 'app'" class="banner">
            <AppImage :src="provider.banner ?? defaultBanner" alt="" />
        </div>

        <section class="company-title" :class="{ 'app-title': provider.type === 'app' }">
            <template v-if="provider.type === 'app'">
                <AppImage v-if="provider.logo" class="app-logo" :class="{ 'logo-border': provider.logoBorder }"
                    :src="provider.logo" alt="" />
                <span v-else class="app-logo" aria-hidden="true"
                    :style="{ backgroundColor: provider.logoBackground, color: provider.logoForeground }">
                    {{ provider.initials }}
                </span>
            </template>
            <div>
                <h2>{{ provider.name }}</h2>
                <span v-if="provider.type === 'app'" class="app-badge">APP</span>
                <button class="favorite white-card shadow" :class="{ 'favorite-pop': animateFavorite }" type="button"
                    aria-label="Favoriet" :aria-pressed="isFavorite" @click="toggleFavorite">
                    <Icon name="tabler:heart" class="icon" aria-hidden="true" />
                </button>
            </div>
            <div v-if="provider.type === 'app' || provider.rating != null || provider.distanceKm != null">
                <p v-if="provider.type === 'app'">{{ provider.category }}</p>
                <div v-if="provider.rating != null" class="rating">
                    <Icon name="tabler:star-filled" class="icon" />
                    <p>{{ formatRating(provider.rating) }} <span v-if="provider.ratingCount != null">({{ formatRatingCount(provider.ratingCount) }})</span></p>
                </div>
                <p v-if="provider.distanceKm != null">{{ formatDistance(provider.distanceKm) }}</p>
            </div>
        </section>

        <ProviderActions v-if="actions.length" :provider-name="provider.name" :actions="actions" />

        <section class="company-match">
            <h3>Waarom kiezen voor {{ provider.shortName ?? provider.name }}?</h3>
            <ul class="white-card shadow">
                <li v-for="reason in reasons" :key="reason">{{ reason }}</li>
            </ul>
        </section>

        <span class="hr"></span>

        <section class="company-info">
            <h3>Praktische info</h3>
            <p>{{ provider.description }}</p>
            <slot name="extra-info" />
            <ul>
                <li v-for="info in practicalInfo" :key="info.label">
                    <span class="info-icon"><Icon :name="info.icon" class="icon" aria-hidden="true" /></span>
                    <p>{{ info.label }}</p>
                    <p>{{ info.value }}</p>
                </li>
            </ul>
        </section>

        <template v-if="provider.mapCoordinates">
            <span class="hr"></span>
            <section class="location">
                <h3>Locatie</h3>
                <MapCanvas :key="provider.id" class="location-map white-card shadow" labels="streets"
                    :label="`Locatie van ${provider.name}, ${provider.address}`" :marker="provider.mapCoordinates"
                    :options="{ center: provider.mapCoordinates, zoom: 15.25 }" />
            </section>
        </template>

        <template v-if="reviewsTo">
            <span class="hr"></span>

            <section class="reviews">
                <h3>Reviews</h3>
                <NuxtLink :to="reviewsTo" class="white-card">
                    <p>{{ formatRating(provider.rating) }}</p>
                    <div>
                        <ul aria-hidden="true">
                            <li v-for="star in 5" :key="star">
                                <Icon :name="starIcon(provider.rating, star)" class="icon" />
                            </li>
                        </ul>
                        <p>{{ formatRatingCount(provider.ratingCount) }} ratings • {{ provider.reviewCount }} reviews</p>
                    </div>
                    <Icon name="tabler:chevron-right" class="icon" />
                </NuxtLink>
            </section>
        </template>

        <span class="hr"></span>

        <button class="btn btn-secondary" type="button" @click="$emit('show-options')">
            Bekijk andere opties
        </button>
    </main>
</template>

<script setup>
import { defaultBanner, formatDistance, formatRating, formatRatingCount, starIcon } from '~/utils/provider-display.js'

const props = defineProps({
    provider: { type: Object, required: true },
    isFavorite: Boolean,
    actions: { type: Array, default: () => [] },
    reasons: { type: Array, required: true },
    practicalInfo: { type: Array, required: true },
    reviewsTo: [Object, String],
})

const emit = defineEmits(['toggle-favorite', 'show-options'])
const animateFavorite = ref(false)

function toggleFavorite() {
    animateFavorite.value = !props.isFavorite
    emit('toggle-favorite')
}
</script>

<style scoped>
main {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1.5rem;
    padding-top: 1.5rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* BANNER                                              */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .banner {
    height: 10rem;
    background: var(--neutral-300);
    width: calc(100% + (var(--inline-padding) * 2));
    margin-left: calc(var(--inline-padding) * -1);
}

main .banner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.hr {
    display: block;
    height: 1px;
    width: 100%;
    background-color: var(--neutral-400);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* COMPANY TITLE                                       */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .company-title {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    margin-top: -.5rem;
}

main .company-title>div {
    display: flex;
    align-items: center;
    gap: .5rem;
}

main .company-title>div h2 {
    font-family: cal-sans, sans-serif;
    font-size: var(--large-text);
    font-weight: 700;
    color: var(--neutral-900);
}

.favorite {
    position: relative;
    flex-shrink: 0;
    height: 2rem;
    width: 2rem;
    background: var(--neutral-100);
    border-radius: 50%;
    display: grid;
    place-items: center;
}

.favorite .icon {
    width: 1.25rem;
    height: 1.25rem;
}

main .company-title h2 {
    margin-right: auto;
}

main .company-title.app-title {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: .25rem .75rem;
    margin-top: 0;
}

.app-logo {
    grid-row: span 2;
    display: grid;
    place-items: center;
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 1rem;
    font-family: cal-sans-ui, sans-serif;
    font-weight: 600;
}

main .app-title h2 {
    margin-right: 0;
}

.app-badge {
    margin-right: auto;
    padding: .2rem .4rem;
    border-radius: .25rem;
    background: var(--neutral-300);
    font-size: var(--small-text);
    font-family: cal-sans-ui, sans-serif;
    font-weight: 400;
    border: 1px solid var(--neutral-400);
}

.favorite[aria-pressed="true"] {
    color: var(--blue);
}

.favorite[aria-pressed="true"] :deep(path) {
    fill: currentColor;
    stroke: none;
}

.favorite[aria-pressed="true"] .icon {
    scale: 1.1;
}

@media (prefers-reduced-motion: no-preference) {
    .favorite-pop .icon {
        animation: heart-pop 380ms ease-out;
    }

    .favorite-pop::after {
        content: "";
        position: absolute;
        width: .2rem;
        height: .2rem;
        border-radius: 50%;
        box-shadow: 0 -1rem, .875rem -.5rem, .875rem .5rem,
            0 1rem, -.875rem .5rem, -.875rem -.5rem;
        pointer-events: none;
        animation: heart-burst 420ms ease-out forwards;
    }
}

@keyframes heart-pop {
    0% { transform: scale(.75); }
    40% { transform: scale(1.3) rotate(-8deg); }
    70% { transform: scale(.95) rotate(3deg); }
    100% { transform: none; }
}

@keyframes heart-burst {
    0% { transform: scale(.55); opacity: 0; }
    35% { opacity: 1; }
    100% { transform: scale(1.35) rotate(15deg); opacity: 0; }
}

main .company-title>div .rating {
    display: flex;
    align-items: center;
    gap: .25rem;
    color: var(--neutral-900);
}

main .company-title>div .rating p {
    font-family: cal-sans-ui, sans-serif;
    font-weight: 500;
    color: var(--neutral-900);
    line-height: 1em;
}

main .company-title>div .rating p span {
    color: var(--neutral-600);
    margin-left: .25rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* MATCH                                               */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .company-match {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .company-match h3 {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
}

main .company-match ul {
    display: flex;
    flex-direction: column;
    gap: .75rem;
    padding: .875rem;
    border-radius: 1.25rem;
    background: var(--neutral-100);
}

main .company-match ul li {
    position: relative;
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--p-size);
    font-weight: 400;
    color: var(--neutral-600);
    padding-left: 1.5rem;
    line-height: 1.4em;
}

main .company-match ul li::before {
    content: '';
    position: absolute;
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background-color: var(--neutral-200);
    background-image: url('/images/checkmark.svg');
    background-repeat: no-repeat;
    background-position: center;
    background-size: 50%;
    left: 0;
    top: 50%;
    translate: 0 -50%;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* INFO                                                */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .company-info,
main .location {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .company-info h3,
main .location h3 {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
}

.location-map {
    height: 11rem;
    border-radius: 1.25rem;
}

main .company-info > p {
    line-height: 1.4em;
    margin-bottom: .5rem;
}

main .company-info ul {
    display: grid;
    grid-template-columns: max-content max-content minmax(0, 1fr);
    column-gap: .6rem;
    row-gap: .5rem;
}

main .company-info ul li {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    align-items: center;
}

main .company-info li p {
    color: var(--neutral-900);
    overflow-wrap: anywhere;
}

.info-icon {
    display: grid;
    place-items: center;
    padding: .15rem .5rem;
    color: var(--neutral-900);
    background: var(--neutral-300);
    border: 1px solid var(--neutral-400);
    border-radius: 5px;
}

.info-icon .icon {
    width: 1.2rem;
    height: 1.2rem;
    color: var(--neutral-900);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* REVIEWS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .reviews {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .reviews h3 {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
}

main .reviews a {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: .875rem;
    border-radius: 1.25rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

main .reviews a > p:first-of-type {
    font-family: cal-sans, sans-serif;
    font-size: 1.15rem;
    color: var(--neutral-900);
}

main .reviews a > div {
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

main .reviews a > div ul {
    display: flex;
    gap: .1rem;
}

main .reviews a > .icon {
    margin-left: auto;
    width: 1.25rem;
    height: 1.25rem;
}
</style>

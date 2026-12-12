<template>
    <main>
        <div class="banner">
            <img :src="company.banner ?? defaultBanner" alt="">
        </div>

        <section class="company-title">
            <div>
                <h2>{{ company.name }}</h2>
                <button class="shadow" type="button" aria-label="Favoriet" :aria-pressed="isFavorite"
                    @click="toggleFavorite(company.id)">
                    <Icon :name="isFavorite ? 'tabler:heart-filled' : 'tabler:heart'" class="icon" />
                </button>
            </div>
            <div>
                <div class="rating">
                    <Icon name="tabler:star-filled" class="icon" />
                    <p>{{ formatRating(company.rating) }} <span>({{ formatRatingCount(company.ratingCount) }})</span></p>
                </div>
                <p>{{ formatDistance(company.distanceKm) }}</p>
            </div>
        </section>

        <ul class="actions">
            <li v-for="action in actions" :key="action.id">
                <a v-if="action.href" :href="action.href" class="shadow">
                    <Icon :name="action.icon" class="icon" />
                    {{ action.label }}
                </a>
                <template v-else>
                    <button class="shadow" type="button" :popovertarget="action.id">
                        <Icon :name="action.icon" class="icon" />
                        {{ action.label }}
                    </button>
                    <div :id="action.id" popover>
                        <h3>{{ company.name }}</h3>
                        <p>{{ action.message }}</p>
                    </div>
                </template>
            </li>
        </ul>

        <section class="company-match">
            <h3>Waarom {{ company.shortName ?? company.name }} past</h3>
            <ul class="shadow">
                <li v-if="frequencyLabels[frequency]">Je hebt je {{ product }} {{ frequencyLabels[frequency].toLowerCase() }} nodig.</li>
                <li v-else>De prijsindicatie is {{ formatPrice(company, true).toLowerCase() }}.</li>
                <li>{{ company.benefit }}</li>
                <li>Op {{ formatDistance(company.distanceKm) }} afstand, met een reparatieduur van {{ formatDuration(company) }}.</li>
            </ul>
        </section>

        <span class="hr"></span>

        <section class="company-info">
            <h3>Praktische info</h3>
            <p>{{ company.description }}</p>
            <ul>
                <li v-for="info in getPracticalInfo(company)" :key="info.label">
                    <span class="info-icon"><Icon :name="info.icon" class="icon" aria-hidden="true" /></span>
                    <p>{{ info.label }}</p>
                    <p>{{ info.value }}</p>
                </li>
            </ul>
        </section>

        <span class="hr"></span>

        <section class="reviews">
            <h3>Reviews</h3>
            <NuxtLink :to="{ name: 'repareren-slug-reviews', params: { slug: company.id } }">
                <p>{{ formatRating(company.rating) }}</p>
                <div>
                    <ul aria-hidden="true">
                        <li v-for="star in 5" :key="star">
                            <Icon :name="starIcon(company.rating, star)" class="icon" />
                        </li>
                    </ul>
                    <p>{{ formatRatingCount(company.ratingCount) }} ratings • {{ company.reviewCount }} reviews</p>
                </div>
                <Icon name="tabler:chevron-right" class="icon" />
            </NuxtLink>
        </section>

        <button class="btn btn-secondary" type="button" @click="showOptions">
            Bekijk andere opties
        </button>
    </main>
</template>

<script setup>
import {
    defaultBanner, formatDistance, formatDuration, formatPrice, formatRating, formatRatingCount,
    getPracticalInfo, getRepairCompany, starIcon,
} from '~/data/repair-companies.js'

definePageMeta({
    layout: 'breadcrumbs',
    validate: route => !!getRepairCompany(route.params.slug),
    headerTitle: route => getRepairCompany(route.params.slug)?.name,
    parentPage: 'repareren',
})

const route = useRoute()
const company = computed(() => getRepairCompany(route.params.slug))
const router = useRouter()
const { item, product } = useSelectedItem()
const frequency = useSessionStorage(sessionDataKeys.frequency)
const { favorites, toggleFavorite, recordVisit } = useRepairHistory()
const isFavorite = computed(() => favorites.value.includes(company.value.id))

onMounted(() => recordVisit(company.value.id, item.term, frequency.value))

const actions = computed(() => {
    const { phone, address, openingHours, appointment, bookingUrl, website, routeUrl } = company.value
    return [
        { id: 'call', label: 'Bel', icon: 'tabler:phone', href: phone && `tel:${phone}`,
            message: `Geen telefoonnummer beschikbaar in de demo. Open op ${openingHours}.` },
        { id: 'directions', label: 'Route', icon: 'tabler:map-pin', href: routeUrl,
            message: `Voorbeeldadres — ${address}` },
        { id: 'booking', label: 'Afspraak', icon: 'tabler:calendar', href: bookingUrl,
            message: `Op afspraak · ${appointment}. Online reserveren is niet beschikbaar in de demo.` },
        { id: 'website', label: 'Website', icon: 'tabler:external-link', href: website,
            message: 'Voor dit voorbeeldbedrijf is geen website beschikbaar.' },
    ]
})

function showOptions() {
    if (router.options.history.state.back === '/repareren') return router.back()
    return navigateTo('/repareren')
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

main .company-title>div button {
    flex-shrink: 0;
    height: 1.5rem;
    width: 1.5rem;
    background: var(--neutral-100);
    border-radius: 50%;
    display: grid;
    place-items: center;
}

main .company-title h2 {
    margin-right: auto;
}

button[aria-pressed="true"] {
    color: var(--blue);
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
/* ACTIONS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .actions {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: .33rem;
}

main .actions li :is(a, button) {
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

main .actions li :is(a, button) .icon {
    width: 1.25rem;
    height: 1.25rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* ACTIONS                                             */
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

main .company-info {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .company-info h3 {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
}

main .company-info p {
    line-height: 1.4em;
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
    width: 2.5rem;
    height: 1.35rem;
    color: var(--neutral-900);
    background: var(--neutral-300);
    border: 1px solid var(--neutral-400);
    border-radius: 5px;
}

.info-icon .icon {
    width: .9rem;
    height: .9rem;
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

main .btn {
    margin-top: -.5rem;
}

</style>

<template>
    <main data-ticket-page>
        <RepairMap class="map-container" :companies="repairs" @select="isOptionsExpanded = false" />

        <section id="repair-options" class="options" :class="{ 'options--collapsed': !isOptionsExpanded }">
            <header>
                <button class="options-toggle" :class="{ 'options-toggle--collapsed': !isOptionsExpanded }"
                    type="button"
                    :aria-label="isOptionsExpanded ? 'Verklein reparatie opties' : 'Vergroot reparatie opties'"
                    :aria-expanded="isOptionsExpanded" aria-controls="repair-company-list"
                    @pointerdown="onHandlePointerDown" @pointerup="onHandlePointerUp"
                    @pointercancel="onHandlePointerCancel" @click="onHandleClick">
                    <Icon name="tabler:chevron-compact-down" class="icon" aria-hidden="true" />
                </button>
                <div class="options-heading">
                    <h2>Reparatie opties</h2>
                    <button type="button" class="filter-toggle" popovertarget="repair-filters"
                        aria-controls="repair-filters" aria-label="Filters openen">
                        <Icon name="tabler:adjustments-horizontal" class="icon" aria-hidden="true" />
                    </button>
                </div>

                <fieldset id="repair-filters" class="filters" popover="auto">
                    <legend class="visually-hidden">Filter opties</legend>

                    <fieldset v-for="f in filterConfig" :key="f.id" class="filter-group">
                        <legend>
                            <Icon :name="f.icon" class="icon" aria-hidden="true" />
                            <span>{{ f.label }}</span>
                        </legend>
                        <label class="filter-option">
                            <input v-model="filters[f.id]" class="visually-hidden" type="radio" :name="f.id"
                                :value="null">
                            <span>Alles</span>
                        </label>
                        <label v-for="o in f.options" :key="o.value" class="filter-option">
                            <input v-model="filters[f.id]" class="visually-hidden" type="radio" :name="f.id"
                                :value="o.value">
                            <span>{{ o.label }}</span>
                        </label>
                    </fieldset>
                </fieldset>
            </header>

            <ul id="repair-company-list">
                <li v-for="company in filteredRepairs" :key="company.id">
                    <NuxtLink class="company-card shadow" :to="`/repareren/${company.id}`"
                        @click.capture="prepareDetailTransition">
                        <div class="company-labels">
                            <div class="company-info">
                                <img v-if="company.logo" :src="company.logo" :alt="`Logo van ${company.name}`">
                                <div v-else class="company-logo" aria-hidden="true"
                                    :style="{ backgroundColor: company.logoBackground, color: company.logoForeground }">
                                    {{ company.initials }}
                                </div>
                                <div class="company-description">
                                    <h3>{{ company.name }}</h3>
                                    <p>{{ company.category }}</p>
                                    <div class="repair-info">
                                        <div class="price">
                                            <Icon name="tabler:coin-euro" class="icon" />
                                            <p>{{ company.priceLabel }}</p>
                                        </div>
                                        <div class="delivery">
                                            <Icon name="tabler:calendar" class="icon" />
                                            <p>{{ company.deliveryLabel }}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="rating">
                                    <Icon name="tabler:star-filled" class="icon" />
                                    <p>{{ company.rating }}</p>
                                </div>
                            </div>
                            <div class="label-container">
                                <div v-if="company.service" class="service">
                                    <Icon :name="company.service.icon" class="icon" aria-hidden="true" />
                                    <p>{{ company.service.label }}</p>
                                </div>
                                <div class="distance">
                                    <Icon name="tabler:map-pin-filled" class="icon" />
                                    <p>{{ formatDistance(company.distanceKm) }}</p>
                                </div>
                            </div>
                        </div>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
            </ul>
        </section>
    </main>
</template>

<script setup>
import { repairCompanies } from '~/data/repair-companies.js'

definePageMeta({
    layout: 'breadcrumbs',
    selectedItemTicket: 'details',
    pageTransition: {
        mode: 'default',
    },
})

const filters = reactive({ afstand: null, prijs: null, snelheid: null })
const repairs = ref(repairCompanies)
const isOptionsExpanded = ref(true)
let handlePointerStart = null
let ignoreNextPointerClick = false

function toggleOptions() {
    isOptionsExpanded.value = !isOptionsExpanded.value
}

function prepareDetailTransition(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return

    event.currentTarget.closest('.app-shell')?.classList.add('page-slide-forward')
}

function onHandlePointerDown(event) {
    handlePointerStart = { x: event.clientX, y: event.clientY }
    ignoreNextPointerClick = false
    event.currentTarget.setPointerCapture(event.pointerId)
}

function onHandlePointerUp(event) {
    if (!handlePointerStart) return

    const deltaX = event.clientX - handlePointerStart.x
    const deltaY = event.clientY - handlePointerStart.y
    handlePointerStart = null

    if (Math.abs(deltaY) >= 30 || Math.abs(deltaX) >= 30) {
        ignoreNextPointerClick = true
    }

    if (deltaY >= 30 && isOptionsExpanded.value) {
        isOptionsExpanded.value = false
    } else if (deltaY <= -30 && !isOptionsExpanded.value) {
        isOptionsExpanded.value = true
    }
}

function onHandlePointerCancel() {
    handlePointerStart = null
}

function onHandleClick(event) {
    if (ignoreNextPointerClick && event.detail > 0) {
        ignoreNextPointerClick = false
        return
    }

    toggleOptions()
}

const filterConfig = [
    {
        id: 'afstand',
        label: 'Afstand',
        icon: 'tabler:map-pin',
        options: [
            { value: '2', label: 'Binnen 2 km' },
            { value: '5', label: 'Binnen 5 km' },
            { value: '10', label: 'Binnen 10 km' },
        ],
    },
    {
        id: 'prijs',
        label: 'Prijs',
        icon: 'tabler:coin-euro',
        options: [
            { value: '25', label: 'Tot € 25' },
            { value: '50', label: 'Tot € 50' },
            { value: '100', label: 'Tot € 100' },
        ],
    },
    {
        id: 'snelheid',
        label: 'Snelheid',
        icon: 'tabler:bolt',
        options: [
            { value: '2', label: 'Binnen 2 dagen' },
            { value: '5', label: 'Binnen 5 dagen' },
        ],
    },
]

// Een filter zonder waarde staat uit.
const filteredRepairs = computed(() =>
    repairs.value.filter(company =>
        (!filters.afstand || company.distanceKm <= +filters.afstand) &&
        (!filters.prijs || company.priceFrom <= +filters.prijs) &&
        (!filters.snelheid || company.daysMin <= +filters.snelheid)
    )
)

const formatDistance = distanceKm =>
    `${new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 }).format(distanceKm)} km`
</script>

<style scoped>
main {
    position: relative;
    display: grid;
    flex: 1;
    min-height: 0;
    grid-template-rows: minmax(0, 3fr) minmax(0, 5fr);
    padding-bottom: 0;
    margin-top: -5rem;
    transition: grid-template-rows 250ms ease;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* OPTIONS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .options {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    height: calc(100% + var(--block-padding));
    background-color: var(--neutral-200);
    border-radius: 2rem 2rem 0 0;
    box-shadow: 0 -5px 20px rgba(0, 0, 0, .15);
    width: calc(100% + (var(--inline-padding) * 2));
    padding-inline: var(--inline-padding);
    margin-left: calc(var(--inline-padding) * -1);
    overflow: hidden;
    min-height: 0;
}

main:has(.options--collapsed) {
    grid-template-rows: minmax(0, 10fr) minmax(0, 2fr);
}

main .options header {
    position: sticky;
    top: 0;
    z-index: 1;
    left: 0;
    margin-left: calc(var(--inline-padding) * -1);
    width: calc(100% + (var(--inline-padding) * 2));
    padding-top: var(--block-padding);
    padding-inline: var(--inline-padding);
    background: var(--neutral-200);
}

main .options header .options-heading {
    display: flex;
    align-items: center;
}

main .options header .filter-toggle {
    anchor-name: --repair-filter-toggle;
    position: relative;
    display: grid;
    place-items: center;
    margin-left: auto;
    color: var(--neutral-900);
    isolation: isolate;
    z-index: 1;
}

main .options header:has(.filters:popover-open) .filter-toggle {
    color: var(--blue);
}

main .options header:has(.filters:popover-open) .filter-toggle .icon :deep(path) {
    stroke: var(--blue);
}

main .options header .filter-toggle .icon {
    width: 1.25rem;
    height: 1.25rem;
}

main .options header::after {
    content: '';
    position: absolute;
    bottom: -1rem;
    left: 0;
    width: 100%;
    height: 2rem;
    background: linear-gradient(var(--neutral-200), transparent);
    translate: 0 100%;
    pointer-events: none;
}

main .options header .options-toggle {
    position: absolute;
    top: .5rem;
    left: 50%;
    display: grid;
    place-items: center;
    width: 2rem;
    height: 1.5rem;
    transform: translateX(-50%);
    color: var(--neutral-700);
    cursor: grab;
    touch-action: none;
    transition: transform .2s ease;
    user-select: none;
}

main .options header .options-toggle .icon {
    width: 3rem;
    height: auto;
    color: var(--neutral-400);
}

main .options header .options-toggle .icon :deep(path) {
    stroke-width: 2.75px;
}

main .options header .options-toggle--collapsed {
    transform: translateX(-50%) rotate(180deg);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* FILTERS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .options .filters {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    width: min(24rem, calc(100vw - 2 * var(--inline-padding)));
    max-height: min(65dvh, 32rem);
    overflow-y: auto;
}

main .options .filters:popover-open {
    display: flex;
}

main .options .filters[popover] {
    position-anchor: --repair-filter-toggle;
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
    main .options .filters[popover] {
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

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* CARDS                                               */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .options ul {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: .5rem;
    min-height: 0;
    overflow-y: auto;
    padding-bottom: 2rem;
}

main .options ul li .company-card .icon {
    height: 1rem;
    width: 1rem;
}

main .options ul li .company-card {
    background: var(--neutral-100);
    display: grid;
    grid-template-columns: 1fr max-content;
    align-items: center;
    padding: .875rem;
    border-radius: 1.25rem;
}

main .options ul li .company-card .chevron {
    height: 1.25rem;
    width: 1.25rem;
    color: var(--neutral-900)
}

main .options ul li .company-card .company-labels {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .options ul li .company-card .company-labels .label-container {
    display: flex;
    gap: .5rem;
}

main .options ul li .company-card .company-labels .label-container>div {
    display: flex;
    align-items: center;
    gap: .25rem;
    padding: .25rem .5rem;
    border-radius: 5px;
}

main .options ul li .company-card .company-labels .label-container>div p {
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

main .options ul li .company-card .company-labels .company-info {
    position: relative;
    display: flex;
    gap: .5rem;
    width: 100%;
}

main .options ul li .company-card .company-labels .company-info img {
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 1rem;
    object-fit: cover;
}

main .options ul li .company-card .company-labels .company-info .company-logo {
    display: grid;
    flex: 0 0 3.5rem;
    place-items: center;
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 1rem;
    font-weight: 700;
}

main .options ul li .company-card .company-labels .company-info .rating {
    position: absolute;
    top: 0;
    right: 0;
    display: flex;
    align-items: center;
    gap: .25rem;
    color: var(--neutral-900);
}

main .options ul li .company-card .company-labels .company-info .rating .icon {
    height: .75rem;
    width: .75rem;
}

main .options ul li .company-card .company-labels .company-info .rating p {
    color: var(--neutral-900);
    line-height: 1em;
}

main .options ul li .company-card .company-labels .company-info .company-description {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main .options ul li .company-card .company-labels .company-info .company-description .repair-info {
    display: flex;
    gap: 1rem;
}

main .options ul li .company-card .company-labels .company-info .company-description .repair-info>div {
    display: flex;
    gap: .25rem;
    align-items: center;
    color: var(--neutral-900);
}

main .options ul li .company-card .company-labels .company-info .company-description .repair-info>div p {
    color: var(--neutral-900);
    line-height: 1em;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* MAP                                                 */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .map-container {
    position: relative;
    width: calc(100% + (var(--inline-padding) * 2));
    height: calc(100% + 2rem);
    margin-left: calc(var(--inline-padding) * -1);
}

main .map-container::after {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    z-index: 1;
    height: 4rem;
    background: linear-gradient(var(--neutral-200), transparent);
    /* pointer-events: none; */
}
</style>

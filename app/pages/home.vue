<template>
    <main class="home" :class="{ searching, classic, compact: emptyDemo || !classic }">
        <NuxtLink v-if="!searching" to="/profiel" class="profile-link white-card shadow" aria-label="Profiel">
            <Icon name="tabler:user" aria-hidden="true" />
        </NuxtLink>

        <HomePrompts v-if="!classic" v-show="!searching" :selected="situation" @search="openSearch" />

        <section class="hero" :class="{ 'visually-hidden': !classic && !searching }">
            <template v-if="classic">
                <AppImage src="/images/blue-noise.webp" alt="" class="banner-bg" />
                <AppImage src="/images/floating-items-fs.webp" alt="" class="floating-items" />
                <span class="gradient"></span>
            </template>
            <div class="island">
                <h1 v-if="classic">
                    <svg viewBox="0 0 240 44" role="presentation">
                        <defs>
                            <path :id="titleArcId" d="M0 41 Q120 20 240 41" />
                        </defs>
                        <text fill="currentColor" font-size="38" text-anchor="middle">
                            <textPath :href="`#${titleArcId}`" startOffset="50%">Fix or Switch</textPath>
                        </text>
                    </svg>
                </h1>
                <p v-if="classic">Wat wil je fixen of switchen?</p>
                <label for="item" class="visually-hidden">Zoek een product</label>
                <search class="item-search">
                    <div class="field white-card shadow">
                        <Icon name="tabler:search" class="icon search-icon" />
                        <input id="item" ref="searchInput" v-model="query" type="search"
                            :placeholder="searching ? 'Zoek een product' : 'Start een nieuwe sessie'"
                            :readonly="!searching" :tabindex="searching ? 0 : -1" :aria-hidden="!searching"
                            @focus="setSearching(true)" />
                        <button v-if="classic && !searching" type="button" class="field-trigger"
                            aria-label="Start een nieuwe sessie" @pointerdown="onSearchTriggerPointerDown"
                            @pointermove="onSearchTriggerPointerMove" @pointerup="onSearchTriggerPointerUp"
                            @pointercancel="onSearchTriggerPointerCancel" @click="onSearchTriggerClick"></button>
                        <Icon v-if="!searching" name="tabler:chevron-right" class="icon chevron-right-icon" />
                    </div>
                    <button v-if="searching" type="button" @click="setSearching(false)">Annuleer</button>
                </search>
            </div>
        </section>

        <SearchResults v-if="searching" :query="query" :history="emptyDemo ? [] : history"
            @category-toggle="searchInput.blur()" @open="(event, item) => startSession(event, item, null, situation)" />

        <section class="sessions">
            <HistoryHeading title="Vorige sessies" :to="demoTabPath(route, '/sessies')" link-label="Alle sessies" />
            <SessionSkeleton v-if="emptyDemo" />
            <SessionList v-else :sessions="sessions.slice(0, 2)" :favorites="favorites" :show-date="!classic"
                @open="startSession" />
        </section>

        <section class="inzichten white-card shadow">
            <h2>Jouw vooruitgang</h2>
            <p v-if="emptyDemo || (!classic && !choices.length)">Hier zie je straks wat je met je spullen hebt gedaan.</p>
            <p v-else-if="choices.length">Je hebt {{ choices.length === 1 ? '1 keuze' : choices.length + ' keuzes' }} vastgelegd.</p>
            <p v-else>Goed bezig! Je geeft spullen langer de kans.</p>
            <ul>
                <li v-for="stat in progress" :key="stat.label" class="shadow">
                    <div>
                        <p>{{ stat.count }} <span v-if="!classic || emptyDemo" class="unit">{{ stat.count === 1 ? 'Item' : 'Items' }}</span></p>
                        <Icon :name="stat.icon" class="icon" aria-hidden="true" />
                    </div>
                    <p>{{ stat.label }}</p>
                </li>
            </ul>
        </section>

        <section v-if="!classic" class="inzichten white-card shadow">
            <h2>Geschatte impact</h2>
            <p v-if="!summary.entries.length">Leg je eerste keuze vast om te zien wat je bespaart.</p>
            <ul class="highlights">
                <li v-for="stat in highlights" :key="stat.icon" class="shadow">
                    <div>
                        <p v-if="stat.value">
                            <span v-for="(part, index) in stat.value.split(/(\d[\d.,]*)/)" :key="index"
                                :class="{ amount: index === 1 }">{{ part }}</span>
                        </p>
                        <p v-else class="unknown">
                            <span aria-hidden="true">{{ stat.placeholder }}</span>
                            <span class="visually-hidden">Nog geen schatting</span>
                        </p>
                        <Icon :name="stat.icon" class="icon" aria-hidden="true" />
                    </div>
                    <p>{{ stat.label }}</p>
                </li>
            </ul>
            <NuxtLink to="/impact" class="btn btn-primary impact-link">
                <Icon name="fos:impact" aria-hidden="true" />
                Bekijk je impact
            </NuxtLink>
        </section>
    </main>
</template>

<script setup>
import { demoTabPath, isEmptyDemo } from '~/utils/navigation.js'
import { formatCO2, formatEuros, summarizeImpact } from '~/data/impact.js'

const route = useRoute()
const classic = computed(() => route.query.layout === 'classic')
const emptyDemo = computed(() => isEmptyDemo(route))
const titleArcId = useId()
const situation = ref('')
const directSearch = useDirectSearch()
const { searchInput, query, searching, setSearching } = useItemSearch(ref(directSearch.value !== null))

onMounted(() => {
    if (directSearch.value === null) return
    query.value = directSearch.value
    directSearch.value = null
    searchInput.value.focus({ preventScroll: true })
})

let searchTriggerPointer
let searchTriggerTapEligible = false

definePageMeta({
    layout: 'default',
})

const { history, sessions, startSession, favorites } = useProviderHistory()
const { choices } = useImpactChoices()
const summary = computed(() => summarizeImpact(emptyDemo.value ? [] : choices.value))
const counts = computed(() => summary.value.counts)
const highlights = computed(() => {
    const { environment, money } = summary.value
    return [
        {
            label: 'Vermeden uitstoot', icon: 'tabler:leaf', placeholder: '— kg CO₂e',
            value: environment.count ? formatCO2(environment.kg) : null,
        },
        {
            label: money.savedCents < 0 ? 'Meer betaald dan nieuw' : 'Bespaard',
            icon: 'tabler:coin-euro', placeholder: '€ —',
            value: money.count ? formatEuros(Math.abs(money.savedCents)) : null,
        },
    ]
})

const progress = computed(() => !classic.value || emptyDemo.value ? [
    { label: 'Gerepareerd', count: counts.value['laten-repareren'] + counts.value['zelf-repareren'], icon: 'tabler:sparkle-highlight' },
    { label: 'Tweedehands', count: counts.value.tweedehands, icon: 'tabler:bandage' },
    { label: 'Geleend of gehuurd', count: counts.value['lenen-huren'], icon: 'tabler:hand-grab' },
    { label: 'Nieuw gekocht', count: counts.value.nieuw, icon: 'tabler:shopping-bag' },
] : [
    { label: 'Items gezocht', count: history.value.length, icon: 'tabler:search' },
    { label: 'Sessies', count: sessions.value.length, icon: 'tabler:receipt' },
    { label: 'Bedrijven bekeken', count: new Set(sessions.value.map(s => s.key)).size, icon: 'tabler:building-store' },
    { label: 'Favorieten', count: favorites.value.length, icon: 'tabler:heart' },
])

function onSearchTriggerPointerDown(event) {
    searchTriggerTapEligible = false
    searchTriggerPointer = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        startedAt: performance.now(),
        moved: false,
    }
}

function onSearchTriggerPointerMove(event) {
    if (!searchTriggerPointer || searchTriggerPointer.id !== event.pointerId) return

    if (Math.hypot(event.clientX - searchTriggerPointer.x, event.clientY - searchTriggerPointer.y) > 8) {
        searchTriggerPointer.moved = true
    }
}

function onSearchTriggerPointerUp(event) {
    if (!searchTriggerPointer || searchTriggerPointer.id !== event.pointerId) return

    const pointer = searchTriggerPointer
    searchTriggerPointer = undefined
    const moved = pointer.moved
        || Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 8
    searchTriggerTapEligible = !moved && performance.now() - pointer.startedAt < 500
}

function onSearchTriggerPointerCancel() {
    searchTriggerPointer = undefined
    searchTriggerTapEligible = false
}

function onSearchTriggerClick(event) {
    if (event.detail !== 0 && !searchTriggerTapEligible) return

    searchTriggerTapEligible = false
    openSearch()
}

function openSearch(selected = '') {
    situation.value = selected
    const input = searchInput.value
    if (!input) return

    input.readOnly = false
    input.tabIndex = 0
    input.removeAttribute('aria-hidden')
    setSearching(true)
    input.focus({ preventScroll: true })
}
</script>

<style scoped>
main {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

main.compact {
    gap: 1.75rem;
}

main:not(.classic, .searching) {
    gap: 1.25rem;
}

/* Keep the input focusable during the tap that starts the transition. */
main .hero.visually-hidden {
    position: absolute;
    height: 1px;
    margin: 0;
}

main > section {
    flex: none;
}

.profile-link {
    align-self: flex-end;
    flex: none;
    display: grid;
    place-items: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    background: var(--neutral-100);
    color: var(--neutral-900);
    font-size: 1.25rem;
}

.classic .profile-link {
    position: absolute;
    top: var(--block-padding);
    right: var(--inline-padding);
    z-index: 1;
}

@media (max-width: 600px) {
    .classic .profile-link {
        top: 1rem;
    }
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* HERO SECTION                                        */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .hero {
    position: relative;
    height: 15rem;
    width: 100%;
    margin-top: 5rem;
}

main .hero img {
    position: absolute;
    top: 0;
    left: 50%;
    height: 100%;
    translate: -50%;
    max-width: 100%;
    object-fit: cover;
}

main .hero img.banner-bg {
    border-radius: 1.5rem 1.5rem 0 0;
}

main .hero img.floating-items {
    top: -2rem;
    max-width: calc(100% + (var(--inline-padding) * 2));
    height: auto;
}

main .hero .gradient {
    position: absolute;
    bottom: 0;
    left: 50%;
    translate: -50%;
    width: calc(100% + (var(--inline-padding) * 2));
    height: 80%;
    background-image: linear-gradient(transparent, var(--neutral-200));
}

main .hero .island {
    position: absolute;
    bottom: 0;
    left: 50%;
    translate: -50%;
    padding: 1.35rem;
    padding-bottom: .5rem;
    background: rgba(244, 237, 221, 0.5);
    border-radius: 1.5rem 1.5rem 0 0;

    display: flex;
    flex-direction: column;
    gap: .25rem;
    align-items: center;
    width: 85%;

    backdrop-filter: blur(5px);
}

main .hero .island::after {
    content: "";
    position: absolute;
    inset: 0;
    border: 1px solid transparent;
    border-bottom: none;
    border-radius: inherit;
    background: linear-gradient(0deg, var(--neutral-200), var(--neutral-100)) border-box;
    mask:
        linear-gradient(#000 0 0) padding-box,
        linear-gradient(#000 0 0) border-box;
    mask-composite: exclude;
    pointer-events: none;
}

main .hero .island > h1 {
    width: min(100%, 15rem);
}

main .hero .island h1 svg {
    display: block;
    width: 100%;
}

main .hero .island > p {
    color: var(--neutral-700);
}

@media (max-width: 360px) {
    main:not(.searching) .hero .island {
        padding-inline: .5rem;
    }
}

main:not(.searching) .hero .island search {
    margin-top: .5rem;
}

/* SEARCH MODE */
main.searching {
    gap: 1.625rem;
    padding-bottom: 0;
}

@media (min-width: 601px) {
    main.searching {
        padding-top: 4rem;
    }
}

main.searching .hero {
    height: auto;
    margin-top: 0;
}

main.searching .hero> :not(.island),
main.searching .hero .island>h1,
main.searching .hero .island>p,
main.searching .sessions,
main.searching .inzichten {
    display: none;
}

main.searching .hero .island {
    position: static;
    translate: none;
    width: 100%;
    padding: 0;
    background: none;
    backdrop-filter: none;
    border-radius: 0;
}

main.searching .hero .island::after {
    display: none;
}

main .hero .island search .field .field-trigger {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    padding: 0;
    border-radius: inherit;
}

main .hero .island search .field .chevron-right-icon {
    margin-left: auto;
    height: 1.25rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* SESSIONS                                            */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .sessions {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* INZICHTEN                                           */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .inzichten {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    padding: 1.5rem;
    border-radius: 1.5rem;
    background: var(--neutral-100);
}

main .inzichten ul {
    margin-top: .5rem;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .5rem;
}

main .inzichten ul li {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: .75rem;
    border-radius: 1rem;
    border: 1px solid var(--neutral-300);
}

main .inzichten ul li p {
    color: var(--neutral-900);
}

main .inzichten ul li div {
    display: flex;
    justify-content: space-between;
}

main .inzichten ul li div .icon {
    flex: none;
    height: 2rem;
    width: 2rem;
    background: var(--icon-background, var(--blue-accent));
    color: var(--icon-color, var(--blue));
    padding: .33rem;
    border-radius: .75rem;
}

main .inzichten ul li div .icon :deep(path) {
    stroke-width: 1.5px;
    stroke: currentColor;
}

main .inzichten ul li div p {
    font-size: 1.5rem;
    font-weight: 400;
}

main.compact .inzichten {
    padding: 1rem 1.25rem;
}

main.compact .inzichten li {
    gap: .75rem;
    padding: .625rem;
}

main.compact .inzichten li > p {
    font-size: var(--h3-size);
}

main.compact .inzichten li div p {
    font-size: 1.125rem;
}

main.compact .inzichten li .unit {
    display: block;
    margin-top: .125rem;
    color: var(--neutral-600);
    font-size: var(--p-size);
}

main .inzichten .highlights {
    --icon-color: var(--green);
    --icon-background: color-mix(in srgb, var(--pastel-green) 38%, var(--neutral-100));
    margin-bottom: .5rem;
}

main .inzichten .highlights li {
    justify-content: space-between;
    background: color-mix(in srgb, var(--pastel-green) 10%, var(--neutral-100));
    border-color: color-mix(in srgb, var(--green) 18%, var(--neutral-100));
}

.highlights li div {
    align-items: center;
    gap: .25rem;
    overflow-wrap: anywhere;
}

main .inzichten .highlights li div p {
    font-size: var(--p-size);
    color: var(--neutral-700);
}

.highlights .amount {
    font-size: 1.125rem;
    color: var(--neutral-900);
}

.impact-link {
    display: flex;
    align-items: center;
    gap: .5rem;
}

.impact-link svg {
    width: 1.125rem;
    height: 1.125rem;
}

</style>

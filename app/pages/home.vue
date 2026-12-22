<template>
    <main class="home" :class="{ searching }">
        <NuxtLink v-if="!searching" to="/profiel" class="profile-link white-card shadow" aria-label="Profiel">
            <img v-if="onboarding.photo" :src="onboarding.photo" alt="">
            <Icon v-else name="tabler:user" aria-hidden="true" />
        </NuxtLink>

        <section class="hero">
            <img src="/images/blue-noise.webp" alt="banner background" class="banner-bg">
            <img src="/images/floating-items-fs.webp" alt="floating-items-fs" class="floating-items">
            <span class="gradient"></span>
            <div class="island">
                <h1>
                    <svg viewBox="0 0 240 44" role="presentation">
                        <defs>
                            <path :id="titleArcId" d="M0 41 Q120 20 240 41" />
                        </defs>
                        <text fill="currentColor" font-size="38" text-anchor="middle">
                            <textPath :href="`#${titleArcId}`" startOffset="50%">Fix or Switch</textPath>
                        </text>
                    </svg>
                </h1>
                <p>Wat wil je fixen of switchen?</p>
                <label for="item" class="visually-hidden">Vul een item in</label>
                <search class="item-search">
                    <div class="field white-card shadow">
                        <Icon name="tabler:search" class="icon search-icon" />
                        <input id="item" ref="searchInput" v-model="query" type="search"
                            :placeholder="searching ? 'Zoek een item' : 'Start een nieuwe sessie'"
                            :readonly="!searching" :tabindex="searching ? 0 : -1" :aria-hidden="!searching"
                            @focus="setSearching(true)" />
                        <button v-if="!searching" type="button" class="field-trigger"
                            aria-label="Start een nieuwe sessie" @pointerdown="onSearchTriggerPointerDown"
                            @pointermove="onSearchTriggerPointerMove" @pointerup="onSearchTriggerPointerUp"
                            @pointercancel="onSearchTriggerPointerCancel" @click="onSearchTriggerClick"></button>
                        <Icon v-if="!searching" name="tabler:chevron-right" class="icon chevron-right-icon" />
                    </div>
                    <button v-if="searching" type="button" @click="setSearching(false)">Annuleer</button>
                </search>
            </div>
        </section>

        <SearchResults v-if="searching" :query="query" :history="history"
            @category-toggle="searchInput.blur()" @open="startSession" />

        <section class="sessions">
            <HistoryHeading title="Vorige sessies" to="/sessies" link-label="Alle sessies" />
            <SessionList :sessions="sessions.slice(0, 2)" :favorites="favorites" @open="startSession" />
        </section>

        <section class="inzichten white-card shadow">
            <h2>Jouw vooruitgang</h2>
            <p>Goed bezig! Je geeft spullen langer de kans.</p>
            <ul>
                <li v-for="stat in progress" :key="stat.label" class="shadow">
                    <div>
                        <p>{{ stat.count }}</p>
                        <Icon :name="stat.icon" class="icon" />
                    </div>
                    <p>{{ stat.label }}</p>
                </li>
            </ul>
        </section>
    </main>
</template>

<script setup>
const titleArcId = useId()
const onboarding = useOnboarding()
const { searchInput, query, searching, setSearching } = useItemSearch()
let searchTriggerPointer
let searchTriggerTapEligible = false

definePageMeta({
    layout: 'default',
})

const { history, sessions, startSession, favorites } = useProviderHistory()
const progress = computed(() => [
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

main > section {
    flex: none;
}

.profile-link {
    position: absolute;
    top: var(--block-padding);
    right: var(--inline-padding);
    z-index: 1;
    display: grid;
    place-items: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    background: var(--neutral-100);
    color: var(--neutral-900);
    font-size: 1.25rem;
}

.profile-link img {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    object-fit: cover;
}

@media (max-width: 600px) {
    .profile-link {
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
    grid-template-columns: 1fr 1fr;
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
    height: 2rem;
    width: 2rem;
    background: var(--blue-accent);
    padding: .33rem;
    border-radius: .75rem;
}

main .inzichten ul li div .icon :deep(path) {
    stroke-width: 1.5px;
    stroke: var(--blue);
}

main .inzichten ul li div p {
    font-size: 1.5rem;
    font-weight: 400;
}


</style>

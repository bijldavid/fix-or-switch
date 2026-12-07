<template>
    <main class="home" :class="{ searching }">

        <section class="hero">
            <img src="/images/blue-noise.png" alt="banner background" class="banner-bg">
            <img src="/images/floating-items-fs.png" alt="floating-items-fs" class="floating-items">
            <span class="gradient"></span>
            <div class="island">
                <h1>Fix or Switch</h1>
                <p>Wat wil je fixen of switchen?</p>
                <label for="item" class="visually-hidden">Vul een item in</label>
                <search>
                    <div class="field shadow">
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
                    <button @click="cancel">Annuleren</button>
                </search>
            </div>
        </section>

        <section v-if="searching && !query.trim()" class="history">
            <h2>Zoek geschiedenis</h2>
            <ul class="shadow">
                <li v-for="item in history" :key="item.id">
                    <NuxtLink :to="`/sessies/${item.id}`">
                        <Icon name="tabler:history" class="icon" />
                        {{ item.term }}
                    </NuxtLink>
                </li>
            </ul>
        </section>

        <section v-else-if="searching" class="history suggestions">
            <h2>Suggesties</h2>
            <ul class="shadow" v-if="suggestions.length">
                <li v-for="item in suggestions" :key="item.term">
                    <NuxtLink to="/situatie">
                        <Icon :name="`tabler:${getIcon(item)}`" class="icon" aria-hidden="true" />
                        {{ item.term }}
                        <Icon name="tabler:chevron-right" class="icon suggestion-chevron" aria-hidden="true" />
                    </NuxtLink>
                </li>
            </ul>
            <p v-else role="status">Geen suggesties. Probeer een andere zoekterm.</p>
        </section>

        <section class="sessies">
            <div>
                <h2>Vorige sessies</h2>
                <a href="#">
                    <p>Alle sessies</p>
                    <Icon name="tabler:chevron-right" class="icon" />
                </a>
            </div>
            <ul>
                <li>
                    <a href="" class="shadow">
                        <Icon name="tabler:chef-hat" class="icon" />
                        <div>
                            <h3>Waterkoker lekt</h3>
                            <p>Reparatie • Toolfix Amsterdam</p>
                        </div>
                        <p class="time-elapsed">2d geleden</p>
                        <Icon name="tabler:chevron-right" class="icon" />
                    </a>
                </li>
                <li>
                    <a href="" class="shadow">
                        <Icon name="tabler:headphones" class="icon" />
                        <div>
                            <h3>Waterkoker lekt</h3>
                            <p>Reparatie • Toolfix Amsterdam</p>
                        </div>
                        <p class="time-elapsed">2d geleden</p>
                        <Icon name="tabler:chevron-right" class="icon" />
                    </a>
                </li>
            </ul>
        </section>

        <section class="inzichten shadow">
            <h2>Jouw vooruitgang</h2>
            <p>Goed bezig! Je geeft spullen langer de kans.</p>
            <ul>
                <li class="shadow">
                    <div>
                        <p>3 <span>items</span></p>
                        <Icon name="tabler:sparkle-highlight" class="icon" />
                    </div>
                    <p>Gerepareerd</p>
                </li>
                 <li class="shadow">
                    <div>
                        <p>3 <span>items</span></p>
                        <Icon name="tabler:bandage" class="icon" />
                    </div>
                    <p>Gerepareerd</p>
                </li>
                  <li class="shadow">
                    <div>
                        <p>3 <span>items</span></p>
                        <Icon name="tabler:hand-grab" class="icon" />
                    </div>
                    <p>Gerepareerd</p>
                </li>
                  <li class="shadow">
                    <div>
                        <p>3 <span>items</span></p>
                        <Icon name="tabler:shopping-bag" class="icon" />
                    </div>
                    <p>Gerepareerd</p>
                </li>
            </ul>
        </section>
    </main>
</template>

<script setup>
import { getIcon, searchItems } from '~/data/search-items.js'

const searching = ref(false)
const searchInput = ref(null)
const query = ref('')
const suggestions = computed(() => searchItems(query.value))
let requestedSearching = false
let searchTriggerPointer
let searchTriggerTapEligible = false

useHead({
    bodyAttrs: {
        class: computed(() => searching.value ? 'is-searching' : undefined),
    },
})

definePageMeta({
    layout: 'default',
})

const route = useRoute()

function cancel() {
    query.value = ''
    setSearching(false)
    searchInput.value.blur()
}

const history = [
    { id: 1, term: 'Waterkoker' },
    { id: 2, term: 'Telefoon' },
    { id: 3, term: 'Oortjes' },
    { id: 4, term: 'Wasmachine' },
]

function resetScroll() {
    window.scrollTo(0, 0)
}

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

function setSearchViewportHeight(active) {
    const rootStyle = document.documentElement.style

    if (!active) {
        rootStyle.removeProperty('--search-viewport-height')
        return
    }

    const height = window.visualViewport?.height ?? window.innerHeight
    rootStyle.setProperty('--search-viewport-height', `${height}px`)
}

function onViewportResize() {
    if (!searching.value) return

    setSearchViewportHeight(true)
}

onMounted(() => {
    window.visualViewport?.addEventListener('resize', onViewportResize)
})

onBeforeUnmount(() => {
    window.visualViewport?.removeEventListener('resize', onViewportResize)
    setSearchViewportHeight(false)
})

function setSearching(next) {
    if (requestedSearching === next) return
    requestedSearching = next

    if (!document.startViewTransition) {
        searching.value = next
        setSearchViewportHeight(next)
        if (next) resetScroll()
        return
    }

    document.startViewTransition(async () => {
        searching.value = next
        await nextTick()
        setSearchViewportHeight(next)
        if (next) resetScroll()
    })
}

</script>

<style scoped>
main {
    flex: 1;
    padding: var(--block-padding) var(--inline-padding);
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

main.searching {
    flex: none;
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

main .hero .island search {
    display: flex;
    align-items: center;
    width: 100%;
    margin-top: .5rem;
}

/* cancel button hidden by default */
main .hero .island search>button {
    display: none;
}

/* SEARCH MODE */
main.searching .hero {
    height: auto;
    margin-top: 0;
}

main.searching .hero> :not(.island),
main.searching .hero .island>h1,
main.searching .hero .island>p,
main.searching .sessies,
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

main.searching .hero .island search {
    margin-top: 0;
    gap: 1rem;
}

main.searching .hero .island search>button {
    display: block;
    font-family: cal-sans-ui, sans-serif;
    font-style: normal;
    font-weight: 400;
    font-size: var(--h3-size);
}

/* the shared element */
main .hero .island search .field {
    view-transition-name: search-field;
}

main .hero .island search .field {
    position: relative;
    display: flex;
    gap: .75rem;
    align-items: center;
    width: 100%;
    padding: .75rem 1.5rem;
    background: var(--neutral-100);
    border-radius: 9999px;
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

main .hero .island search .field svg {
    height: 1rem;
    width: auto;
}

main .hero .island search .field .chevron-right-icon {
    margin-left: auto;
    height: 1.25rem;
}

main .hero .island search .field input {
    position: absolute;
    inset: 0;
    padding-left: 3rem;
    font-family: cal-sans-ui, sans-serif;
    font-style: normal;
    font-weight: 400;
    font-size: var(--h3-size);
    line-height: 1.15em;
    color: var(--neutral-900);
    width: 100%;
}

@supports (-webkit-touch-callout: none) {
    main .hero .island search .field input {
        font-size: 16px;
    }
}

main .hero .island search .field input::placeholder {
    color: var(--neutral-600);
    font-size: var(--h3-size);
}

main .hero .hero-banner {
    height: 5rem;
    width: 100%;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* HISTORY                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .history {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

main .history ul {
    background: var(--neutral-100);
    display: flex;
    flex-direction: column;
    padding-inline: 1rem;
    padding-block: .5rem;
    border-radius: 1.5rem;
}

main .history ul li a {
    display: flex;
    gap: .5rem;
    align-items: center;
    width: 100%;
    padding-block: 1rem;
    font-family: cal-sans-ui, sans-serif;
    font-style: normal;
    font-weight: 300;
    font-size: var(--h3-size);
    color: var(--neutral-600);
}

main .history ul li:not(:last-of-type) {
    border-bottom: 1px solid var(--neutral-300);
}

main .history ul li .icon {
    height: 1rem;
    width: 1rem;
}

main .suggestions ul li a {
    color: var(--neutral-900);
}

main .suggestions ul li .icon {
    height: 1.25rem;
    width: 1.25rem;
}

main .suggestions ul li .suggestion-chevron {
    margin-left: auto;
}

main .suggestions p {
    color: var(--neutral-600);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* SESSIES                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .sessies {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

main .sessies>div {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

main .sessies>div>a {
    display: flex;
    gap: .25rem;
    align-items: center;
}

main .sessies>div>a .icon {
    max-height: 100%;
}

main .sessies ul {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main .sessies ul li a {
    display: flex;
    gap: .5rem;
    align-items: center;
    background: var(--neutral-100);
    padding: .875rem;
    border-radius: 1.25rem;
}

main .sessies ul li a .icon:first-of-type {
    height: 2.5rem;
    width: 2.5rem;
    background: var(--neutral-300);
    padding: .33rem;
    border-radius: .75rem;
}

main .sessies ul li a .icon:first-of-type :deep(path) {
    stroke-width: 1.875px;
    stroke: var(--neutral-700);
}

main .sessies ul li a>div {
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

main .sessies ul li a .time-elapsed {
    font-size: var(--small-text);
    margin-left: auto;
    align-self: flex-start;
}

main .sessies ul li a .icon {
    height: 1.25rem;
    width: 1.25rem;
}

main .sessies ul li a .icon :deep(path) {
    stroke: var(--neutral-900);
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

main .inzichten ul li div p span {
    display: block;
    font-weight: 400;
    font-size: var(--p-size);
    color: var(--neutral-600);
    margin-top: -.35rem;
}
</style>

<style>
::view-transition-group(search-field) {
    animation-duration: 0.25s;
    animation-timing-function: cubic-bezier(0.32, 0.72, 0, 1);
    /* iOS-like ease */
}

::view-transition-group(root) {
    animation-duration: 0.25s;
}

@media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*) {
        animation: none;
    }
}
</style>

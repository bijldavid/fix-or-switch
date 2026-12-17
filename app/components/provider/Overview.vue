<template>
    <main @transitionend.self="onLayoutTransitionEnd">
        <ProviderMap class="map-container" :label="mapLabel" :flow-id="flowId" :visible-providers="visibleProviders"
            @select="selectProvider" @clear="selectedId = null" />

        <section class="options" :class="{
            'options--collapsed': !isOptionsExpanded,
            'options--preview': !isOptionsExpanded && selectedId,
        }">
            <header :class="{ 'is-scrolled': isListScrolled }">
                <button class="options-toggle" :class="{ 'options-toggle--collapsed': !isOptionsExpanded }"
                    type="button"
                    :aria-label="(isOptionsExpanded ? 'Verklein ' : 'Vergroot ') + title.toLowerCase()"
                    :aria-expanded="isOptionsExpanded" :aria-controls="listId"
                    @pointerdown="onHandlePointerDown" @pointerup="onHandlePointerUp"
                    @pointercancel="onHandlePointerCancel" @click="onHandleClick">
                    <Icon name="tabler:chevron-compact-down" class="icon" aria-hidden="true" />
                </button>
                <div class="options-heading">
                    <h2>{{ title }}</h2>
                    <ProviderFilters v-if="filterGroups.length" v-model="filters" :groups="filterGroups" />
                </div>
            </header>

            <ul :id="listId" ref="providerList" :inert="!isOptionsExpanded && !selectedId"
                @scroll.passive="isListScrolled = $event.currentTarget.scrollTop > 0">
                <li v-if="!visibleProviders.length">
                    <p role="status">Geen resultaten. Probeer andere filters.</p>
                </li>
                <li v-for="provider in visibleProviders" :key="provider.id">
                    <ProviderCard :provider="provider" :active="provider.id === selectedId" />
                </li>
            </ul>
        </section>
    </main>
</template>

<script setup>
const props = defineProps({
    flowId: { type: String, required: true },
    title: { type: String, required: true },
    mapLabel: { type: String, required: true },
    providers: { type: Array, required: true },
    filterGroups: { type: Array, default: () => [] },
})

const route = useRoute()
const router = useRouter()
const listId = useId()
const filters = ref({})
const visibleProviders = computed(() => props.providers.filter(provider =>
    props.filterGroups.every(group => {
        const value = filters.value[group.id]
        return value == null || group.matches(provider, value)
    })
))

const isOptionsExpanded = ref(true)
const isListScrolled = ref(false)
const providerList = ref(null)
const selectedId = ref(null)
let handlePointerStart = null
let ignoreNextPointerClick = false

// Start with the map open if the ticket leaves too little room for both panels.
onMounted(() => {
    if (providerList.value.closest('main').clientHeight < 420) isOptionsExpanded.value = false
})

async function selectProvider(id) {
    selectedId.value = id
    isOptionsExpanded.value = false
    // Alternative locations have a popup but no card in this category.
    if (!id) return
    await nextTick()

    // The last card can only scroll into position once the list has shrunk.
    const main = providerList.value?.closest('main')
    if (!main?.getAnimations().some(animation => animation.transitionProperty === 'grid-template-rows')) {
        scrollToSelectedProvider()
    }
}

function onLayoutTransitionEnd(event) {
    if (event.propertyName === 'grid-template-rows' && !isOptionsExpanded.value) scrollToSelectedProvider()
}

function scrollToSelectedProvider() {
    const list = providerList.value
    const card = list?.querySelector('[aria-current="true"]')
    if (!card) return

    const offset = card.getBoundingClientRect().top - list.getBoundingClientRect().top
    list.scrollTo({
        top: list.scrollTop + offset - (list.clientHeight - card.offsetHeight) / 2,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
}

function toggleOptions() {
    isOptionsExpanded.value = !isOptionsExpanded.value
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

watch(visibleProviders, scrollToSelectedProvider, { flush: 'post' })

// Keep a category switch link accurate if the user picks a different pin or resets.
watch(selectedId, id => {
    if (route.query.locatie && route.query.locatie !== id) {
        router.replace({ query: { ...route.query, locatie: id ?? undefined } })
    }
})
</script>

<style scoped>
main {
    --options-heading-height: 1.25rem;
    --options-gap: 1rem;
    /* Leave room for nearby pins, while keeping at least one full result visible. */
    --options-height: clamp(11.5rem, 100% - 16.5rem, 62.5%);
    position: relative;
    display: grid;
    flex: 1;
    min-height: 0;
    /* Animate only the panel height so the map can't grow past its destination. */
    grid-template-rows: minmax(0, 1fr) var(--options-height);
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
    height: calc(100% + var(--block-padding));
    background-color: var(--neutral-200);
    border-radius: 2rem 2rem 0 0;
    box-shadow: 0 -5px 20px rgba(0, 0, 0, .15);
    width: calc(100% + (var(--inline-padding) * 2));
    margin-left: calc(var(--inline-padding) * -1);
    overflow: hidden;
    min-height: 0;
}

main:has(.options--collapsed) {
    --card-peek: 1.75rem;
    --options-height: calc(var(--options-heading-height) + var(--options-gap) + var(--card-peek));
}

main:has(.options--preview) {
    --preview-height: 11rem;
    --preview-inset: .5rem;
    --options-height: max(100% / 6, var(--preview-height) + var(--preview-inset));
}

main .options header {
    position: sticky;
    top: 0;
    z-index: 1;
    left: 0;
    padding-top: var(--block-padding);
    padding-inline: var(--inline-padding);
    background: var(--neutral-200);
}

main .options header .options-heading {
    display: flex;
    align-items: center;
}

main .options header::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2rem;
    background: linear-gradient(var(--neutral-200), transparent);
    translate: 0 100%;
    pointer-events: none;
    opacity: 0;
    transition: opacity 250ms ease;
}

main .options:has(ul:not([inert])) header.is-scrolled::after {
    opacity: 1;
}

main .options--preview header::after {
    height: .5rem;
}

@media (max-height: 620px) {
    main:has(.options--preview) {
        --preview-height: 9.75rem;
    }

    main .options--preview {
        --options-gap: .5rem;
    }

    main .options--preview header {
        display: grid;
        align-items: center;
        height: 2.5rem;
        padding-top: 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    main .options header::after {
        transition: none;
    }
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
/* CARDS                                               */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .options ul {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: .5rem;
    min-height: 0;
    overflow-y: auto;
    /* Keep the space for card outlines and shadows inside the scroll area. */
    padding: var(--options-gap) var(--inline-padding) var(--block-padding);
    scroll-padding-top: var(--options-gap);
}

/* Keep neighboring cards out of the extra space around a collapsed row. */
main .options--collapsed ul {
    gap: 2rem;
}

/* Extend the preview equally above and below the selected card. */
main .options--preview ul {
    margin-top: calc(var(--options-gap) - var(--preview-inset));
    padding-top: var(--preview-inset);
}

/* Show the rounded top of a card even after scrolling through the list. */
main .options ul[inert] {
    padding-bottom: 0;
    scroll-snap-type: y mandatory;
}

main .options ul[inert] li {
    scroll-snap-align: start;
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

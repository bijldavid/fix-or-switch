<template>
    <main>
        <ProviderMap class="map-container" :label="mapLabel" :flow-id="flowId" :visible-providers="visibleProviders"
            @select="selectProvider" @clear="selectedId = null" />

        <section ref="panel" class="options" :class="{
            'options--collapsed': !isOptionsExpanded,
            'options--selected': !!selectedId,
            'options--preview': !isOptionsExpanded && selectedId,
            'options--dragging': dragHeight !== null,
        }" :style="{ height: dragHeight === null ? null : dragHeight + 'px' }"
            @transitionend.self="onLayoutTransitionEnd">
            <header :class="{ 'is-scrolled': isListScrolled }">
                <button class="options-toggle" :class="{ 'options-toggle--collapsed': !isOptionsExpanded }"
                    type="button"
                    :aria-label="(isOptionsExpanded ? 'Verklein ' : 'Vergroot ') + title.toLowerCase()"
                    :aria-expanded="isOptionsExpanded" :aria-controls="listId"
                    @pointerdown="onHandlePointerDown" @pointermove="onHandlePointerMove"
                    @pointerup="onHandlePointerUp" @pointercancel="onHandlePointerCancel"
                    @lostpointercapture="onHandlePointerCancel" @click="onHandleClick">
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
const panel = ref(null)
const providerList = ref(null)
const selectedId = ref(null)
const dragHeight = ref(null)
let gesture = null
let ignoreNextPointerClick = false

// Start with the map open if the ticket leaves too little room for both panels.
onMounted(() => {
    if (providerList.value.closest('main').clientHeight < 420) isOptionsExpanded.value = false
})

function selectProvider(id) {
    selectedId.value = id
    isOptionsExpanded.value = false
    // Alternative locations have a popup but no card in this category.
    if (id) nextTick(scrollIfSettled)
}

// A drag can reach the final height without triggering a CSS transition.
function scrollIfSettled() {
    if (!panel.value?.getAnimations().some(animation => animation.transitionProperty === 'height')) {
        scrollToSelectedProvider()
    }
}

function onLayoutTransitionEnd(event) {
    if (event.propertyName === 'height' && !isOptionsExpanded.value) scrollToSelectedProvider()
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

function onHandlePointerDown(event) {
    if (!event.isPrimary || event.button !== 0 || gesture) return
    // Read the responsive limits once. Moving the handle only writes a height.
    const style = getComputedStyle(panel.value)
    gesture = {
        id: event.pointerId,
        x: event.clientX, y: event.clientY,
        height: panel.value.getBoundingClientRect().height,
        min: parseFloat(style.minHeight),
        max: parseFloat(style.maxHeight),
        lastY: event.clientY, lastTime: event.timeStamp, velocity: 0, dragging: false,
    }
    // Grabbing a moving panel should catch it at its current position.
    dragHeight.value = gesture.height
    ignoreNextPointerClick = false
    event.currentTarget.setPointerCapture(event.pointerId)
}

function onHandlePointerMove(event) {
    if (gesture?.id !== event.pointerId) return
    const distance = gesture.y - event.clientY
    if (!gesture.dragging && Math.abs(distance) < 6) {
        if (Math.abs(event.clientX - gesture.x) >= 6) ignoreNextPointerClick = true
        return
    }

    gesture.dragging = true
    ignoreNextPointerClick = true
    dragHeight.value = Math.max(gesture.min, Math.min(gesture.max, gesture.height + distance))
    const elapsed = event.timeStamp - gesture.lastTime
    if (elapsed > 0) {
        gesture.velocity = (gesture.lastY - event.clientY) / elapsed
        gesture.lastTime = event.timeStamp
        gesture.lastY = event.clientY
    }
}

function onHandlePointerUp(event) {
    if (gesture?.id !== event.pointerId) return
    // Touch events can coalesce the last part of the swipe into pointerup.
    if (gesture.lastY !== event.clientY) onHandlePointerMove(event)
    if (gesture.dragging) {
        // A quick flick follows its direction. A slow drag settles at the nearest stop.
        const flick = Math.abs(event.clientY - gesture.y) >= 24
            && event.timeStamp - gesture.lastTime < 90 && Math.abs(gesture.velocity) > .5
        isOptionsExpanded.value = flick ? gesture.velocity > 0 : dragHeight.value >= (gesture.min + gesture.max) / 2
    }
    onHandlePointerCancel(event)
}

function onHandlePointerCancel(event) {
    if (gesture?.id !== event.pointerId) return
    dragHeight.value = null
    gesture = null
    if (selectedId.value && !isOptionsExpanded.value) nextTick(scrollIfSettled)
}

function onHandleClick(event) {
    if (ignoreNextPointerClick && event.detail > 0) {
        ignoreNextPointerClick = false
        return
    }

    isOptionsExpanded.value = !isOptionsExpanded.value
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
    --collapsed-height: calc(var(--options-heading-height) + var(--options-gap) + 1.75rem);
    --map-overlap: 2rem;
    container-type: size;
    position: relative;
    display: grid;
    flex: 1;
    min-height: 0;
    grid-template-rows: minmax(0, 1fr) auto;
    padding-bottom: 0;
    margin-top: -5rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* OPTIONS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .options {
    /* Same two stops, including the extra space down to the bottom of the screen. */
    --open-height: calc(clamp(11.5rem, 100cqh - 16.5rem, 62.5cqh) + var(--block-padding));
    --closed-height: calc(var(--collapsed-height) + var(--block-padding));
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    height: var(--open-height);
    min-height: var(--closed-height);
    max-height: var(--open-height);
    margin-bottom: calc(-1 * var(--block-padding));
    transition: height 250ms ease, min-height 250ms ease;
    background-color: var(--neutral-200);
    border-radius: 2rem 2rem 0 0;
    box-shadow: 0 -5px 20px rgba(0, 0, 0, .15);
    width: calc(100% + (var(--inline-padding) * 2));
    margin-left: calc(var(--inline-padding) * -1);
    overflow: hidden;
}

main .options--collapsed {
    height: var(--closed-height);
}

main .options--selected {
    --preview-height: 11rem;
    --preview-inset: .5rem;
    --closed-height: calc(max(100cqh / 6, var(--preview-height) + var(--preview-inset)) + var(--block-padding));
}

main .options--dragging {
    transition: none;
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
    main .options--selected {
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
    width: 3rem;
    height: 1.5rem;
    transform: translateX(-50%);
    color: var(--neutral-700);
    cursor: grab;
    touch-action: none;
    transition: transform .2s ease;
    user-select: none;
}

main .options header .options-toggle::before {
    content: '';
    position: absolute;
    inset: -.5rem -1rem;
}

main .options header .options-toggle:active {
    cursor: grabbing;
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
main .options--preview ul {
    gap: 2rem;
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
    height: calc(100% + var(--map-overlap));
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

<template>
    <MapCanvas class="repair-map" :label="label + ' en locaties uit andere categorieën'"
        :options="mapOptions" @init="initMap" @keydown.esc="dismissPopup">
        <button type="button" class="map-reset white-card shadow" aria-label="Terug naar het kaartoverzicht"
            @click="resetView(350)">
            <Icon name="tabler:current-location" aria-hidden="true" />
        </button>
    </MapCanvas>
</template>

<script setup>
import { getMapLocations } from '~/data/provider-flows.js'
import { revealImage } from '~/utils/reveal-image.js'
import { formatDistance, formatRating } from '~/utils/provider-display.js'
import { navigateTo } from '#app'

const props = defineProps({
    label: { type: String, required: true },
    flowId: { type: String, required: true },
    visibleProviders: { type: Array, required: true },
})
const emit = defineEmits(['select', 'clear'])

const route = useRoute()
const mapOptions = {
    center: [4.895, 52.380],
    zoom: 11.6,
    pitch: 50,
    interactive: true,
    scrollZoom: false,
}
const dots = []
let viewport
let map
let bounds
let pendingSelection
let activeSelection
let optionsPanel
let selectionFrame = null

function animateSelection() {
    const selection = pendingSelection
    if (!selection) return

    // Keep the pan in sync with the panel without skipping ahead on a second tap.
    const resize = optionsPanel.getAnimations().find(animation => animation.transitionProperty === 'height')
    const progress = Math.min((performance.now() - selection.startedAt) / selection.duration, 1)
    const panProgress = 1 - (1 - progress) ** 3
    const easedProgress = Math.min(resize?.effect.getComputedTiming().progress ?? 1, panProgress)

    // On short maps leave room for the ticket and popup above the pin, and the panel below it.
    const height = viewport.clientHeight
    const minY = selection.startY + (160 - selection.startY) * easedProgress
    const offsetY = Math.max(0, Math.min(minY, height - 48) - height / 2)
    map.easeTo({
        center: [
            selection.start.lng + (selection.target.lng - selection.start.lng) * easedProgress,
            selection.start.lat + (selection.target.lat - selection.start.lat) * easedProgress,
        ],
        offset: [0, offsetY],
        duration: 0,
    })

    if (progress === 1 && !resize) {
        activeSelection = selection
        pendingSelection = null
        selectionFrame = null
        selection.popup.addTo(map)
        selection.dot.setAttribute('aria-expanded', 'true')
        if (selection.dot.matches(':focus-visible')) {
            selection.popup.getElement().querySelector('a').focus({ preventScroll: true })
        }
        return
    }

    selectionFrame = requestAnimationFrame(animateSelection)
}

function getPanelTransitionDuration() {
    const duration = getComputedStyle(optionsPanel).transitionDuration.split(',')[0].trim()
    const value = Number.parseFloat(duration)
    return duration.endsWith('ms') ? value : value * 1000
}

function createRating(value) {
    const rating = document.createElement('span')
    rating.className = 'repair-map-popup-rating'
    rating.setAttribute('aria-label', `Beoordeling ${formatRating(value)} van 5`)

    const stars = document.createElement('span')
    stars.className = 'repair-map-popup-stars'
    stars.setAttribute('aria-hidden', 'true')
    for (let index = 0; index < 5; index++) {
        const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        star.setAttribute('viewBox', '0 0 24 24')
        star.setAttribute('focusable', 'false')
        // Tabler star. Only clip the fill, keeping the complete outline visible.
        const outline = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        outline.setAttribute('d', 'm12 17.75l-6.172 3.245l1.179-6.873l-5-4.867l6.9-1l3.086-6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z')
        const fill = outline.cloneNode()
        outline.setAttribute('fill', 'none')
        outline.setAttribute('stroke', 'currentColor')
        outline.setAttribute('stroke-width', '2')
        outline.setAttribute('stroke-linejoin', 'round')
        const fraction = Math.max(0, Math.min(1, value - index))
        fill.style.clipPath = `inset(0 ${100 - fraction * 100}% 0 0)`
        star.append(fill, outline)
        stars.append(star)
    }

    const score = document.createElement('span')
    score.textContent = formatRating(value)

    rating.append(stars, score)
    return rating
}

function createProviderPopupContent({ provider, flow, active, to }) {
    const link = document.createElement('a')
    link.className = 'repair-map-popup white-card shadow'
    link.href = to
    if (active) link.setAttribute('aria-label', `Bekijk ${provider.name}`)
    else link.classList.add('repair-map-popup--alternative')

    if (provider.logo) {
        const logo = document.createElement('img')
        logo.className = 'repair-map-popup-logo app-image'
        if (provider.logoBorder) logo.classList.add('logo-border')
        logo.src = provider.logo
        logo.alt = ''
        revealImage(logo)
        link.append(logo)
    } else {
        const logo = document.createElement('span')
        logo.className = 'repair-map-popup-logo repair-map-popup-initials'
        logo.textContent = provider.initials
        logo.style.backgroundColor = provider.logoBackground
        logo.style.color = provider.logoForeground
        link.append(logo)
    }

    const details = document.createElement('span')
    details.className = 'repair-map-popup-details'

    const name = document.createElement('span')
    name.className = 'repair-map-popup-name'
    name.textContent = provider.name

    const category = document.createElement('span')
    category.className = 'repair-map-popup-category'
    category.textContent = active ? provider.category : [
        provider.address?.split(',')[0] || provider.category,
        provider.distanceKm != null && formatDistance(provider.distanceKm),
    ].filter(Boolean).join(' · ')

    details.append(name, category)
    if (active && provider.rating != null) details.append(createRating(provider.rating))
    link.append(details)

    const arrow = document.createElement('span')
    arrow.className = 'repair-map-popup-arrow'
    if (!active) arrow.textContent = `Ga naar ${flow.title}`
    const arrowImage = document.createElement('img')
    arrowImage.src = '/images/blue-arrow-right.webp'
    arrowImage.alt = ''
    arrowImage.className = 'app-image'
    revealImage(arrowImage)
    arrow.append(arrowImage)
    link.append(arrow)

    link.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return

        event.preventDefault()
        navigateTo(to)
    })

    return link
}

async function closePopup({ popup, dot }) {
    dot.setAttribute('aria-expanded', 'false')
    const element = popup.getElement()
    element.inert = true
    element.classList.add('closing')
    await Promise.allSettled(element.getAnimations().map(animation => animation.finished))
    // A quick second tap may already have opened a new element for this popup.
    if (popup.getElement() === element) popup.remove()
}

function clearSelection() {
    cancelAnimationFrame(selectionFrame)
    selectionFrame = null
    pendingSelection = null
    if (activeSelection) closePopup(activeSelection)
    activeSelection = null
    emit('clear')
}

function dismissPopup() {
    const selected = activeSelection ?? pendingSelection
    if (!selected) return
    clearSelection()
    selected.dot.focus({ preventScroll: true })
}

function resetView(duration = 0) {
    clearSelection()
    // The ticket covers 32px more than the list. Don't squeeze all pins together
    // when the map is still expanding on a short screen.
    const height = viewport.clientHeight
    const clipped = Math.max(0, (map.getContainer().clientHeight - height) / 2)
    const padding = clipped + Math.min(48, Math.max(0, (height - 180) / 2))
    map.fitBounds(bounds, {
        // Leave the top-left reset button clear even on a 320px-wide screen.
        padding: { top: padding + 32, bottom: padding, left: 54, right: 24 },
        maxZoom: mapOptions.zoom,
        pitch: mapOptions.pitch,
        linear: true,
        duration,
    })
}

function centerOnProvider({ provider, active, dot, popup }) {
    clearSelection()
    map.stop()
    const [lng, lat] = provider.mapCoordinates
    pendingSelection = {
        target: { lng, lat },
        start: map.getCenter(),
        startY: viewport.clientHeight / 2,
        dot,
        popup,
        startedAt: performance.now(),
        duration: Math.max(1, getPanelTransitionDuration()),
    }
    emit('select', active ? provider.id : null)
    selectionFrame = requestAnimationFrame(animateSelection)
}

function updateVisibleProviders() {
    const visibleIds = new Set(props.visibleProviders.map(provider => provider.id))
    for (const { provider, active, dot, popup } of dots) {
        if (!active) continue
        dot.hidden = !visibleIds.has(provider.id)
        if (dot.hidden && (popup === activeSelection?.popup || popup === pendingSelection?.popup)) clearSelection()
    }
}

watch(() => props.visibleProviders, updateVisibleProviders)

function initMap(instance, { Marker, Popup, LngLatBounds }) {
    map = instance
    viewport = map.getContainer().parentElement
    optionsPanel = viewport.closest('main').querySelector('.options')
    map.on('click', event => {
        if (!event.originalEvent.target.closest('.repair-map-dot')) clearSelection()
    })

    bounds = new LngLatBounds(mapOptions.center, mapOptions.center)
    for (const location of getMapLocations(props.flowId)) {
        const { provider, flow, active } = location

        const dot = document.createElement('button')
        dot.type = 'button'
        dot.className = 'repair-map-dot'
        if (!active) dot.classList.add('repair-map-dot--alternative')
        dot.setAttribute('aria-label', active ? provider.name : `${provider.name}, ${flow.title}`)
        dot.setAttribute('aria-expanded', 'false')

        const popup = new Popup({
            anchor: 'bottom',
            offset: active ? 14 : 9,
            subpixelPositioning: true,
            closeButton: false,
            closeOnClick: false,
            focusAfterOpen: false,
            maxWidth: 'none',
        })
            .setLngLat(provider.mapCoordinates)
            .setDOMContent(createProviderPopupContent(location))

        const entry = { provider, active, dot, popup }
        dots.push(entry)
        dot.addEventListener('click', () => {
            // MapLibre prevents focus on pointer down. Keep Escape available after a tap.
            dot.focus({ preventScroll: true })
            centerOnProvider(entry)
        })

        new Marker({ element: dot, subpixelPositioning: true })
            .setLngLat(provider.mapCoordinates)
            .addTo(map)

        bounds.extend(provider.mapCoordinates)
    }
    updateVisibleProviders()
    resetView()
    const selected = dots.find(({ active, provider, dot }) =>
        active && !dot.hidden && provider.id === route.query.locatie)
    if (selected) centerOnProvider(selected)
}

onBeforeUnmount(() => {
    cancelAnimationFrame(selectionFrame)
})
</script>

<style scoped>
.repair-map {
    /* Keep MapLibre's drawing buffer stable while the viewport reveals more of the map. */
    --map-height: calc(100cqh - var(--collapsed-height) + var(--map-overlap));
}

.map-reset {
    position: absolute;
    z-index: 2;
    top: 4rem;
    left: var(--inline-padding);
    display: grid;
    place-items: center;
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

.map-reset svg {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--blue);
}

@media (max-height: 700px) {
    .repair-map:has(.maplibregl-popup) .map-reset {
        top: auto;
        bottom: 2.5rem;
    }
}

.repair-map :deep(.repair-map-dot) {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
}

.repair-map :deep(.repair-map-dot:not(.repair-map-dot--alternative)) {
    z-index: 1;
    border: 3px solid var(--neutral-100);
    background: var(--blue);
    box-shadow: 0 0 0 1px var(--blue), 0 3px 8px rgb(0 0 0 / 20%);
}

/* Keep the same tap target around the smaller dot. */
.repair-map :deep(.repair-map-dot--alternative::before) {
    content: '';
    position: absolute;
    inset: 8px;
    border-radius: 50%;
    background: var(--blue);
    opacity: .75;
    box-shadow: 0 1px 4px rgb(0 0 0 / 25%);
}

@media (prefers-reduced-motion: no-preference) {
    /* MapLibre owns the marker's transform. Animate only the ring. */
    .repair-map :deep(.repair-map-dot[aria-expanded="true"]::after) {
        content: '';
        position: absolute;
        inset: -4px;
        border: 2px solid var(--blue);
        border-radius: 50%;
        pointer-events: none;
        animation: map-pulse 2s ease-out infinite;
    }

    .repair-map :deep(.repair-map-dot--alternative[aria-expanded="true"]::after) {
        inset: 4px;
    }

    @keyframes map-pulse {
        0% { opacity: 0; scale: 1; }
        10% { opacity: .8; }
        80%, 100% { opacity: 0; scale: 2; }
    }
}

:deep(.maplibregl-popup) {
    z-index: 2;
    max-width: calc(100vw - 2rem) !important;
}

@media (prefers-reduced-motion: no-preference) {
    :deep(.maplibregl-popup) {
        transition: translate 1s var(--spring), opacity .18s ease-out;
    }

    @starting-style {
        :deep(.maplibregl-popup) {
            opacity: 0;
            translate: 0 20px;
        }
    }

    :deep(.maplibregl-popup.closing) {
        opacity: 0;
        translate: 0 20px;
        transition: translate .18s ease-in, opacity .18s ease-in;
    }
}

:deep(.maplibregl-popup-content) {
    width: max-content;
    max-width: calc(100vw - 2rem);
    padding: 0;
    background: transparent;
    box-shadow: none;
}

:deep(.maplibregl-popup-anchor-bottom .maplibregl-popup-tip) {
    border-top-color: var(--neutral-100);
}

:deep(.repair-map-popup) {
    display: grid;
    overflow: hidden;
    border-radius: 1.25rem;
    background: var(--neutral-100);
    grid-template-columns: max-content 1fr max-content;
    align-items: center;
    gap: .75rem;
    width: min(18rem, calc(100vw - 2rem));
    padding: .75rem;
    color: var(--neutral-900);
    text-decoration: none;
}

@media (max-height: 620px) {
    :deep(.repair-map-popup) {
        padding-block: .25rem;
    }
}

:deep(.repair-map-popup:focus-visible) {
    outline: 3px solid var(--blue);
    outline-offset: -3px;
}

:deep(.repair-map-popup-logo) {
    display: grid;
    place-items: center;
    width: 3rem;
    height: 3rem;
    border-radius: 1rem;
    object-fit: cover;
}

:deep(.repair-map-popup-initials) {
    font-family: cal-sans-ui, sans-serif;
    font-weight: 600;
}

:deep(.repair-map-popup-details) {
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

:deep(.repair-map-popup-name),
:deep(.repair-map-popup-category) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 22ch;
}

:deep(.repair-map-popup-name) {
    color: var(--neutral-900);
    font-size: var(--h3-size);
}

:deep(.repair-map-popup-category) {
    color: var(--neutral-600);
    font-size: var(--p-size);
}

:deep(.repair-map-popup-rating) {
    display: flex;
    align-items: center;
    gap: .35rem;
    color: var(--neutral-900);
    font-size: var(--h3-size);
}

:deep(.repair-map-popup-stars) {
    display: flex;
    align-items: center;
    gap: .1rem;
}

:deep(.repair-map-popup-stars svg) {
    width: .75rem;
    height: .75rem;
    fill: currentColor;
}

:deep(.repair-map-popup-arrow) {
    display: grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    background: var(--blue-accent);
}

:deep(.repair-map-popup-arrow img) {
    width: .75rem;
    height: .75rem;
    object-fit: contain;
}

:deep(.repair-map-popup--alternative) {
    grid-template-columns: auto minmax(0, 1fr);
    gap: .625rem;
}

:deep(.repair-map-popup--alternative .repair-map-popup-logo) {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: .75rem;
}

:deep(.repair-map-popup--alternative .repair-map-popup-name),
:deep(.repair-map-popup--alternative .repair-map-popup-category) {
    max-width: none;
}

:deep(.repair-map-popup--alternative .repair-map-popup-arrow) {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 2rem;
    padding-inline: .75rem;
    border-radius: .75rem;
    font: 500 var(--h3-size) cal-sans-ui, sans-serif;
    color: var(--blue);
}
</style>

<template>
    <div class="repair-map">
        <div ref="mapElement" class="map-canvas" :class="{ 'map-canvas--ready': ready }"
            :aria-label="label"></div>
        <button v-if="ready" type="button" class="map-reset white-card shadow" aria-label="Terug naar het kaartoverzicht"
            @click="resetView">
            <Icon name="tabler:map-pin" aria-hidden="true" />
        </button>
        <p v-if="unavailable" class="map-message white-card" role="status">De kaart is momenteel niet beschikbaar.</p>
    </div>
</template>

<script setup>
import { formatRating } from '~/utils/provider-display.js'
import { navigateTo } from '#app'
import 'maplibre-gl/dist/maplibre-gl.css'

const props = defineProps({
    label: { type: String, required: true },
    providers: { type: Array, required: true },
    visibleProviders: { type: Array, required: true },
})
const emit = defineEmits(['select', 'clear'])

const mapElement = ref(null)
const ready = ref(false)
const unavailable = ref(false)
const center = [4.895, 52.380]
const overviewZoom = 11
const dots = new Map()
let map
let bounds
let pendingSelection
let activePopup
let mainElement
let selectionFrame = null

function animateSelection() {
    const selection = pendingSelection
    if (!selection) return

    map.resize()

    // Keep the pan in sync with the panel without skipping ahead on a second tap.
    const resize = mainElement.getAnimations().find(animation => animation.transitionProperty === 'grid-template-rows')
    const progress = Math.min((performance.now() - selection.startedAt) / selection.duration, 1)
    const panProgress = 1 - (1 - progress) ** 3
    const easedProgress = Math.min(resize?.effect.getComputedTiming().progress ?? 1, panProgress)

    // On short maps leave room for the ticket and popup above the pin, and the panel below it.
    const height = mapElement.value.clientHeight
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
        activePopup = selection.popup
        pendingSelection = null
        selectionFrame = null
        activePopup.addTo(map)
        return
    }

    selectionFrame = requestAnimationFrame(animateSelection)
}

function getMainTransitionDuration() {
    const duration = getComputedStyle(mainElement).transitionDuration.split(',')[0].trim()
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

function createProviderPopupContent(provider) {
    const href = provider.to
    const link = document.createElement('a')
    link.className = 'repair-map-popup white-card shadow'
    link.href = href
    link.setAttribute('aria-label', `Bekijk ${provider.name}`)

    if (provider.logo) {
        const logo = document.createElement('img')
        logo.className = 'repair-map-popup-logo'
        logo.src = provider.logo
        logo.alt = ''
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
    category.textContent = provider.category

    details.append(name, category)
    if (provider.rating != null) details.append(createRating(provider.rating))
    link.append(details)

    const arrow = document.createElement('span')
    arrow.className = 'repair-map-popup-arrow'
    arrow.setAttribute('aria-hidden', 'true')
    const arrowImage = document.createElement('img')
    arrowImage.src = '/images/blue-arrow-right.png'
    arrowImage.alt = ''
    arrow.append(arrowImage)
    link.append(arrow)

    link.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return

        event.preventDefault()
        navigateTo(href)
    })

    return link
}

function clearSelection() {
    cancelAnimationFrame(selectionFrame)
    selectionFrame = null
    pendingSelection = null
    if (activePopup) activePopup.remove()
    else emit('clear')
}

function resetView() {
    clearSelection()
    map.fitBounds(bounds, { padding: 48, maxZoom: overviewZoom, duration: 0 })
}

function centerOnProvider(provider, popup) {
    clearSelection()
    map.stop()
    const [lng, lat] = provider.mapCoordinates
    pendingSelection = {
        target: { lng, lat },
        start: map.getCenter(),
        startY: mapElement.value.clientHeight / 2,
        popup,
        startedAt: performance.now(),
        duration: Math.max(1, getMainTransitionDuration()),
    }
    emit('select', provider.id)
    selectionFrame = requestAnimationFrame(animateSelection)
}

function updateVisibleProviders() {
    const visibleIds = new Set(props.visibleProviders.map(provider => provider.id))
    for (const [id, { dot, popup }] of dots) {
        dot.hidden = !visibleIds.has(id)
        if (dot.hidden && (popup === activePopup || popup === pendingSelection?.popup)) clearSelection()
    }
}

watch(() => props.visibleProviders, updateVisibleProviders)

onMounted(async () => {
    try {
        const { Map, Marker, Popup, LngLatBounds } = await import('maplibre-gl')
        if (!mapElement.value) return

        mainElement = mapElement.value.closest('main')

        map = new Map({
            container: mapElement.value,
            center,
            zoom: overviewZoom,
            scrollZoom: false,
            attributionControl: { compact: false },
        })

        map.on('error', () => {
            if (!ready.value) unavailable.value = true
        })
        map.on('load', () => {
            ready.value = true
            unavailable.value = false
        })
        map.setStyle('https://tiles.openfreemap.org/styles/positron', {
            transformStyle: (_, style) => ({
                ...style,
                layers: style.layers
                    .filter(layer => layer.type !== 'symbol')
                    .map(layer => layer.type === 'fill' && layer['source-layer'] === 'water'
                        ? { ...layer, paint: { ...layer.paint, 'fill-color': '#b5dce9' } }
                        : layer),
            }),
        })

        bounds = new LngLatBounds(center, center)
        for (const provider of props.providers) {
            if (!provider.mapCoordinates) continue

            const dot = document.createElement('button')
            dot.type = 'button'
            dot.className = 'repair-map-dot'
            dot.setAttribute('aria-label', provider.name)

            const popup = new Popup({
                offset: 14,
                subpixelPositioning: true,
                closeButton: false,
                focusAfterOpen: false,
                maxWidth: 'none',
            })
                .setLngLat(provider.mapCoordinates)
                .setDOMContent(createProviderPopupContent(provider))

            dots.set(provider.id, { dot, popup })
            popup.on('close', () => {
                if (activePopup !== popup) return
                activePopup = null
                emit('clear')
            })
            dot.addEventListener('click', () => centerOnProvider(provider, popup))

            new Marker({ element: dot, subpixelPositioning: true })
                .setLngLat(provider.mapCoordinates)
                .addTo(map)

            bounds.extend(provider.mapCoordinates)
        }
        updateVisibleProviders()
        resetView()
    } catch {
        if (mapElement.value) unavailable.value = true
    }
})

onBeforeUnmount(() => {
    cancelAnimationFrame(selectionFrame)
})

onUnmounted(async () => {
    // Vue unmounts before the outgoing page has finished sliding off screen.
    const leaving = mainElement?.closest('[class*="-leave-active"]')
    if (leaving) await Promise.allSettled(leaving.getAnimations().map(animation => animation.finished))
    map?.remove()
})
</script>

<style scoped>
.repair-map {
    position: relative;
    background: var(--neutral-300);
    overflow: hidden;
}

.map-canvas {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity .2s ease;
    overflow: hidden;
}

.map-canvas--ready {
    opacity: 1;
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
    color: var(--blue)
}

@media (max-height: 700px) {
    .map-canvas:has(.maplibregl-popup) + .map-reset {
        top: auto;
        bottom: 2.5rem;
    }
}

.map-message {
    position: absolute;
    z-index: 2;
    top: 50%;
    left: 50%;
    translate: -50% -50%;
    padding: .5rem .75rem;
    border-radius: .5rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

.map-canvas :deep(.repair-map-dot) {
    width: 1.5rem;
    height: 1.5rem;
    border: 3px solid var(--neutral-100);
    border-radius: 50%;
    background: var(--blue);
    box-shadow: 0 0 0 1px var(--blue), 0 3px 8px rgb(0 0 0 / 20%);
}

:deep(.maplibregl-popup) {
    max-width: calc(100vw - 2rem) !important;
    animation: repair-map-popup-appear 1s var(--spring) both;
}

@keyframes repair-map-popup-appear {
    from {
        opacity: 0;
        translate: 0 20px;
    }

    to {
        opacity: 1;
        translate: 0 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    :deep(.maplibregl-popup) {
        animation: none;
    }
}

:deep(.maplibregl-popup-content) {
    width: max-content;
    max-width: calc(100vw - 2rem);
    padding: 0;
    background: transparent;
    box-shadow: none;
}

:deep(.maplibregl-popup-anchor-top .maplibregl-popup-tip),
:deep(.maplibregl-popup-anchor-top-left .maplibregl-popup-tip),
:deep(.maplibregl-popup-anchor-top-right .maplibregl-popup-tip) {
    border-bottom-color: var(--neutral-100);
}

:deep(.maplibregl-popup-anchor-bottom .maplibregl-popup-tip),
:deep(.maplibregl-popup-anchor-bottom-left .maplibregl-popup-tip),
:deep(.maplibregl-popup-anchor-bottom-right .maplibregl-popup-tip) {
    border-top-color: var(--neutral-100);
}

:deep(.maplibregl-popup-anchor-left .maplibregl-popup-tip) {
    border-right-color: var(--neutral-100);
}

:deep(.maplibregl-popup-anchor-right .maplibregl-popup-tip) {
    border-left-color: var(--neutral-100);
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

:deep(.maplibregl-ctrl-attrib-inner) {
    display: none;
}
</style>

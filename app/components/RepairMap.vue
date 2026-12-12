<template>
    <div class="repair-map">
        <div ref="mapElement" class="map-canvas" :class="{ 'map-canvas--ready': ready }"
            aria-label="Kaart met reparatieopties in Amsterdam"></div>
        <button v-if="ready" type="button" class="shadow map-reset" aria-label="Terug naar het kaartoverzicht"
            @click="resetView">
            <Icon name="tabler:map-pin" aria-hidden="true" />
        </button>
        <p v-if="unavailable" class="map-message" role="status">De kaart is momenteel niet beschikbaar.</p>
    </div>
</template>

<script setup>
import { navigateTo } from '#app'
import 'maplibre-gl/dist/maplibre-gl.css'

const props = defineProps({
    companies: { type: Array, required: true },
})
const emit = defineEmits(['select'])

const mapElement = ref(null)
const ready = ref(false)
const unavailable = ref(false)
const center = [4.895, 52.380]
const overviewZoom = 11;
let map
let bounds
let pendingSelection
let activePopup
let mainElement
let selectionFrame = null

function animateSelection() {
    const selection = pendingSelection
    if (!selection) return

    if (!selection.resizeComplete) map.resize()

    const progress = Math.min((performance.now() - selection.startedAt) / selection.duration, 1)
    const easedProgress = 1 - Math.pow(1 - progress, 3)
    map.setCenter([
        selection.start.lng + (selection.target.lng - selection.start.lng) * easedProgress,
        selection.start.lat + (selection.target.lat - selection.start.lat) * easedProgress,
    ])
    selection.centered = progress === 1

    if (selection.resizeComplete && selection.centered) {
        showPendingPopup()
        selectionFrame = null
        return
    }

    selectionFrame = requestAnimationFrame(animateSelection)
}

function showPendingPopup() {
    if (!pendingSelection?.resizeComplete || !pendingSelection.centered) return

    activePopup = pendingSelection.popup
    pendingSelection = null
    activePopup.addTo(map)
}

function onMainTransitionEnd(event) {
    if (event.propertyName !== 'grid-template-rows' || !pendingSelection) return

    const selection = pendingSelection
    map.resize()
    if (pendingSelection !== selection) return

    selection.resizeComplete = true
    if (selectionFrame === null) selectionFrame = requestAnimationFrame(animateSelection)
}

function getMainTransitionDuration() {
    const duration = getComputedStyle(mainElement).transitionDuration.split(',')[0].trim()
    const value = Number.parseFloat(duration)
    return duration.endsWith('ms') ? value : value * 1000
}

function createCompanyPopupContent(company) {
    const href = `/repareren/${company.id}`
    const link = document.createElement('a')
    link.className = 'repair-map-popup'
    link.href = href
    link.setAttribute('aria-label', `Bekijk ${company.name}`)

    if (company.logo) {
        const logo = document.createElement('img')
        logo.className = 'repair-map-popup-logo'
        logo.src = company.logo
        logo.alt = ''
        link.append(logo)
    } else {
        const logo = document.createElement('span')
        logo.className = 'repair-map-popup-logo repair-map-popup-initials'
        logo.textContent = company.initials
        logo.style.backgroundColor = company.logoBackground
        logo.style.color = company.logoForeground
        link.append(logo)
    }

    const details = document.createElement('span')
    details.className = 'repair-map-popup-details'

    const name = document.createElement('span')
    name.className = 'repair-map-popup-name'
    name.textContent = company.name

    const category = document.createElement('span')
    category.className = 'repair-map-popup-category'
    category.textContent = company.category

    const rating = document.createElement('span')
    rating.className = 'repair-map-popup-rating'
    rating.setAttribute('aria-label', `Beoordeling ${company.rating} van 5`)

    const stars = document.createElement('span')
    stars.className = 'repair-map-popup-stars'
    stars.setAttribute('aria-hidden', 'true')
    for (let index = 0; index < 5; index++) {
        const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        star.setAttribute('viewBox', '0 0 24 24')
        star.setAttribute('focusable', 'false')
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        path.setAttribute(
            'd',
            'm8.243 7.34l-6.38.925l-.113.023a1 1 0 0 0-.44 1.684l4.622 4.499l-1.09 6.355l-.013.11a1 1 0 0 0 1.464.944l5.706-3l5.693 3l.1.046a1 1 0 0 0 1.352-1.1l-1.091-6.355l4.624-4.5l.078-.085a1 1 0 0 0-.633-1.62l-6.38-.926l-2.852-5.78a1 1 0 0 0-1.794 0z',
        )
        star.append(path)
        stars.append(star)
    }

    const score = document.createElement('span')
    score.textContent = company.rating.toLocaleString('nl-NL', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    })

    rating.append(stars, score)
    details.append(name, category, rating)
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
        mainElement?.closest('.app-shell')?.classList.add('page-slide-forward')
        navigateTo(href)
    })

    return link
}

function resetView() {
    map.fitBounds(bounds, { padding: 48, maxZoom: overviewZoom, duration: 0 })
}

function centerOnCompany(coordinates, popup) {
    cancelAnimationFrame(selectionFrame)
    selectionFrame = null
    pendingSelection = null
    map.stop()
    activePopup?.remove()
    activePopup = null

    const target = { lng: coordinates[0], lat: coordinates[1] }
    const options = mainElement?.querySelector('.options')
    const resizeInProgress = mainElement?.getAnimations()
        .some(animation => animation.transitionProperty === 'grid-template-rows')
    const resizeExpected = options && (
        !options.classList.contains('options--collapsed') || resizeInProgress
    )
    const centered = map.getCenter().distanceTo(target) < 1

    pendingSelection = {
        target,
        start: map.getCenter(),
        popup,
        startedAt: performance.now(),
        duration: getMainTransitionDuration(),
        resizeComplete: !resizeExpected,
        centered,
    }
    emit('select')

    if (!resizeExpected && centered) {
        showPendingPopup()
    } else {
        selectionFrame = requestAnimationFrame(animateSelection)
    }
}

onMounted(async () => {
    try {
        const { Map, Marker, Popup, LngLatBounds } = await import('maplibre-gl')
        if (!mapElement.value) return

        mainElement = mapElement.value.closest('main')
        mainElement?.addEventListener('transitionend', onMainTransitionEnd)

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
        for (const company of props.companies) {
            if (!company.mapCoordinates) continue

            const dot = document.createElement('button')
            dot.type = 'button'
            dot.className = 'repair-map-dot'
            dot.setAttribute('aria-label', company.name)

            const popup = new Popup({
                offset: 14,
                closeButton: false,
                focusAfterOpen: false,
                maxWidth: 'none',
            })
                .setLngLat(company.mapCoordinates)
                .setDOMContent(createCompanyPopupContent(company))

            dot.addEventListener('click', () => centerOnCompany(company.mapCoordinates, popup))

            new Marker({ element: dot })
                .setLngLat(company.mapCoordinates)
                .addTo(map)

            bounds.extend(company.mapCoordinates)
        }
        resetView()
    } catch {
        if (mapElement.value) unavailable.value = true
    }
})

onBeforeUnmount(() => {
    cancelAnimationFrame(selectionFrame)
    mainElement?.removeEventListener('transitionend', onMainTransitionEnd)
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
    overflow: hidden;
    border-radius: 1.25rem;
    background: var(--neutral-100);
    box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.05);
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
    grid-template-columns: max-content 1fr max-content;
    align-items: center;
    gap: .75rem;
    width: min(18rem, calc(100vw - 2rem));
    padding: .75rem;
    color: var(--neutral-900);
    text-decoration: none;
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

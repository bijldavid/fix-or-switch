<template>
    <OnboardingStep class="location-step" label="Jouw omgeving" title="Waar mogen we voor je zoeken?"
        description="Kies je huidige locatie of typ minstens 3 tekens. Deze demo gebruikt geen gps en zoomt altijd in op Amsterdam.">
        <div class="location white-card shadow">
            <div class="map">
                <div ref="mapElement" class="map-canvas" :class="{ ready }"
                    :aria-label="hasLocation ? 'Kaart van Amsterdam' : 'Kaart van Nederland'"></div>
                <p v-if="!ready" role="status">
                    {{ unavailable ? 'De kaart is momenteel niet beschikbaar.' : 'Kaart laden…' }}
                </p>
            </div>
            <button type="button" class="btn btn-primary" :aria-pressed="!!onboarding.location"
                @click="toggleCurrentLocation">
                <Icon :name="onboarding.location ? 'tabler:map-pin-check' : 'tabler:current-location'"
                    class="icon" aria-hidden="true" />
                Gebruik mijn huidige locatie
            </button>
        </div>
        <div class="manual-location">
            <label for="manual-location">Of vul een plaats of postcode in</label>
            <div class="select-field">
                <input id="manual-location" v-model.trim="onboarding.manualLocation" type="text"
                    placeholder="Bijvoorbeeld Utrecht of 3511 AB" autocomplete="off" enterkeyhint="done"
                    @input="onboarding.location = ''">
            </div>
        </div>
    </OnboardingStep>
</template>

<script setup>
import { applyMapStyle } from '~/utils/map-style.js'
import 'maplibre-gl/dist/maplibre-gl.css'

definePageMeta({
    layout: 'onboarding',
    step: 4,
    parentPage: 'onboarding-zelf-aan-de-slag',
})

const onboarding = useOnboarding()
const hasLocation = computed(() => hasOnboardingLocation(onboarding.value))
const selectedOnEntry = hasLocation.value
const netherlands = [[3.3, 50.75], [7.23, 53.56]]
const amsterdam = { center: [4.899, 52.376], zoom: 12.9 }
const mapElement = ref(null)
const ready = ref(false)
const unavailable = ref(false)
let map
let marker

function toggleCurrentLocation() {
    onboarding.value.manualLocation = ''
    onboarding.value.location = onboarding.value.location ? '' : 'Amsterdam'
}

function showNetherlands(duration = 0) {
    map.fitBounds(netherlands, { padding: 8, duration })
}

function updateView(selected, animate = true) {
    if (selected) {
        marker.addTo(map)
        if (animate) map.flyTo({ ...amsterdam, duration: 1400 })
        else map.jumpTo(amsterdam)
    } else {
        marker.remove()
        showNetherlands(animate ? 900 : 0)
    }
}

watch(hasLocation, selected => {
    if (ready.value) updateView(selected)
})

onMounted(async () => {
    try {
        const { Map, Marker } = await import('maplibre-gl')
        if (!mapElement.value) return

        map = new Map({
            container: mapElement.value,
            interactive: false,
            attributionControl: { compact: false },
        })
        const dot = document.createElement('span')
        dot.className = 'location-dot'
        dot.setAttribute('aria-hidden', 'true')
        marker = new Marker({ element: dot, subpixelPositioning: true }).setLngLat(amsterdam.center)
        updateView(selectedOnEntry, false)

        map.on('resize', () => {
            if (!hasLocation.value) showNetherlands()
        })
        map.on('error', () => { unavailable.value = true })
        map.on('load', () => {
            ready.value = true
            // Handle a selection made while the map was still loading.
            if (hasLocation.value !== selectedOnEntry) updateView(hasLocation.value)
        })
        applyMapStyle(map, { placeLabels: true })
    } catch {
        unavailable.value = true
    }
})

onUnmounted(async () => {
    // Keep the map visible until the step or the whole layout has slid away.
    const leaving = map?.getContainer().closest('[class*="-leave-active"]')
    if (leaving) await Promise.allSettled(leaving.getAnimations().map(animation => animation.finished))
    marker?.remove()
    map?.remove()
})
</script>

<style scoped>
.location-step {
    height: 100%;
}

.location {
    display: flex;
    flex-direction: column;
    flex: 0 1 23rem;
    min-height: 9rem;
    background: var(--neutral-100);
    border-radius: 1.25rem;
    overflow: hidden;
}

.map {
    position: relative;
    display: grid;
    place-items: center;
    flex: 1;
    background: var(--neutral-300);
}

@media (max-width: 600px) {
    .location {
        flex-basis: min(42dvh, 23rem);
    }
}

.map-canvas {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity .2s ease;
}

.map-canvas.ready {
    opacity: 1;
}

:deep(.maplibregl-ctrl-attrib-inner) {
    display: none;
}

.map-canvas :deep(.maplibregl-ctrl-attrib-inner),
.map-canvas :deep(.maplibregl-ctrl-attrib-inner a) {
    font: 400 var(--small-text)/1.4 cal-sans-ui, sans-serif;
}

.map-canvas :deep(.location-dot) {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    border: 3px solid var(--neutral-100);
    background: var(--blue);
    box-shadow: 0 0 0 1px var(--blue), 0 3px 8px rgb(0 0 0 / 20%);
}

.location button {
    display: flex;
    align-items: center;
    gap: .5rem;
    margin: .75rem;
}

.location button::after {
    content: none;
}

.location button[aria-pressed="true"] {
    color: var(--blue);
    background: var(--blue-accent);
    box-shadow: inset 0 0 0 1px var(--blue);
    line-height: 1em;
}

.location button[aria-pressed="true"]::after {
    content: "";
    background-image: url('/images/checkmark-blue.svg');
}

.location button .icon {
    width: 1.125rem;
    height: 1.125rem;
}

.manual-location label {
    font: 500 var(--h2-size)/1.15 cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

@supports (-webkit-touch-callout: none) {
    .manual-location input[type="text"] {
        font-size: 16px;
    }
}
</style>

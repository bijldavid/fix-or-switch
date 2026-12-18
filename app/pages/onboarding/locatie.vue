<template>
    <OnboardingStep class="location-step" label="Jouw omgeving" title="Waar mogen we voor je zoeken?"
        description="Gebruik je locatie om reparateurs, uitleenpunten en andere mogelijkheden in de buurt te ontdekken.">
        <div class="location white-card shadow">
            <div class="map">
                <div ref="mapElement" class="map-canvas" :class="{ ready }" aria-label="Kaart van Amsterdam"></div>
                <p v-if="!ready" role="status">
                    {{ unavailable ? 'De kaart is momenteel niet beschikbaar.' : 'Kaart van Amsterdam laden…' }}
                </p>
                <span v-else-if="onboarding.location" class="location-dot" aria-hidden="true"></span>
            </div>
            <button type="button" aria-label="Gebruik huidige locatie (demo Amsterdam)"
                :aria-pressed="!!onboarding.location" @click="onboarding.location = onboarding.location ? '' : 'Amsterdam'">
                <Icon :name="onboarding.location ? 'tabler:map-pin-check' : 'tabler:current-location'"
                    class="icon" aria-hidden="true" />
                {{ onboarding.location ? 'Amsterdam (demolocatie)' : 'Gebruik huidige locatie' }}
            </button>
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
const mapElement = ref(null)
const ready = ref(false)
const unavailable = ref(false)
let map

onMounted(async () => {
    try {
        const { Map } = await import('maplibre-gl')
        if (!mapElement.value) return

        map = new Map({
            container: mapElement.value,
            center: [4.899, 52.376],
            zoom: 12.9,
            interactive: false,
            attributionControl: { compact: false },
        })
        map.on('error', () => { unavailable.value = true })
        map.on('load', () => { ready.value = true })
        applyMapStyle(map, { placeLabels: true })
    } catch {
        unavailable.value = true
    }
})

onUnmounted(async () => {
    // Keep the map visible until the step or the whole layout has slid away.
    const leaving = map?.getContainer().closest('[class*="-leave-active"]')
    if (leaving) await Promise.allSettled(leaving.getAnimations().map(animation => animation.finished))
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
    min-height: 12rem;
    margin-bottom: 1.25rem;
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

.location-dot {
    position: relative;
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
    width: 100%;
    padding: .875rem;
    font: 400 var(--h3-size) cal-sans-ui, sans-serif;
    color: var(--blue);
}

.location button .icon {
    width: 1rem;
    height: 1rem;
}
</style>

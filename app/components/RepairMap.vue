<template>
    <div class="repair-map">
        <div
            ref="mapElement"
            class="map-canvas"
            :class="{ 'map-canvas--ready': ready }"
            aria-label="Kaart met reparatieopties in Amsterdam"
        ></div>
        <button v-if="ready" type="button" class="shadow map-reset" aria-label="Terug naar het kaartoverzicht"
            @click="resetView">
            <Icon name="tabler:map-pin" aria-hidden="true" />
        </button>
        <p v-if="unavailable" class="map-message" role="status">De kaart is momenteel niet beschikbaar.</p>
    </div>
</template>

<script setup>
import 'maplibre-gl/dist/maplibre-gl.css'

const props = defineProps({
    companies: { type: Array, required: true },
})

const mapElement = ref(null)
const ready = ref(false)
const unavailable = ref(false)
const center = [4.895, 52.320]
const overviewZoom = 11.5
let map
let bounds

function resetView() {
    map.fitBounds(bounds, { padding: 48, maxZoom: overviewZoom, duration: 0 })
}

onMounted(async () => {
    try {
        const { Map, Marker, Popup, LngLatBounds } = await import('maplibre-gl')
        if (!mapElement.value) return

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

            new Marker({ element: dot })
                .setLngLat(company.mapCoordinates)
                .setPopup(new Popup({ offset: 14, closeButton: false }).setText(company.name))
                .addTo(map)

            bounds.extend(company.mapCoordinates)
        }
        resetView()
    } catch {
        if (mapElement.value) unavailable.value = true
    }
})

onBeforeUnmount(() => map?.remove())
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

:deep(.maplibregl-ctrl-attrib-inner) {
    display: none;
}
</style>

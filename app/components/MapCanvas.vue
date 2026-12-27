<template>
    <div class="map-frame" role="region" :aria-label="label">
        <div ref="container" class="map-canvas" :inert="!ready"></div>
        <slot v-if="ready" />
        <p v-else role="status" :class="{ loading: !unavailable }">
            {{ unavailable ? 'De kaart is momenteel niet beschikbaar.' : 'Kaart laden…' }}
        </p>
    </div>
</template>

<script setup>
import { applyMapStyle } from '~/utils/map-style.js'
import 'maplibre-gl/dist/maplibre-gl.css'

const props = defineProps({
    label: { type: String, required: true },
    options: Object,
    labels: String,
    marker: Array,
})
const emit = defineEmits(['init'])
const container = ref(null)
const ready = ref(false)
const unavailable = ref(false)
let map
let marker

function updateMarker(coordinates) {
    if (!marker) return
    if (coordinates) marker.setLngLat(coordinates).addTo(map)
    else marker.remove()
}

watch(() => props.marker, updateMarker)

onMounted(async () => {
    try {
        const maplibre = await import('maplibre-gl')
        if (!container.value) return

        map = new maplibre.Map({
            container: container.value,
            interactive: false,
            attributionControl: false,
            ...props.options,
        })
        if (!props.options?.interactive) {
            const dot = document.createElement('span')
            dot.className = 'location-dot'
            dot.setAttribute('aria-hidden', 'true')
            marker = new maplibre.Marker({ element: dot, subpixelPositioning: true })
            updateMarker(props.marker)
        }

        map.on('error', () => {
            if (!ready.value) unavailable.value = true
        })
        // Wait for the initial camera, visible tiles and style transitions to settle.
        map.once('idle', () => { ready.value = true })
        emit('init', map, maplibre)
        applyMapStyle(map, props.labels)
    } catch {
        unavailable.value = true
    }
})

onUnmounted(async () => {
    // Vue unmounts while the outgoing page can still be sliding off screen.
    const leaving = map?.getContainer().closest('[class*="-leave-active"]')
    if (leaving) await Promise.allSettled(leaving.getAnimations().map(animation => animation.finished))
    marker?.remove()
    map?.remove()
})
</script>

<style scoped>
.map-frame {
    position: relative;
    overflow: hidden;
    background: var(--neutral-300);
}

.map-canvas {
    position: absolute;
    inset: 50% 0 auto;
    height: var(--map-height, 100%);
    translate: 0 -50%;
    opacity: 0;
    transition: opacity .45s ease-out;
}

.map-canvas:not([inert]) {
    opacity: 1;
}

p {
    position: absolute;
    inset: 50% auto auto 50%;
    translate: -50% -50%;
    width: max-content;
    max-width: 90%;
    text-align: center;
}

@media (prefers-reduced-motion: no-preference) {
    .loading {
        animation: map-status .2s .25s backwards;
    }

    @keyframes map-status {
        from { opacity: 0; }
    }
}

.map-canvas :deep(.location-dot) {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    border: 3px solid var(--neutral-100);
    background: var(--blue);
    box-shadow: 0 0 0 1px var(--blue), 0 3px 8px rgb(0 0 0 / 20%);
}
</style>

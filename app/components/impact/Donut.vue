<template>
    <div class="donut">
        <svg :key="segments.map(segment => segment.count).join('-')" viewBox="-138 -138 276 276" aria-hidden="true">
            <circle v-if="segments.length === 1" r="128" fill="none" stroke-width="20" transform="rotate(-90)"
                :stroke="segments[0].color" class="draw" pathLength="1" />
            <path v-for="segment in arcs" :key="segment.id" :d="segment.path" :stroke="segment.color"
                :fill="segment.fill" :style="{ strokeWidth: segment.width }" class="draw" pathLength="1" />
        </svg>
        <p v-if="total">{{ total }} {{ total === 1 ? 'keuze' : 'keuzes' }}</p>
        <p v-else>Nog geen keuzes<br>vastgelegd</p>
    </div>
</template>

<script setup>
import { impactOptions } from '~/data/impact.js'

const props = defineProps({
    counts: { type: Object, required: true },
    total: { type: Number, required: true },
})

const emptySegments = Array.from({ length: 5 }, (_, id) => ({ id, count: 1, color: 'var(--neutral-400)' }))
const segments = computed(() => !props.total ? emptySegments : impactOptions
    .map(option => ({ ...option, count: props.counts[option.id] }))
    .filter(option => option.count > 0)
    .sort((a, b) => b.count - a.count))

const arcs = computed(() => {
    if (segments.value.length < 2) return []

    // Reserve the gaps first so each choice occupies the same angle.
    const gap = .06
    const unit = (2 * Math.PI - segments.value.length * gap) / (props.total || emptySegments.length)
    let start = gap / 2
    return segments.value.map(({ id, count, color }) => {
        const end = start + count * unit
        // A narrow slice needs smaller round corners to stay within its own angle.
        const width = Math.min(20, (end - start) * 100)
        const corner = width / 2
        let path = arc(start, end, 138 - corner, corner)
        if (width < 20) path += arc(start, end, 118 + corner, corner, true) + ' Z'
        start = end + gap
        return { id, color, width, path, fill: width < 20 ? color : 'none' }
    })
})

function arc(start, end, radius, corner, reverse = false) {
    const point = angle => `${radius * Math.sin(angle)} ${-radius * Math.cos(angle)}`
    const inset = Math.asin(corner / radius)
    const from = point(start + inset)
    const to = point(end - inset)
    const large = end - start - 2 * inset > Math.PI ? 1 : 0
    return reverse
        ? ` L ${to} A ${radius} ${radius} 0 ${large} 0 ${from}`
        : `M ${from} A ${radius} ${radius} 0 ${large} 1 ${to}`
}
</script>

<style scoped>
.donut {
    display: grid;
    place-items: center;
}

.donut > * {
    grid-area: 1 / 1;
}

svg {
    width: 100%;
    height: 100%;
}

path {
    vector-effect: none;
    stroke-linejoin: round;
    stroke-linecap: round;
}

p {
    font: var(--figure-font);
    color: var(--neutral-700);
    text-align: center;
    white-space: nowrap;
}

@media (prefers-reduced-motion: no-preference) {
    .draw {
        animation: draw-ring .65s ease-out both;
    }

    @keyframes draw-ring {
        from { stroke-dasharray: 0 1; }
        to { stroke-dasharray: 1 1; }
    }
}
</style>

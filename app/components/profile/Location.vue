<template>
    <div class="location white-card shadow">
        <MapCanvas class="map" labels="places" :marker="hasLocation ? amsterdam.center : undefined"
            :label="hasLocation ? 'Kaart van Amsterdam' : 'Kaart van Nederland'" @init="initMap" />
        <button type="button" class="btn btn-primary" :aria-pressed="!!location"
            @click="toggleCurrentLocation">
            <Icon :name="location ? 'tabler:map-pin-check' : 'tabler:current-location'"
                class="icon" aria-hidden="true" />
            Gebruik mijn huidige locatie
        </button>
    </div>
    <div class="manual-location">
        <label for="manual-location">Of vul een plaats of postcode in</label>
        <div class="select-field">
            <input id="manual-location" v-model.trim="manualLocation" type="text"
                placeholder="Bijvoorbeeld Utrecht of 3511 AB" autocomplete="off" enterkeyhint="done"
                @input="location = ''">
        </div>
    </div>
</template>

<script setup>
const location = defineModel('location', { type: String, required: true })
const manualLocation = defineModel('manualLocation', { type: String, required: true })
const hasLocation = computed(() => hasOnboardingLocation({
    location: location.value, manualLocation: manualLocation.value,
}))
const netherlands = [[3.3, 50.75], [7.23, 53.56]]
const amsterdam = { center: [4.899, 52.376], zoom: 12.9 }
let map

function toggleCurrentLocation() {
    manualLocation.value = ''
    location.value = location.value ? '' : 'Amsterdam'
}

function showNetherlands(duration = 0) {
    map.fitBounds(netherlands, { padding: 8, duration })
}

function updateView(selected, animate = true) {
    if (selected) {
        if (animate) map.flyTo({ ...amsterdam, duration: 1400 })
        else map.jumpTo(amsterdam)
    } else {
        showNetherlands(animate ? 900 : 0)
    }
}

watch(hasLocation, selected => {
    if (map) updateView(selected)
})

function initMap(instance) {
    map = instance
    updateView(hasLocation.value, false)
    map.on('resize', () => {
        if (!hasLocation.value) showNetherlands()
    })
}
</script>

<style scoped>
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
    flex: 1;
}

@media (max-width: 600px) {
    .location {
        flex-basis: min(42dvh, 23rem);
    }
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
</style>

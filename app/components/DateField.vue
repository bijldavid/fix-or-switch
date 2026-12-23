<template>
    <div class="date-field">
        <input :id="id" v-model="date" type="date" :name="name"
            @click="$event.currentTarget.showPicker?.()">
        <span class="date-display" aria-hidden="true">
            <span v-if="date">{{ formattedDate }}</span>
            <span v-else class="placeholder">Kies een datum</span>
            <Icon name="tabler:calendar" class="icon" />
        </span>
    </div>
</template>

<script setup>
defineProps({
    id: { type: String, required: true },
    name: { type: String, required: true },
})
const date = defineModel({ type: String, required: true })
const dateFormat = new Intl.DateTimeFormat('nl-NL', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
})
const formattedDate = computed(() => date.value
    ? dateFormat.format(new Date(`${date.value}T00:00:00`))
    : '')
</script>

<style scoped>
.date-field {
    position: relative;
    background: var(--neutral-300);
    border: 1px solid var(--neutral-400);
    border-radius: .875rem;
    font: 400 var(--h3-size) cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

.date-field input {
    display: block;
    width: 100%;
    padding: .75rem .875rem;
    border: 0;
    border-radius: inherit;
    background: transparent;
    font: inherit;
    color: inherit;
    cursor: pointer;
}

@supports (-webkit-touch-callout: none) {
    .date-field input {
        font-size: max(1rem, 16px);
    }
}

.date-display {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-inline: .875rem;
    border-radius: inherit;
    background: inherit;
    pointer-events: none;
    text-transform: capitalize;
}

/* Laat een gedeeltelijk getypte datum zien zolang deze nog niet te formatteren is. */
.date-field input:invalid+.date-display {
    display: none;
}

.date-display .placeholder {
    color: var(--neutral-600);
    text-transform: none;
}

.date-display .icon {
    width: 1rem;
    height: 1rem;
}
</style>

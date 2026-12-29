<template>
    <div class="pills">
        <label v-for="(label, value) in options" :key="value" class="shadow"
            :class="{ 'white-card': selection !== value }">
            <ClearableRadio v-if="optional" v-model="selection" :name="name" class="visually-hidden" :value="value" />
            <input v-else v-model="selection" type="radio" :name="name" class="visually-hidden" :value="value" required>
            {{ label }}
        </label>
    </div>
</template>

<script setup>
defineProps({
    name: { type: String, required: true },
    options: { type: Object, required: true },
    optional: Boolean,
})
const selection = defineModel({ type: String, required: true })
</script>

<style scoped>
.pills {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
}

.pills label {
    display: grid;
    place-items: center;
    padding: .75rem;
    border-radius: .875rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    cursor: pointer;
}

.pills label:has(input:checked) {
    background: var(--blue);
    color: var(--neutral-100);
}

@media (max-width: 23rem) {
    .pills:has(label:nth-child(4)) {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
    }
}

.pills label:has(input:focus-visible) {
    outline: 2px solid var(--neutral-900);
    outline-offset: 2px;
}
</style>

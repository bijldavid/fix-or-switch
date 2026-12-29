<template>
    <div class="choice-group">
        <h2 :id="headingId">{{ question }} <span v-if="optional">Optioneel</span></h2>
        <div class="pills" role="radiogroup" :aria-labelledby="headingId" :aria-required="!optional">
            <label v-for="(label, value) in options" :key="value" class="shadow"
                :class="{ 'white-card': selection !== value }">
                <ClearableRadio v-if="optional" v-model="selection" :name="name" class="visually-hidden" :value="value" />
                <input v-else v-model="selection" type="radio" :name="name" class="visually-hidden" :value="value" required>
                {{ label }}
            </label>
        </div>
    </div>
</template>

<script setup>
defineProps({
    question: { type: String, required: true },
    name: { type: String, required: true },
    options: { type: Object, required: true },
    optional: Boolean,
})
const selection = defineModel({ type: String, required: true })
const headingId = useId()
</script>

<style scoped>
/* Keep the question in normal flow to avoid extra legend height on first layout in iOS. */
.choice-group {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
}

h2 {
    display: flex;
    align-items: center;
    gap: .5rem;
}

h2 span {
    margin-left: auto;
    font-size: var(--small-text);
    font-weight: 400;
    color: var(--neutral-600);
}

.pills {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
}

.pills label {
    position: relative;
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

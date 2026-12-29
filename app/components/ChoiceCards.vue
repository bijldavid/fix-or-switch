<template>
    <div>
        <h2 :id="headingId">{{ question }}</h2>
        <div class="cards" role="radiogroup" :aria-labelledby="headingId" :aria-required="!clearable">
            <label v-for="(option, value) in options" :key="value" class="radio-card shadow"
                :class="{ 'white-card': selection !== value }">
                <ClearableRadio v-if="clearable" v-model="selection" :name="name" :value="value" />
                <input v-else v-model="selection" type="radio" :name="name" :value="value" required data-press-label>
                <Icon :name="option.icon" class="icon" aria-hidden="true" />
                <span class="title">{{ option.label }}</span>
                <span class="radio-description">{{ option.description }}</span>
            </label>
        </div>
    </div>
</template>

<script setup>
defineProps({
    question: { type: String, required: true },
    name: { type: String, required: true },
    options: { type: Object, required: true },
    clearable: Boolean,
})
const selection = defineModel({ type: String, required: true })
const headingId = useId()
</script>

<style scoped>
.cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    /* Keep the second icon on a whole pixel on odd-width screens. */
    grid-template-columns: round(down, calc(50% - .25rem), 1px) minmax(0, 1fr);
    gap: .5rem;
    margin-top: 1rem;
}

.radio-card {
    position: relative;
    flex-direction: column;
    gap: .25rem;
    padding: .875rem;
}

.radio-card input {
    position: absolute;
    top: .875rem;
    right: .875rem;
}

.radio-card:has(input:focus-visible) {
    outline: 2px solid var(--neutral-900);
    outline-offset: 2px;
}

.title {
    margin-top: .5rem;
}
</style>

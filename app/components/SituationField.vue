<template>
    <fieldset>
        <legend class="visually-hidden">{{ label }}</legend>
        <label :for="id">{{ label }} <span>Optioneel</span></label>
        <SuggestedTextarea :id="id" v-model="value" :placeholder="placeholder" :options="options" />
    </fieldset>
</template>

<script setup>
defineProps({
    id: { type: String, required: true },
    label: { type: String, required: true },
    placeholder: { type: String, required: true },
    options: { type: Array, required: true },
})
const value = defineModel({ type: String, required: true })
</script>

<style scoped>
fieldset {
    min-width: 0;
}
</style>

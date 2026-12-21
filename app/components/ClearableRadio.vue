<template>
    <input v-model="selection" type="radio" :value="value" @click="clearIfSelected"
        @keyup.space.prevent="$event.currentTarget.click()">
</template>

<script setup>
const props = defineProps({
    value: { required: true },
    emptyValue: { default: '' },
})
const selection = defineModel({ required: true })

// Checked radios emit no change on a repeat click, and WebKit skips the click on Space.
function clearIfSelected() {
    if (selection.value === props.value) selection.value = props.emptyValue
}
</script>

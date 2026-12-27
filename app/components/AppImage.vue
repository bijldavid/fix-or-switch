<template>
    <img :key="src" ref="image" class="app-image" :src="src" decoding="async">
</template>

<script setup>
import { revealImage } from '~/utils/reveal-image.js'

defineProps({ src: { type: String, required: true } })

// A new source gets its own element, so a late decode cannot reveal the next image.
const image = useTemplateRef('image')
watch(image, revealImage)
</script>

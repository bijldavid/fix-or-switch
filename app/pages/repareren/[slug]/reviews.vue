<template>
    <main>
        <h1>Reviews</h1>
        <p>{{ route.params.slug }}</p>
    </main>
</template>

<script setup>
definePageMeta({
    layout: 'breadcrumbs',
})

const route = useRoute()
</script>
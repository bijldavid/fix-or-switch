<template>
    <main>
        <h1>Reparatie</h1>
        <p>{{ route.params.slug }}</p>
    </main>
</template>

<script setup>
definePageMeta({
    layout: 'breadcrumbs',
})

const route = useRoute()
</script>
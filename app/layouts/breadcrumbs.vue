<template>
    <div class="app-shell">
        <AppHeader />
        <div class="top-gradient"></div>
        <slot />
        <div class="top-gradient"></div>
    </div>
</template>

<script setup>
import AppHeader from '~/components/AppHeader.vue'
</script>

<style>
main {
    padding-block: 2rem;
}
</style>
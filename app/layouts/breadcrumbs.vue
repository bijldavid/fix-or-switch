<template>
    <div class="app-shell">
        <AppHeader />
        <div class="top-gradient"></div>
        <div class="page-container">
            <slot />
        </div>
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

.page-container {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
}
</style>
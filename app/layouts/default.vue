<template>
    <div class="app-shell">
        <AppHeader />
        <slot />
        <AppFooter />
    </div>
</template>

<script setup>
import AppHeader from '~/components/AppHeader.vue'
import AppFooter from '~/components/AppFooter.vue'
</script>
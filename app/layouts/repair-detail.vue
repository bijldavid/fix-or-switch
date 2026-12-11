<template>
    <div class="app-shell">
        <AppHeader />
        <div class="top-gradient"></div>
        <div v-if="ticketMode" class="persistent-ticket">
            <SelectedItemTicket :show-details="ticketMode === 'details'" />
        </div>
        <div class="page-container">
            <slot />
        </div>
        <div class="top-gradient"></div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import AppHeader from '~/components/AppHeader.vue'

const router = useRouter()
const ticketMode = computed(() => router.currentRoute.value.meta.selectedItemTicket ?? null)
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

.persistent-ticket {
    z-index: 2;
    padding-top: 1.33rem;
    margin-bottom: 1.5rem;
}

.persistent-ticket + .page-container main {
    padding-top: 0;
}
</style>

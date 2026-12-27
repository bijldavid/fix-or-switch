<template>
    <div class="app-shell breadcrumbs">
        <AppHeader @back="navigateBack" />
        <Transition name="panel-slide">
            <div :key="panelKey" class="page-screen">
                <div ref="panel" class="page-panel">
                    <div v-if="ticketMode" class="persistent-ticket">
                        <SelectedItemTicket :show-details="ticketMode === 'details'" @edit="navigateTo('/situatie')" />
                    </div>
                    <div class="page-container">
                        <slot />
                    </div>
                </div>
                <AppFooter v-if="currentRoute.meta.showFooter" />
            </div>
        </Transition>
    </div>
</template>

<script setup>
const { currentRoute } = useRouter()
const navigateBack = usePreviousStep()
const panel = ref(null)
const ticketMode = computed(() => currentRoute.value.meta.selectedItemTicket)

// Keep the ticket mounted across steps. Other pages each start with a fresh scroll area.
const panelKey = computed(() => ticketMode.value ? 'ticket' : currentRoute.value.path)

watch(() => currentRoute.value.path, () => {
    panel.value?.scrollTo(0, 0)
}, { flush: 'post' })
</script>

<style>
.app-shell.breadcrumbs {
    display: grid;
    grid-template: auto minmax(0, 1fr) / minmax(0, 1fr);
    padding: var(--block-padding) 0 0;
    overflow: clip;
}

@media (max-width: 600px) {
    .app-shell.breadcrumbs {
        padding-top: 1rem;
    }
}

.page-screen {
    position: relative;
    grid-area: 2 / 1;
    display: grid;
    grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
    background: var(--neutral-200);
}

.page-panel {
    display: flex;
    flex-direction: column;
    padding: 0 var(--inline-padding) var(--block-padding);
    overflow: hidden auto;
    overflow-anchor: none;
}

.page-container {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
}

:where(.page-container) main {
    padding-block: var(--block-padding);
}

.persistent-ticket {
    z-index: 2;
    padding-top: 1.33rem;
    margin-bottom: 1.5rem;
}

.persistent-ticket+.page-container main {
    padding-top: 0;
}
</style>

<template>
    <div class="app-shell breadcrumbs" :class="{ 'is-back': isBack }">
        <AppHeader @back="navigateBack" />
        <Transition name="panel-slide">
            <div :key="panelKey" ref="panel" class="page-panel">
                <div v-if="ticketMode" class="persistent-ticket">
                    <SelectedItemTicket :show-details="ticketMode === 'details'" @edit="navigateBackTo('/situatie')" />
                </div>
                <div class="page-container">
                    <slot />
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup>
const { currentRoute } = useRouter()
const { isBack, navigateBack, navigateBackTo } = useBackNavigation()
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

.page-panel {
    grid-area: 2 / 1;
    display: flex;
    flex-direction: column;
    padding: 0 var(--inline-padding) var(--block-padding);
    overflow: hidden auto;
    overflow-anchor: none;
    background: var(--neutral-200);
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

.persistent-ticket + .page-container main {
    padding-top: 0;
}
</style>

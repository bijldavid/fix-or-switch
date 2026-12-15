<template>
    <div class="app-shell tabs">
        <slot />
        <AppFooter />
    </div>
</template>

<style>
.app-shell.tabs {
    display: grid;
    grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
    padding: 0;
    overflow: clip;
}

.tabs>main {
    grid-area: 1 / 1;
    overflow: hidden auto;
    padding: var(--block-padding) var(--inline-padding);
}

@media (max-width: 600px) {
    .tabs>main {
        padding-top: 1rem;
    }
}
</style>

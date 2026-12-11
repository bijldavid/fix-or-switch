<template>
    <header>
        <nav>
            <button type="button" class="back-button shadow" @click="navigateBack">
                <Icon name="tabler:chevron-left" class="icon back-chevron" aria-label="Back" />
            </button>
            <h1>{{ route.meta.headerTitle ?? 'Nieuwe sessie' }}</h1>
        </nav>
    </header>
</template>

<script setup>
const route = useRoute()
const { navigateBack } = useBackNavigation()
</script>

<style scoped>
header {
    position: sticky;
    top: 0;
    z-index: 10;
    left: 0;
    width: 100%;
}

header::before {
    content: '';
    position: absolute;
    top: calc(-1 * var(--block-padding));
    left: calc(-1 * var(--inline-padding));
    width: calc(100% + (2 * var(--inline-padding)));
    height: calc(100% + (2 * var(--block-padding)));
    background: linear-gradient(var(--neutral-200) 60%, transparent);
}

header nav {
    position: relative;
    display: grid;
    grid-template-columns: 40px 1fr 40px;
    width: 100%;
}

header nav > :nth-child(1) {
    align-self: center;
    justify-self: start;
}

header nav > :nth-child(2) {
    align-self: center;
    justify-self: center;
}

header nav > :nth-child(3) {
    align-self: center;
    justify-self: end;
}

header nav h1 {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--p-size);
    font-weight: 300;
    color: var(--neutral-900);
}

header nav .back-button {
    height: 40px;
    width: 40px;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 9999px;
    background: var(--neutral-100);
    cursor: pointer;
}

header nav .back-button .icon {
    height: 1.25rem;
    width: 1.25rem;
    translate: -1px;
}

header nav .icon path {
    stroke: var(--neutral-900);
}
</style>

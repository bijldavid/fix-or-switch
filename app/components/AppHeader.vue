<template>
    <header>
        <nav>
            <NuxtLink to="/" class="shadow" @click.capture="prepareBackTransition">
                <Icon name="tabler:chevron-left" class="icon back-chevron" aria-label="Back" />
            </NuxtLink>
            <h1>Nieuwe sessie</h1>
        </nav>
    </header>
</template>

<script setup>
function prepareBackTransition(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return

    event.currentTarget.closest('.app-shell')?.classList.add('page-slide-back')
}

</script>

<style>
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

header nav a {
    height: 40px;
    width: 40px;
    display: grid;
    place-items: center;
    border-radius: 9999px;
    background: var(--neutral-100);
}

header nav a .icon {
    height: 1.25rem;
    width: 1.25rem;
    translate: -1px;
}

header nav .icon path {
    stroke: var(--neutral-900);
}
</style>
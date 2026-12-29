<template>
    <div class="session-skeleton">
        <svg aria-hidden="true">
            <rect width="100%" height="100%" rx="20" fill="none" stroke="currentColor" stroke-dasharray="5 5" />
        </svg>
        <p><slot>Hier verschijnen je sessies zodra je er een start.</slot></p>
    </div>
</template>

<style scoped>
.session-skeleton {
    position: relative;
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr) .875rem;
    gap: .5rem;
    align-items: center;
    padding: .875rem;
}

svg {
    position: absolute;
    inset: .5px;
    width: calc(100% - 1px);
    height: calc(100% - 1px);
    overflow: visible;
    color: var(--neutral-400);
    pointer-events: none;
}

.session-skeleton::before,
.session-skeleton::after {
    content: '';
    width: 100%;
    aspect-ratio: 1;
    border-radius: .75rem;
    background: var(--neutral-400);
}

p {
    color: var(--neutral-700);
    letter-spacing: -.01em;
}

p::after {
    content: '';
    display: block;
    width: 66%;
    height: .5rem;
    margin-top: .5rem;
    border-radius: 1rem;
    background: var(--neutral-300);
}
</style>

<template>
    <div class="info-popover">
        <button type="button" class="shadow" :class="buttonClass" :popovertarget="popoverId"
            :aria-controls="popoverId" :aria-label="label">
            <slot name="icon">
                <Icon name="tabler:info-circle" class="icon" aria-hidden="true" />
            </slot>
        </button>
        <div :id="popoverId" class="white-card shadow" popover="auto">
            <slot />
        </div>
    </div>
</template>

<script setup>
defineProps({
    label: { type: String, required: true },
    buttonClass: String,
})
const popoverId = useId()
</script>

<style scoped>
button {
    position: relative;
    display: grid;
    place-items: center;
    border-radius: 50%;
}

button::before {
    content: "";
    position: absolute;
    inset: -.75rem;
}

.icon {
    height: 1.25rem;
    width: 1.25rem;
}

button:has(+ :popover-open) {
    color: var(--blue);
}

[popover] {
    margin: auto;
    width: min(14rem, calc(100vw - 2rem));
    padding: .875rem;
    border-radius: 1rem;
    background: var(--neutral-100);
    border: none;
}

@supports (position-area: bottom span-left) {
    [popover] {
        inset: auto;
        position-area: bottom span-left;
        position-try-fallbacks: flip-block;
        margin: .5rem 0;
        translate: -4px 2px;
    }
}
</style>

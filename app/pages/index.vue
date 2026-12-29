<template>
    <main>
        <header>
            <AppImage src="/images/fixorswitch-logo-white.webp" alt="Fix or Switch" />
        </header>

        <div class="image-container">
            <AppImage class="waterkoker" src="/images/koker-frame.webp" alt="" />
            <AppImage class="lamp" src="/images/Lamp-frame.webp" alt="" />
            <AppImage class="koffie" src="/images/koffie-frame.webp" alt="" />
        </div>

        <footer>
            <div>
                <h1>Repareren, lenen of kopen?</h1>
                <p>Zoek een product en vergelijk reparateurs, uitleenpunten en winkels in de buurt.</p>
            </div>
            <nav>
                <NuxtLink class="btn btn-inverted" to="/home" @click="startSearch">Zoek direct een product</NuxtLink>
                <NuxtLink class="btn btn-outline" to="/onboarding/profiel">Stel je profiel in</NuxtLink>
            </nav>
            <input ref="firstInput" type="search" class="visually-hidden" tabindex="-1" inert
                aria-label="Zoek een product" @input="directSearch = $event.target.value">
        </footer>
    </main>
</template>

<script setup>
definePageMeta({
    layout: 'start',
})

const directSearch = useDirectSearch()
const firstInput = ref(null)

function startSearch(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return
    // Open the mobile keyboard within the tap and pass early keystrokes to Home.
    directSearch.value = ''
    firstInput.value.inert = false
    firstInput.value.focus({ preventScroll: true })
}
</script>

<style scoped>
input[type="search"] {
    font-size: 16px;
}

main {
    --logo-height: 10rem;
    display: flex;
    flex-direction: column;
    flex: 1;
}

@media (max-width: 600px) {
    main {
        --logo-height: min(10rem, 19dvh);
    }
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* HEADER                                              */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main header {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    isolation: isolate;
    z-index: 1;
}

main header::after {
    content: '';
    position: absolute;
    inset: calc(var(--block-padding) * -1) calc(var(--inline-padding) * -1);
    bottom: -5rem;
    background: linear-gradient(var(--blue) 50%, transparent);
    z-index: -1;
}

main header img {
    height: var(--logo-height);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* IMAGE CONTAINER                                     */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .image-container {
    position: relative;
    flex: 1;
    min-height: 14rem;
    margin: calc(var(--logo-height) / -2) calc(-1 * var(--inline-padding)) 0;
    container-type: size;
    overflow-x: clip;
    z-index: 0;
    pointer-events: none;
}

main .image-container img {
    position: absolute;
    /* Scale the cards and their offsets together on shorter screens. */
    font-size: clamp(.45rem, 3.2cqh, 1rem);
    transform: translate(-50%, 50%);
    rotate: var(--angle);
    box-shadow: 0 7px 2rem rgba(8, 6, 42, 0.33);
}

main .waterkoker {
    --order: 0;
    --angle: -2.5deg;
    --start-angle: 15deg;
    --from: 26rem 5rem;
    bottom: calc(50% - 8em);
    left: calc(50% + 4em);
    width: 12.5em;
}

main .lamp {
    --order: 1;
    --angle: -14deg;
    --start-angle: -31deg;
    --from: 22rem -7rem;
    bottom: calc(50% + 6em);
    left: calc(50% + 5.5em);
    width: 17em;
}

main .koffie {
    --order: 2;
    --angle: 10deg;
    --start-angle: -11deg;
    --from: -27rem 2rem;
    bottom: calc(50% - 3em);
    left: calc(50% - 5.5em);
    width: 15.5em;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* FOOTER                                              */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main footer {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    margin-top: auto;
    isolation: isolate;
    z-index: 1;
}

main footer::after {
    content: '';
    position: absolute;
    inset: calc(var(--block-padding) * -1) calc(var(--inline-padding) * -1);
    top: -8rem;
    background: linear-gradient(transparent, var(--blue) 70%);
    z-index: -1;
}

main footer div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .5rem;
}

main footer div h1 {
    font-family: cal-sans, sans-serif;
    font-size: var(--large-text);
    font-weight: 700;
    color: var(--neutral-100);
    text-align: center;
}

main footer div p {
    color: var(--blue-accent);
    max-width: 38ch;
    text-align: center;
    line-height: 1.4em;
}

main footer nav {
    display: flex;
    flex-direction: column;
    gap: .875rem;
    width: 100%;
}

main footer nav .btn-inverted {
    background: var(--neutral-100);
    color: var(--blue);
}

main footer nav .btn-outline {
    background: transparent;
    color: var(--neutral-100);
    border: 1px solid var(--neutral-100);
}

main footer nav .btn::after {
    content: "";
    position: absolute;
    right: .875rem;
    width: 1rem;
    height: 1rem;
    background-image: url('/images/arrow-right.webp');
    background-size: 80%;
    background-position: center;
    background-repeat: no-repeat;
}

main footer nav .btn-inverted::after {
    background-image: url('/images/blue-arrow-right.webp');
}
</style>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
    main .image-container img {
        --cycle: 4.5s;
        animation:
            slide-card var(--cycle) cubic-bezier(.16, .72, .24, 1) calc(var(--order) * 360ms) infinite backwards,
            fade-card var(--cycle) cubic-bezier(.55, 0, .85, .4) calc(var(--order) * 135ms) infinite;
    }
}

/* Slide back offscreen only while the card is invisible. */
@keyframes slide-card {
    0%, 4%, 89%, 100% {
        translate: var(--from);
        rotate: var(--start-angle);
    }

    19%, 88% {
        translate: 0 0;
        rotate: var(--angle);
    }
}

@keyframes fade-card {
    0%, 80% {
        opacity: 1;
        transform: translate(-50%, 50%);
    }

    87%, 100% {
        opacity: 0;
        transform: translate(-50%, 50%) scale(.55);
    }
}
</style>

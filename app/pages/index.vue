<template>
    <main>
        <header>
            <img src="/images/fixorswitch-logo-white.png" alt="">
        </header>

        <div class="image-container">
            <img class="waterkoker" src="/images/koker-frame.png" alt="">
            <img class="lamp" src="/images/lamp-frame.png" alt="">
            <img class="koffie" src="/images/koffie-frame.png" alt="">
        </div>

        <footer>
            <div>
                <h1>Nieuw kopen kan altijd nog.</h1>
                <p>Ontdek alternatieven die passen bij jou en jouw situatie.</p>
            </div>
            <nav>
                <button class="btn btn-inverted">Get started</button>
                <button class="btn btn-outline">Ga door als een gast</button>
            </nav>
        </footer>
    </main>
</template>

<script setup>
definePageMeta({
    layout: 'onboarding',
})
</script>

<style>
/* temporary */
.app-shell {
    background: var(--blue);
}
</style>

<style scoped>
main {
    display: flex;
    flex-direction: column;
    flex: 1;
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
    height: 10rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* IMAGE CONTAINER                                     */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .image-container {
    position: relative;
    display: flex;
    flex: 1;
    margin-top: -5rem;
    z-index: 0;
}

main .waterkoker {
    position: absolute;
    bottom: calc(50% - 8rem);
    left: calc(50% + 4rem);
    transform: translate(-50%, 50%);
    rotate: -2.5deg;
    width: 12.5rem;
    height: auto;
}

main .lamp {
    position: absolute;
    bottom: calc(50% + 6rem);
    left: calc(50% + 5.5rem);
    transform: translate(-50%, 50%);
    rotate: -14deg;
    width: 17rem;
    height: auto;
}

main .koffie {
    position: absolute;
    bottom: calc(50% - 3rem);
    left: calc(50% - 5.5rem);
    transform: translate(-50%, 50%);
    rotate: 10deg;
    width: 15.5rem;
    height: auto;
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
}

main footer div p {
    color: var(--blue-accent);
    max-width: 30ch;
    text-align: center;
}


main footer nav {
    display: flex;
    flex-direction: column;
    gap: 1rem;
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
    background-image: url('/images/arrow-right.png');
    background-size: 80%;
    background-position: center;
    background-repeat: no-repeat;
}

main footer nav button.btn-inverted::after {
    background-image: url('/images/blue-arrow-right.png');
}
</style>

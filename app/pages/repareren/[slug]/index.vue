<template>
    <main>
        <div class="banner">
            <img src="/images/toolfix.png" alt="Toolfix Amsterdam">
        </div>

        <section class="company-title">
            <div>
                <h2>Toolfix Amsterdam</h2>
                <button class="shadow">
                    <Icon name="tabler:heart" class="icon" />
                </button>
            </div>
            <div>
                <div class="rating">
                    <Icon name="tabler:star-filled" class="icon" />
                    <p>4.5 <span>(1.500+)</span></p>
                </div>
                <p>1,8 km</p>
            </div>
        </section>

        <ul class="actions">
            <li>
                <a href="" class="shadow">
                    <Icon name="tabler:phone" class="icon" />
                    Bel
                </a>
            </li>
            <li>
                <a href="" class="shadow">
                    <Icon name="tabler:map-pin" class="icon" />
                    Locatie
                </a>
            </li>
            <li>
                <a href="" class="shadow">
                    <Icon name="tabler:calendar" class="icon" />
                    Afspraak
                </a>
            </li>
            <li>
                <a href="" class="shadow">
                    <Icon name="tabler:external-link" class="icon" />
                    Website
                </a>
            </li>
        </ul>

        <section class="company-match">
            <h3>Waarom Toolfix Amsterdam past</h3>
            <ul class="shadow">
                <li>Je gebruikt je boormachine af en toe</li>
                <li>Toolfix repareerd accu problemen</li>
                <li>Toolfix zit op 1,8 km afstand en heeft een korte doorlooptijd</li>
            </ul>
        </section>

        <span class="hr"></span>

        <section class="company-info">
            <h3>Praktische info</h3>
            <p>Toolfix Amsterdam helpt bij het repareren van gereedschap en kleine elektrische apparaten. Of het nu gaat
                om een kapotte accu, een defecte oplader of een technische storing, je kunt hier terecht om je apparaat
                te laten nakijken en herstellen. De kosten en reparatieduur zijn afhankelijk van het probleem en de
                benodigde onderdelen.
            </p>
            <ul>
                <li>
                    <Icon name="tabler:coin-euro-filled" class="icon" />
                    <p>Prijsindicatie</p>
                    <p>€25,00 - 45,00</p>
                </li>
                <li>
                    <Icon name="tabler:clock-filled" class="icon" />
                    <p>Reparatieduur</p>
                    <p>1 - 4 dagen</p>
                </li>
                <li>
                    <Icon name="tabler:location-filled" class="icon" />
                    <p>Afstand</p>
                    <p>1,8 km</p>
                </li>
                <li>
                    <Icon name="tabler:map-pin-filled" class="icon" />
                    <p>Adres</p>
                    <p>Peterstraat 21, Amsterdam</p>
                </li>
            </ul>
        </section>

        <span class="hr"></span>

        <section class="reviews">
            <h3>Reviews</h3>
            <NuxtLink
                :to="{ name: 'repareren-slug-reviews', params: { slug: route.params.slug } }"
                @click="prepareReviewTransition"
            >
                <p>4.5</p>
                <div>
                    <ul>
                        <li v-for="star in 5" :key="star">
                            <Icon name="tabler:star-filled" class="icon" />
                        </li>
                    </ul>
                    <p>1,500+ ratings • 32 reviews</p>
                </div>
                <Icon name="tabler:chevron-right" class="icon" />
            </NuxtLink>
        </section>

        <button class="btn btn-secondary" type="button">
            Bekijk andere opties
        </button>
    </main>
</template>

<script setup>
definePageMeta({
    layout: 'repair-detail',
    pageTransition: false,
})

const route = useRoute()

function prepareReviewTransition(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return

    event.currentTarget.closest('.app-shell')?.classList.add('page-slide-forward')
}
</script>

<style scoped>
main {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1.5rem;
    padding-top: 1.5rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* BANNER                                              */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .banner {
    height: 10rem;
    width: calc(100% + (var(--inline-padding) * 2));
    margin-left: calc(var(--inline-padding) * -1);
}

main .banner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.hr {
    display: block;
    height: 1px;
    width: 100%;
    background-color: var(--neutral-400);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* COMPANY TITLE                                       */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .company-title {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    margin-top: -.5rem;
}

main .company-title>div {
    display: flex;
    align-items: center;
    gap: .5rem;
}

main .company-title>div h2 {
    font-family: cal-sans, sans-serif;
    font-size: var(--large-text);
    font-weight: 700;
    color: var(--neutral-900);
}

main .company-title>div button {
    margin-left: auto;
    height: 1.5rem;
    width: 1.5rem;
    background: var(--neutral-100);
    border-radius: 50%;
    display: grid;
    place-items: center;
}

main .company-title>div .rating {
    display: flex;
    align-items: center;
    gap: .25rem;
    color: var(--neutral-900);
}

main .company-title>div .rating p {
    font-family: cal-sans-ui, sans-serif;
    font-weight: 500;
    color: var(--neutral-900);
    line-height: 1em;
}

main .company-title>div .rating p span {
    color: var(--neutral-600);
    margin-left: .25rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* ACTIONS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .actions {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: .33rem;
}

main .actions li a {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .33rem;
    padding: .5rem 1rem;
    border-radius: .875rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

main .actions li a .icon {
    width: 1.25rem;
    height: 1.25rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* ACTIONS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .company-match {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .company-match h3 {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
}

main .company-match ul {
    display: flex;
    flex-direction: column;
    gap: .75rem;
    padding: .875rem;
    border-radius: 1.25rem;
    background: var(--neutral-100);
}

main .company-match ul li {
    position: relative;
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--p-size);
    font-weight: 400;
    color: var(--neutral-600);
    padding-left: 1.5rem;
    line-height: 1.4em;
}

main .company-match ul li::before {
    content: '';
    position: absolute;
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background-color: var(--neutral-200);
    background-image: url('/images/checkmark.svg');
    background-repeat: no-repeat;
    background-position: center;
    background-size: 50%;
    left: 0;
    top: 50%;
    translate: 0 -50%;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* INFO                                                */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .company-info {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .company-info h3 {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
}

main .company-info p {
    line-height: 1.4em;
}

main .company-info ul {
    display: grid;
    grid-template-columns: max-content max-content max-content;
    column-gap: 1rem;
    row-gap: .5rem;
}

main .company-info ul li {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    align-items: center;
}

main .company-info ul li .icon {
    padding: .1rem .5rem;
    background: var(--neutral-300);
    border: 1px solid var(--neutral-400);
    border-radius: 5px;
    width: max-content;
    height: max-content;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* REVIEWS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .reviews {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .reviews h3 {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
}

main .reviews a {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: .875rem;
    border-radius: 1.25rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

main .reviews a > p:first-of-type {
    font-family: cal-sans, sans-serif;
    font-size: 1.15rem;
    color: var(--neutral-900);
}

main .reviews a > div {
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

main .reviews a > div ul {
    display: flex;
    gap: .1rem;
}

main .reviews a > .icon {
    margin-left: auto;
    width: 1.25rem;
    height: 1.25rem;
}

main .btn {
    margin-top: -.5rem;
}

</style>

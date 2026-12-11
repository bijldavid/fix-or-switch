<template>
    <main>
        <section class="review-summary">
            <div>
                <h2>Totaal beoordelingen</h2>
                <div class="summary-value">
                    <p>1,5k</p>
                    <span class="growth">21%
                        <Icon name="tabler:trending-up" aria-hidden="true" />
                    </span>
                </div>
                <p>Van klanten van Toolfix</p>
            </div>
            <div>
                <h2>Gemiddelde score</h2>
                <div class="summary-value">
                    <p>4,5</p>
                    <div class="stars" aria-hidden="true">
                        <Icon v-for="star in 5" :key="star" name="tabler:star-filled" />
                    </div>
                </div>
                <p>Op een schaal van 1 tot 5</p>
            </div>
        </section>

        <span class="hr"></span>

        <section class="reviews">
            <div class="select-field">
                <label for="review-sort">Sorteer op:</label>
                <select id="review-sort" v-model="sortOrder">
                    <option value="recent">Meest recent</option>
                    <option value="highest">Hoogste score</option>
                    <option value="lowest">Laagste score</option>
                </select>
                <Icon name="tabler:chevron-down" class="select-chevron" aria-hidden="true" />
            </div>

            <ul>
                <li v-for="review in sortedReviews" :key="review.name" class="review-card shadow">
                    <header>
                        <Icon name="tabler:user-filled" class="avatar" aria-hidden="true" />
                        <div>
                            <p>{{ review.name }}</p>
                            <time datetime="2026-11-14">14 Nov 2026</time>
                        </div>
                        <span class="visually-hidden">{{ review.rating }} van 5 sterren</span>
                        <div class="stars" aria-hidden="true">
                            <Icon v-for="star in 5" :key="star" :name="star <= review.rating ? 'tabler:star-filled' : 'tabler:star'" />
                        </div>
                    </header>
                    <span class="hr"></span>
                    <div class="review-content">
                        <h3 v-if="review.title">{{ review.title }}</h3>
                        <p>{{ review.text }}</p>
                    </div>
                </li>
            </ul>
        </section>
    </main>
</template>

<script setup>
definePageMeta({
    layout: 'breadcrumbs',
    pageTransition: false,
    headerTitle: 'Toolfix Amsterdam › Reviews',
})

const sortOrder = ref('recent')
const reviews = [
    {
        name: "Zoe Sedney",
        rating: 5,
        title: "Boormachine reparatie",
        text: "Mijn boormachine laadde niet meer op. Bleek uiteindelijk aan de accu te liggen. Snel geholpen en een stuk goedkoper dan een nieuwe kopen!",
    },
    {
        name: "Thomas v Veen",
        rating: 4,
        title: "Reparatie elektrisch gereedschap",
        text: "Supervriendelijke medewerkers! Ze legden duidelijk uit wat er mis was en wat de reparatie zou kosten. Fijn dat ik mijn apparaat gewoon kan blijven gebruiken.",
    },
    {
        name: "Mark Donker",
        rating: 4,
        text: "Prima service en een eerlijke prijs. Het duurde iets langer dan verwacht voordat het onderdeel binnen was, maar verder helemaal tevreden.",
    },
    {
        name: "Sophie Rieten",
        rating: 4,
        text: "Mijn schuurmachine werkt weer als nieuw! Kon hem na twee dagen ophalen. Zeker een aanrader als je niet meteen iets nieuws wilt aanschaffen.",
    },
]

const sortedReviews = computed(() => {
    if (sortOrder.value === 'highest') return [...reviews].sort((a, b) => b.rating - a.rating)
    if (sortOrder.value === 'lowest') return [...reviews].sort((a, b) => a.rating - b.rating)
    return reviews
})
</script>

<style scoped>
main {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1.25rem;
}

.hr {
    display: block;
    height: 1px;
    width: 100%;
    background-color: var(--neutral-400);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* REVIEW SUMMARY                                      */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .review-summary {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .75rem;
}

main .review-summary>div {
    display: flex;
    flex-direction: column;
    gap: .375rem;
}

main .summary-value {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: .375rem;
}

main .summary-value>p {
    font-family: cal-sans-ui, sans-serif;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--neutral-900);
}

main .growth {
    display: flex;
    align-items: center;
    gap: .25rem;
    padding: .2rem .4rem;
    border-radius: .25rem;
    background: color-mix(in srgb, var(--pastel-green) 45%, var(--neutral-100));
    color: var(--green);
    font: 400 var(--small-text)/1.15 cal-sans-ui, sans-serif;
}

main .stars {
    display: flex;
    gap: .1rem;
    color: var(--neutral-900);
}

main .stars>* {
    width: .75rem;
    height: .75rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* REVIEWS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .reviews,
main .reviews ul {
    display: flex;
    flex-direction: column;
}

main .reviews {
    gap: .875rem;
}

main .reviews ul {
    gap: .5rem;
}

main .select-field {
    align-self: flex-start;
    display: flex;
    align-items: center;
    margin-top: 0;
    border: 1px solid var(--neutral-400);
    border-radius: .25rem;
    background: var(--neutral-300);
    font: 400 var(--p-size)/1.15 cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

main .select-field label {
    padding-left: .5rem;
}

main .select-field select {
    width: auto;
    field-sizing: content;
    padding: .35rem 1.125rem .25rem .25rem;
    border: 0;
    border-radius: .25rem;
    font-size: inherit;
    font-weight: 500;
    color: inherit;
    line-height: 1em;
}

main .select-field .select-chevron {
    right: .375rem;
    width: .625rem;
    height: .625rem;
}

@supports (appearance: base-select) and selector(::picker(select)) {
    main #review-sort::picker(select) {
        width: max(10rem, anchor-size(width));
        padding: .25rem;
        border-radius: .375rem;
        font-size: var(--p-size);
    }

    main #review-sort option {
        margin: 0;
        padding: .375rem .625rem .375rem 1.5rem;
        border-radius: .25rem;
    }

    main #review-sort option::checkmark {
        left: .5rem;
        font-size: .75rem;
    }
}

main .review-card {
    display: flex;
    flex-direction: column;
    gap: .75rem;
    padding: .875rem;
    border-radius: 1.25rem;
    background: var(--neutral-100);
}

main .review-card header {
    display: flex;
    align-items: center;
    gap: .75rem;
}


main .review-card header p {
    color: var(--neutral-900);
    font-size: var(--h3-size);
    text-wrap: balance;
}

main .review-card .avatar {
    flex: 0 0 2.5rem;
    width: 2.5rem;
    height: 2.5rem;
    padding: .5rem;
    border-radius: .75rem;
    background: var(--neutral-300);
    color: var(--neutral-700);
}

main .review-card .stars {
    margin-left: auto;
    align-self: flex-start;
}

main .review-card time {
    display: block;
    margin-top: .25rem;
    color: var(--neutral-600);
    font: 400 var(--p-size)/1.15 cal-sans-ui, sans-serif;
}

main .review-card .hr {
    background: var(--neutral-300);
}

main .review-card .review-content {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main .review-card h3 {
    text-wrap: wrap;
    color: var(--neutral-900);
    font: 500 var(--p-size)/1.15 cal-sans-ui, sans-serif;
}

main .review-card .review-content p {
    line-height: 1.4em;
}
</style>

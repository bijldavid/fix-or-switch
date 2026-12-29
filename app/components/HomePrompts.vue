<template>
    <section class="prompts">
        <h1>Waar kunnen we je mee helpen?</h1>
        <section v-for="card in cards" :key="card.situation" class="prompt" :class="card.theme">
            <AppImage :src="card.artwork" alt="" />
            <h2>{{ card.title }}<br>{{ card.secondLine }}</h2>
            <p>{{ card.description }}</p>
            <button type="button" class="search-trigger" :class="{ selected: selected === card.situation }"
                @click="$emit('search', card.situation)">
                <Icon name="tabler:search" aria-hidden="true" />
                {{ card.action }}
                <Icon name="tabler:chevron-right" aria-hidden="true" />
            </button>
        </section>
    </section>
</template>

<script setup>
defineProps({ selected: String })
defineEmits(['search'])
const cards = [
    {
        situation: 'optie0', theme: 'repair', artwork: '/images/erisietskapot.png',
        title: 'Er is iets', secondLine: 'kapot',
        description: 'Vind een reparateur of repareer het zelf.',
        action: 'Zoek je kapotte product',
    },
    {
        situation: 'optie1', theme: 'need', artwork: '/images/ikhebietsnodig.png',
        title: 'Ik heb', secondLine: 'iets nodig',
        description: 'Vergelijk lenen, huren en kopen.',
        action: 'Zoek wat je nodig hebt',
    },
]
</script>

<style scoped>
.prompts {
    display: grid;
    gap: .875rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--neutral-400);
}

h1 {
    font: 500 var(--h2-size)/1.2 cal-sans-ui, sans-serif;
}

.prompt {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    border-radius: 1.5rem;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

.repair {
    background: var(--blue) url('/images/blue-noise.webp') center / cover;
    color: var(--neutral-100);
}

.need {
    background: var(--yellow) url('/images/yellow-background.png') center / cover;
    color: #005627;
}

.prompt img {
    position: absolute;
    z-index: -1;
    pointer-events: none;
}

.repair img {
    top: 3%;
    right: 3%;
    height: 103%;
    max-width: 51%;
}

.need img {
    bottom: 0;
    right: 17.5%;
    height: 93%;
    max-width: 44%;
}

h2 {
    font: 700 1.375rem/1.125 cal-sans, sans-serif;
    color: inherit;
}

p {
    color: inherit;
    width: 46%;
    font: 500 var(--h3-size)/1.45 cal-sans-ui, sans-serif;
    text-wrap: balance;
    min-height: 2lh;
}

.repair p {
    color: var(--blue-accent);
}

.search-trigger {
    display: flex;
    align-items: center;
    gap: .75rem;
    min-height: 2.5rem;
    padding: .5rem 1.125rem;
    border-radius: 99rem;
    background: var(--neutral-100);
    color: var(--neutral-700);
    font: 400 var(--h2-size)/1.2 cal-sans-ui, sans-serif;
    margin-top: .25rem;
    text-align: left;
}

.search-trigger svg {
    flex: none;
    width: 1rem;
    height: 1rem;
    color: var(--neutral-900);
}

.search-trigger svg:last-child {
    margin-left: auto;
}

.search-trigger.selected {
    view-transition-name: search-field;
}

@media (max-width: 360px) {
    .prompt {
        padding-inline: 1rem;
    }

    .search-trigger {
        padding-inline: .75rem;
        gap: .5rem;
    }
}
</style>

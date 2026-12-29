<template>
    <div class="page-content">
        <main>
            <form id="situatie-form" @submit.prevent="showSuggestions">
                <fieldset>
                    <legend>Wat is je situatie?</legend>
                    <ChoicePills v-model="situatie" name="situatie" :options="situationLabels" />
                </fieldset>

                <template v-if="situatie === 'optie0'">
                    <SituationField id="merk" v-model="merk" label="Merk of model"
                        placeholder="Vul het merk of model in" :options="models" />
                    <SituationField id="stuk" v-model="stuk" label="Wat is er stuk?"
                        placeholder="Beschrijf wat er misgaat" :options="problems" />
                </template>

                <span class="hr"></span>

                <fieldset>
                    <legend>Hoe vaak heb je deze {{ product }} nodig?</legend>
                    <ChoicePills v-model="frequentie" name="frequentie" :options="frequencyLabels" />
                </fieldset>

                <span class="hr"></span>

                <SituationField id="overig" v-model="overig" label="Wat wil je nog meegeven?"
                    placeholder="Bijvoorbeeld je budget of wanneer je het nodig hebt" :options="extras" />
            </form>
        </main>

        <button type="submit" form="situatie-form" class="btn btn-primary" :class="{ 'btn-disabled': !canSubmit }"
            :disabled="!canSubmit">
            Bekijk mijn opties
        </button>
    </div>
</template>

<script setup>
import { sessionDataKeys } from '~/composables/useSessionStorage'
import { extraSuggestions, models, problems } from '~/data/situation-suggestions.js'

const { product, situationLabels } = useSelectedItem()
const situatie = useSessionStorage(sessionDataKeys.situation)
const frequentie = useSessionStorage(sessionDataKeys.frequency)
const merk = useSessionStorage(sessionDataKeys.brand)
const stuk = useSessionStorage(sessionDataKeys.damage)
const overig = useSessionStorage(sessionDataKeys.other)
const extras = computed(() => extraSuggestions(situatie.value))
const canSubmit = computed(() => situatie.value !== '' && frequentie.value !== '')

function showSuggestions() {
    if (canSubmit.value) return navigateTo('/suggesties')
}

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: 'Nieuwe sessie',
    selectedItemTicket: 'summary',
})
</script>

<style scoped>
legend {
    margin-bottom: 1rem;
}

.page-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
}

.hr {
    display: block;
    height: 1px;
    width: 100%;
    background-color: var(--neutral-400);
}

main {
    position: relative;
    flex: 1;
}

main form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding-bottom: 1.5rem;
}

/* Houd de suggesties boven de vaste knop bij het laatste veld. */
main form :deep(.text-suggestions) {
    scroll-margin-bottom: calc(var(--block-padding) + 3.25rem);
}

legend,
main form :deep(fieldset > label) {
    display: flex;
    align-items: center;
    width: 100%;
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
    line-height: 1.15em;
}

main form :deep(fieldset label span) {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--small-text);
    font-weight: 400;
    color: var(--neutral-600);
    margin-left: auto;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* BUTOON                                              */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

.btn {
    position: sticky;
    bottom: 0;
    left: 0;
    box-shadow: 0px -5px 20px rgba(0, 0, 0, 0.15);
}
</style>

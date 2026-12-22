<template>
    <div class="page-content">
        <main>
            <form id="situatie-form" @submit.prevent="showSuggestions">
                <fieldset>
                    <legend class="visually-hidden">Situatie</legend>
                    <label for="situatie">Wat is je situatie?</label>
                    <div class="select-field">
                        <select id="situatie" name="situatie" v-model="situatie" required>
                            <option value="" selected disabled hidden>Kies een situatie</option>
                            <option v-for="(label, value) in situationLabels" :key="value" :value="value">{{ label }}</option>
                        </select>
                        <Icon name="tabler:chevron-down" class="select-chevron" aria-hidden="true" />
                    </div>
                </fieldset>

                <template v-if="situatie === 'optie0'">
                    <SituationField id="merk" v-model="merk" label="Merk of model"
                        placeholder="Vul het merk of model in" :options="models" />
                    <SituationField id="stuk" v-model="stuk" label="Wat is er stuk?"
                        placeholder="Beschrijf wat er misgaat" :options="problems" />
                </template>

                <span class="hr"></span>

                <fieldset>
                    <legend class="visually-hidden">Frequentie</legend>
                    <label for="frequentie">Hoe vaak heb je jouw {{ product }} nodig?</label>
                    <div class="select-field">
                        <select id="frequentie" name="frequentie" v-model="frequentie" required>
                            <option value="" selected disabled hidden>Geef een tijdsindicatie</option>
                            <option v-for="(label, value) in frequencyLabels" :key="value" :value="value">{{ label }}</option>
                        </select>
                        <Icon name="tabler:chevron-down" class="select-chevron" aria-hidden="true" />
                    </div>
                </fieldset>

                <span class="hr"></span>

                <SituationField id="overig" v-model="overig" label="Overig"
                    placeholder="Geef extra informatie" :options="extras" />
            </form>
        </main>

        <button type="submit" form="situatie-form" class="btn btn-primary" :class="{ 'btn-disabled': !canSubmit }"
            :disabled="!canSubmit">
            Bekijk mijn mogelijkheden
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
@supports (appearance: base-select) and selector(::picker(select)) {
    .select-field option {
        padding-inline-start: 1.75rem;
    }

    .select-field option::checkmark {
        left: .625rem;
    }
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
    margin-bottom: var(--keyboard-space, 0px);
}

/* Houd de suggesties boven de vaste knop bij het laatste veld. */
main form :deep(.text-suggestions) {
    scroll-margin-bottom: calc(var(--block-padding) + 3.25rem);
}

main form :deep(fieldset label) {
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

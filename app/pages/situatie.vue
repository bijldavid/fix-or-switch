<template>
    <div class="page-content" data-ticket-page>
        <main>
            <form id="situatie-form" @submit.prevent="showSuggestions">
                <fieldset>
                    <legend class="visually-hidden">Situatie</legend>
                    <label for="situatie">Wat is je situatie?</label>
                    <div class="select-field">
                        <select id="situatie" name="situatie" v-model="situatie" required>
                            <option value="" selected disabled hidden>Kies een situatie</option>
                            <option value="optie0">Mijn boormachine is kapot</option>
                            <option value="optie1">Ik wil mijn huidige boormachine vervangen</option>
                            <option value="optie2">Ik heb nog geen boormachine</option>
                        </select>
                        <Icon name="tabler:chevron-down" class="select-chevron" aria-hidden="true" />
                    </div>
                </fieldset>

                <fieldset v-if="situatie === 'optie0'">
                    <legend class="visually-hidden">Merk</legend>
                    <label for="merk">Merk of model <span>Optioneel</span></label>
                    <textarea id="merk" name="merk" rows="3" placeholder="Bijv. Bosch EasyDrill"
                        v-model="merk"></textarea>
                </fieldset>

                <fieldset v-if="situatie === 'optie0'">
                    <legend class="visually-hidden">Stuk</legend>
                    <label for="stuk">Wat is er stuk? <span>Optioneel</span></label>
                    <textarea id="stuk" name="stuk" rows="3" placeholder="Bijv. Accu laadt niet op"
                        v-model="stuk"></textarea>
                </fieldset>

                <span class="hr"></span>

                <fieldset>
                    <legend class="visually-hidden">Frequentie</legend>
                    <label for="frequentie">Hoe vaak heb je de boormachine nodig?</label>
                    <div class="select-field">
                        <select id="frequentie" name="frequentie" v-model="frequentie" required>
                            <option value="" selected disabled hidden>Geef een tijdsindicatie</option>
                            <option value="optie0">Eenmalig</option>
                            <option value="optie1">Regelmatig</option>
                            <option value="optie2">Vaak</option>
                        </select>
                        <Icon name="tabler:chevron-down" class="select-chevron" aria-hidden="true" />
                    </div>
                </fieldset>

                <span class="hr"></span>

                <fieldset>
                    <legend class="visually-hidden">Overig</legend>
                    <label for="overig">Overig <span>Optioneel</span></label>
                    <textarea id="overig" name="overig" rows="3" placeholder="Geef extra informatie"
                        v-model="overig"></textarea>
                </fieldset>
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

const situatie = useSessionStorage(sessionDataKeys.situation)
const frequentie = useSessionStorage(sessionDataKeys.frequency)
const merk = useSessionStorage(sessionDataKeys.brand)
const stuk = useSessionStorage(sessionDataKeys.damage)
const overig = useSessionStorage(sessionDataKeys.other)
const canSubmit = computed(() => situatie.value !== '' && frequentie.value !== '')

function showSuggestions() {
    if (canSubmit.value) return navigateTo('/suggesties')
}

definePageMeta({
    layout: 'breadcrumbs',
    selectedItemTicket: 'summary',
    pageTransition: {
        mode: 'default',
    },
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
}

main form fieldset label {
    display: flex;
    align-items: center;
    width: 100%;
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
    line-height: 1.15em;
}

main form fieldset label span {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--small-text);
    font-weight: 400;
    color: var(--neutral-600);
    margin-left: auto;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* TEXT AREA                                           */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main fieldset textarea {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--h3-size);
    font-weight: 400;
    line-height: 1.5em;

    display: block;
    width: 100%;
    min-height: 6rem;
    margin-top: .5rem;
    padding: .875rem;
    border-radius: .875rem;
    background: var(--neutral-400);
    color: var(--neutral-900);
    resize: vertical;
}

@supports (-webkit-touch-callout: none) {
    main fieldset textarea {
        font-size: 16px;
    }
}

main fieldset textarea::placeholder {
    font-size: var(--h3-size);
}

main fieldset textarea::placeholder {
    color: var(--neutral-700);
}

/* main fieldset textarea:focus-visible {
    outline: 2px dashed var(--blue);
    outline-offset: 2px;
}

main fieldset .select-field select:open {
    outline: 2px dashed var(--blue);
    outline-offset: 2px;
} */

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

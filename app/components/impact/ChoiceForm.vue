<template>
    <form class="choice-form" novalidate @submit.prevent="save">
        <ProductTicket v-if="session" :item="session.item" subtitle="Vanuit een eerdere sessie"
            :details="sessionDetails" />
        <ImpactProductPicker v-else v-model="term" v-model:searching="searching" :history="history" />

        <template v-if="!searching">
            <fieldset class="outcomes">
                <legend>Welke keuze heb je gemaakt?</legend>
                <p v-if="session && !initial">Je laatst bekeken optie is alvast ingevuld. Pas die aan als je iets anders hebt gedaan.</p>
                <p v-else>Leg je keuze vast en krijg meer inzicht in jouw consumptiegedrag.</p>
                <div class="cards">
                    <label v-for="option in options" :key="option.id" class="radio-card shadow"
                        :class="{ 'white-card': outcome !== option.id }">
                        <ClearableRadio v-model="outcome" name="outcome" :value="option.id" data-press-label />
                        <Icon :name="option.icon" class="icon" aria-hidden="true" />
                        {{ option.label }}
                    </label>
                </div>
            </fieldset>

            <fieldset class="extra">
                <legend>Extra informatie <span>Optioneel</span></legend>

                <div>
                    <label for="choice-brand">Merk of model</label>
                    <SuggestedTextarea id="choice-brand" v-model="brand" :options="brandOptions" compact
                        placeholder="Vul het merk of model in" />
                </div>

                <div>
                    <label for="choice-date">Datum</label>
                    <DateField id="choice-date" v-model="date" name="date" />
                </div>

                <template v-if="hasTransaction">
                    <div>
                        <label for="amount">Wat heb je betaald?</label>
                        <div class="select-field amount">
                            <span aria-hidden="true">€</span>
                            <input id="amount" v-model="amount" type="text" inputmode="decimal" name="amount"
                                placeholder="0,00" :aria-invalid="invalidAmount" aria-describedby="amount-hint">
                        </div>
                        <p id="amount-hint" :class="{ 'visually-hidden': !invalidAmount }">
                            Vul een bedrag in euro’s in, bijvoorbeeld 12,50.
                        </p>
                    </div>

                    <div>
                        <label for="provider">Waar heb je dit gedaan?</label>
                        <div class="select-field">
                            <input id="provider" v-model="provider" type="text" name="provider"
                                :placeholder="outcome === 'zelf-repareren' ? 'Bijvoorbeeld thuis' : 'Naam van de aanbieder'">
                        </div>
                    </div>
                </template>
            </fieldset>

            <button type="submit" class="btn btn-primary" :class="{ 'btn-disabled': !canSave }" :disabled="!canSave">
                Keuze opslaan
            </button>
            <template v-if="initial">
                <button type="button" class="remove" @click="confirmation.showModal()">
                    <Icon name="tabler:trash" aria-hidden="true" />
                    Keuze verwijderen
                </button>
                <dialog ref="confirmation" class="white-card shadow" aria-labelledby="remove-title">
                    <h2 id="remove-title">Keuze voor {{ initial.term }} verwijderen?</h2>
                    <p>Je kunt dit niet ongedaan maken.</p>
                    <div>
                        <button type="button" class="btn" @click="confirmation.close()">Annuleren</button>
                        <button type="button" class="btn" @click="remove">Verwijderen</button>
                    </div>
                </dialog>
            </template>
        </template>
    </form>
</template>

<script setup>
import { impactById } from '~/data/impact.js'
import { modelSuggestions } from '~/data/product-models.js'

const props = defineProps({
    initial: { type: Object, default: null },
    session: { type: Object, default: null },
    history: { type: Array, required: true },
})
const emit = defineEmits(['save', 'remove'])

const sessionDetails = computed(() => {
    const { visitedAt, label, provider } = props.session
    return [
        { label: 'Datum:', value: visitedAt ? new Date(visitedAt).toLocaleDateString('nl-NL') : 'Onbekend' },
        { label: 'Bekeken:', value: `${label} • ${provider.name}` },
    ]
})

const options = ['laten-repareren', 'lenen-huren', 'zelf-repareren', 'tweedehands', 'nieuw', 'niet-gekocht']
    .map(id => impactById[id])
const searching = ref(false)
const confirmation = ref(null)
const term = ref(props.initial?.term ?? props.session?.term ?? '')
const outcome = ref(props.initial?.outcome ?? props.session?.flow ?? '')
const brand = ref(props.initial?.brand ?? props.session?.brand ?? '')
const hasPrefilledBrand = ref(Boolean(props.session && brand.value.trim()))
const brandOptions = computed(() => hasPrefilledBrand.value ? [] : modelSuggestions(term.value))
const date = ref(props.initial?.date ?? (props.session ? new Date().toLocaleDateString('sv-SE') : ''))
const amount = ref(props.initial?.paidCents == null ? '' : (props.initial.paidCents / 100).toFixed(2).replace('.', ','))
const provider = ref(props.initial?.provider ?? props.session?.provider.name ?? '')
const hasTransaction = computed(() => outcome.value !== 'niet-gekocht')

watch(brand, value => {
    if (!value.trim()) hasPrefilledBrand.value = false
})

watch(term, (_, previous) => {
    if (previous) brand.value = ''
})

// Een bekeken aanbieder hoort alleen bij de bijbehorende oplossingsrichting.
watch(outcome, (choice, previous) => {
    if (previous || props.session) {
        provider.value = choice === props.session?.flow ? props.session.provider.name : ''
    }
    if (!hasTransaction.value) amount.value = ''
})

const paidCents = computed(() => {
    const input = amount.value.trim()
    if (!hasTransaction.value || !input) return null
    if (!/^\d+([,.]\d{1,2})?$/.test(input)) return NaN
    const [euros, cents = ''] = input.split(/[,.]/)
    return Number(euros + cents.padEnd(2, '0'))
})
const invalidAmount = computed(() => paidCents.value !== null && !Number.isSafeInteger(paidCents.value))
const canSave = computed(() => Boolean(term.value && outcome.value && !searching.value && !invalidAmount.value))

function save() {
    if (!canSave.value) return
    emit('save', {
        term: term.value,
        outcome: outcome.value,
        brand: brand.value.trim(),
        date: date.value,
        paidCents: paidCents.value,
        provider: hasTransaction.value ? provider.value.trim() : '',
    })
}

function remove() {
    confirmation.value.close()
    emit('remove')
}
</script>

<style scoped>
.choice-form {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 1.25rem;
}

@media (prefers-reduced-motion: no-preference) {
    .product-picker ~ * {
        animation: page-fade .2s ease-out;
    }
}

fieldset {
    min-width: 0;
}

legend,
.extra label {
    font: 500 var(--h2-size)/1.15 cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

.outcomes {
    margin-top: .5rem;
}

.outcomes p {
    line-height: 1.4;
    margin-block: .5rem 1rem;
}

.cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .5rem;
}

.radio-card {
    position: relative;
    flex-direction: column;
    gap: .625rem;
    padding: .875rem;
    line-height: 1.15;
}

.radio-card input {
    position: absolute;
    top: .875rem;
    right: .875rem;
}

.extra {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.extra legend {
    display: flex;
    width: 100%;
    align-items: baseline;
    justify-content: space-between;
    border-top: 1px solid var(--neutral-400);
    padding-top: 1.25rem;
    margin-bottom: 1.5rem;
}

.extra legend span {
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    color: var(--neutral-600);
}

.extra label {
    font-size: var(--h3-size);
}

.date-field {
    margin-top: .5rem;
}

.select-field input:focus-visible {
    outline: 2px solid var(--blue);
}

.select-field input::placeholder {
    color: var(--neutral-600);
    font-size: var(--h3-size);
}

.amount span {
    position: absolute;
    left: .875rem;
    top: 50%;
    translate: 0 -50%;
    font: 400 var(--h3-size) cal-sans-ui, sans-serif;
    color: var(--neutral-700);
    pointer-events: none;
}

.amount input[type="text"] {
    padding-left: 1.75rem;
}

#amount-hint:not(.visually-hidden) {
    margin-top: .5rem;
    color: var(--neutral-700);
}

@supports (-webkit-touch-callout: none) {
    .extra .select-field input[type="text"] {
        font-size: max(1rem, 16px);
    }
}

.btn-primary {
    margin-top: auto;
}

.remove {
    align-self: center;
    display: flex;
    align-items: center;
    gap: .5rem;
    padding: .5rem;
    color: var(--neutral-700);
    font: 400 var(--h3-size) cal-sans-ui, sans-serif;
}

dialog {
    margin: auto;
    width: min(20rem, 90vw);
    padding: 1.25rem;
    border: 0;
    border-radius: 1.25rem;
    background: var(--neutral-100);
}

dialog::backdrop {
    background: rgb(49 39 28 / 35%);
}

dialog p {
    margin-block: .5rem 1.25rem;
    color: var(--neutral-700);
}

dialog div {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: .5rem;
}

dialog .btn {
    text-align: center;
    color: var(--neutral-900);
    background: var(--neutral-300);
}

dialog .btn:last-child {
    background: var(--neutral-900);
    color: var(--neutral-100);
}
</style>

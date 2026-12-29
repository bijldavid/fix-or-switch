<template>
    <form class="choice-form" novalidate @submit.prevent="save">
        <ProductTicket :item="item" :subtitle="session ? 'Vanuit een eerdere sessie' : undefined"
            :details="sessionDetails" :edit-label="editProduct ? 'Ander product kiezen' : ''"
            @edit="$emit('edit-product')" />

        <fieldset class="outcomes">
            <legend>Wat heb je uiteindelijk gedaan?</legend>
            <p v-if="session && !initial">Je laatst bekeken optie is alvast ingevuld. Pas die aan als je iets anders hebt gedaan.</p>
            <div class="cards">
                <label v-for="option in options" :key="option.id" class="radio-card shadow"
                    :class="{ 'white-card': outcome !== option.id }">
                    <ClearableRadio v-model="outcome" name="outcome" :value="option.id" data-press-label />
                    <Icon :name="option.icon" class="icon" aria-hidden="true" />
                    {{ option.label }}
                </label>
            </div>
        </fieldset>

        <div v-if="hasTransaction">
            <label for="amount" class="amount-label">
                Wat heb je betaald?
                <span class="optional">Optioneel</span>
            </label>
            <div class="select-field amount">
                <span aria-hidden="true">€</span>
                <input id="amount" v-model="amount" type="text" inputmode="decimal" name="amount"
                    placeholder="Bedrag in euro’s" :aria-invalid="invalidAmount"
                    :aria-describedby="invalidAmount ? 'amount-hint' : undefined">
            </div>
            <p v-if="invalidAmount" id="amount-hint">
                Vul een bedrag in zoals 12,50 of laat het veld leeg.
            </p>
        </div>

        <div v-if="hasTransaction" class="extra white-card shadow">
            <button type="button" class="extra-toggle" :aria-expanded="expanded" :aria-controls="panelId"
                @click="expanded = !expanded">
                Extra informatie
                <span class="optional">Optioneel</span>
                <Icon name="tabler:chevron-down" aria-hidden="true" />
            </button>
            <div :id="panelId" class="extra-panel" :inert="!expanded">
                <div class="extra-fields">
                    <div>
                        <label for="choice-brand">Merk of model</label>
                        <SuggestedTextarea id="choice-brand" v-model="brand" :options="brandOptions"
                            placeholder="Vul het merk of model in" />
                    </div>
                    <div>
                        <label for="choice-date">Datum</label>
                        <DateField id="choice-date" v-model="date" name="date" />
                    </div>
                    <div>
                        <label for="provider">Waar heb je dit gedaan?</label>
                        <div class="select-field">
                            <input id="provider" v-model="provider" type="text" name="provider"
                                :placeholder="outcome === 'zelf-repareren' ? 'Bijvoorbeeld thuis' : 'Naam van de aanbieder'">
                        </div>
                    </div>
                </div>
            </div>
        </div>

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
    </form>
</template>

<script setup>
import { impactById } from '~/data/impact.js'
import { modelSuggestions } from '~/data/product-models.js'
import { findItem } from '~/data/search-items.js'
import { parsePaidCents } from '~/utils/choice-form.js'

const props = defineProps({
    item: { type: Object, required: true },
    initial: { type: Object, default: null },
    session: { type: Object, default: null },
    editProduct: Boolean,
})
const emit = defineEmits(['save', 'remove', 'edit-product'])

const sessionDetails = computed(() => {
    if (!props.session) return []
    const { visitedAt, label, provider } = props.session
    return [
        { label: 'Datum:', value: visitedAt ? new Date(visitedAt).toLocaleDateString('nl-NL') : 'Onbekend' },
        { label: 'Bekeken:', value: `${label} • ${provider.name}` },
    ]
})

const options = ['laten-repareren', 'lenen-huren', 'zelf-repareren', 'tweedehands', 'nieuw', 'niet-gekocht']
    .map(id => impactById[id])
const panelId = useId()
const expanded = ref(false)
const confirmation = ref(null)
const outcome = ref(props.initial?.outcome ?? props.session?.flow ?? '')
const changedProduct = props.initial && props.initial.term !== props.item.term
const brand = ref(changedProduct ? '' : props.initial?.brand ?? props.session?.brand ?? '')
const hasPrefilledBrand = ref(Boolean(props.session && brand.value.trim()))
const brandOptions = computed(() => hasPrefilledBrand.value ? [] : modelSuggestions(props.item.term))
const date = ref(props.initial?.date ?? (props.session ? new Date().toLocaleDateString('sv-SE') : ''))
const amount = ref(props.initial?.paidCents == null ? '' : (props.initial.paidCents / 100).toFixed(2).replace('.', ','))
const hasTransaction = computed(() => outcome.value !== 'niet-gekocht')
const sessionProvider = computed(() => outcome.value === props.session?.flow ? props.session.provider.name : '')
const provider = ref(props.initial?.provider ?? sessionProvider.value)

watch(brand, value => {
    if (!value.trim()) hasPrefilledBrand.value = false
})

// Een bekeken aanbieder hoort alleen bij de bijbehorende oplossingsrichting.
watch(outcome, (_, previous) => {
    if (previous || props.session) provider.value = sessionProvider.value
    if (!hasTransaction.value) amount.value = ''
})

const paidCents = computed(() => hasTransaction.value ? parsePaidCents(amount.value) : null)
const invalidAmount = computed(() => Number.isNaN(paidCents.value))
const canSave = computed(() => Boolean(findItem(props.item.term)) &&
    options.some(option => option.id === outcome.value) && !invalidAmount.value)

function save() {
    if (!canSave.value) return
    emit('save', {
        term: props.item.term,
        outcome: outcome.value,
        brand: hasTransaction.value ? brand.value.trim() : '',
        date: hasTransaction.value ? date.value : '',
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
    gap: 1.5rem;
}

fieldset {
    min-width: 0;
}

legend,
.amount-label,
.extra-toggle,
.extra-fields label {
    font: 500 var(--h2-size)/1.15 cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

.outcomes p {
    line-height: 1.4;
    margin-top: .5rem;
}

.cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .5rem;
    margin-top: .875rem;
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

.amount-label,
.extra-toggle {
    display: flex;
    align-items: center;
    gap: .5rem;
}

.optional {
    margin-left: auto;
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    color: var(--neutral-600);
}

.extra {
    --extra-padding: 1.5rem;
    background: var(--neutral-100);
    border-radius: 1.25rem;
}

.extra-toggle {
    width: 100%;
    padding: var(--extra-padding);
    border-radius: inherit;
}

.extra-toggle svg {
    width: 1rem;
    height: 1rem;
}

.extra-toggle[aria-expanded="true"] svg {
    rotate: 180deg;
}

.extra-panel {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
}

.extra-toggle[aria-expanded="true"] + .extra-panel {
    grid-template-rows: 1fr;
    opacity: 1;
}

.extra-fields {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    min-height: 0;
    overflow: hidden;
    padding-inline: var(--extra-padding);
}

.extra-fields > div:first-child {
    border-top: 1px solid var(--neutral-300);
    padding-top: var(--extra-padding);
}

.extra-fields > div:last-child {
    padding-bottom: var(--extra-padding);
}

.extra-fields :deep(textarea),
.extra-fields input[type="text"],
.extra-fields .date-field {
    background: var(--neutral-200);
    border-color: var(--neutral-300);
}

@media (prefers-reduced-motion: no-preference) {
    .extra-panel {
        transition: grid-template-rows .25s var(--page-slide-easing), opacity .2s ease;
    }

    .extra-toggle svg {
        transition: rotate .25s var(--page-slide-easing);
    }
}

.date-field {
    margin-top: .5rem;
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

#amount-hint {
    margin-top: .5rem;
    color: var(--neutral-700);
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

<template>
    <section>
        <header>
            <h2>{{ entries.length ? headings[metric] : headings.choices }}</h2>
            <p role="status">
                <Transition name="confirmation" appear>
                    <span v-if="confirmation">
                        <Icon name="tabler:circle-check" aria-hidden="true" />
                        {{ confirmation }}
                    </span>
                </Transition>
            </p>
        </header>
        <SessionSkeleton v-if="!entries.length">Hier verschijnen je keuzes zodra je er een vastlegt.</SessionSkeleton>
        <ul v-else id="impact-choices" class="session-list">
            <li v-for="{ choice, environment, money, access, reason } in visibleEntries" :key="choice.id">
                <SessionCard :item="findItem(choice.term)" :to="editChoiceRoute(choice)">
                    <template #detail>
                        <template v-if="metric === 'choices'">
                            <time v-if="choice.date" :datetime="choice.date">{{ formatDate(choice.date) }}</time>
                        </template>
                        <strong v-else-if="metric === 'environment' && environment">
                            {{ formatEstimatedCO2(environment.kg) }}
                        </strong>
                        <template v-else-if="metric === 'money' && access">
                            <span v-if="access.spentCents === null">Geen bedrag ingevuld</span>
                            <strong v-else>{{ formatEuros(access.spentCents) }} <span class="paid">betaald</span></strong>
                        </template>
                        <strong v-else-if="metric === 'money' && money"
                            :class="{ gain: money.savedCents > 0, loss: money.savedCents < 0 }">
                            {{ formatDifference(money.savedCents) }}
                        </strong>
                        <span v-else>Telt niet mee</span>
                    </template>
                    <span class="visually-hidden">Keuze aanpassen. </span>
                    <template v-if="metric === 'choices'">
                        <span class="swatch" :style="{ background: impactById[choice.outcome].color }"></span>
                        {{ impactById[choice.outcome].label }}
                    </template>
                    <span v-else-if="metric === 'environment' && environment" class="calculation">
                        {{ environment.percent }}% van {{ formatCO2(environment.newKg) }}
                    </span>
                    <span v-else-if="metric === 'money' && access" class="calculation">
                        {{ impactById[choice.outcome].recordedLabel }}
                    </span>
                    <span v-else-if="metric === 'money' && money" class="calculation">
                        Betaald {{ shortPrice(money.spentCents) }} · Nieuw ca. {{ shortPrice(money.newCents) }}
                    </span>
                    <template v-else>{{ reason }}</template>
                    <template #action>
                        <Icon name="tabler:pencil" class="edit" aria-hidden="true" />
                    </template>
                </SessionCard>
            </li>
        </ul>
        <button v-if="entries.length > limit" type="button" aria-controls="impact-choices"
            :aria-expanded="expanded" @click="expanded = !expanded">
            {{ expanded ? 'Minder tonen' : 'Meer tonen' }}
            <Icon :name="expanded ? 'tabler:chevron-up' : 'tabler:chevron-down'" aria-hidden="true" />
        </button>
    </section>
</template>

<script setup>
import { formatCO2, formatEstimatedCO2, formatDifference, formatEuros, impactById, shortPrice } from '~/data/impact.js'
import { findItem } from '~/data/search-items.js'
import { editChoiceRoute } from '~/utils/navigation.js'

const props = defineProps({
    entries: { type: Array, required: true },
    metric: { type: String, required: true },
    confirmation: String,
})

const headings = {
    choices: 'Vastgelegde keuzes',
    environment: 'Geschatte klimaatimpact per keuze',
    money: 'Financieel overzicht per keuze',
}
const limit = 5
const expanded = ref(false)
const visibleEntries = computed(() => expanded.value ? props.entries : props.entries.slice(0, limit))
const dateFormat = new Intl.DateTimeFormat('nl-NL', { dateStyle: 'short' })

function formatDate(date) {
    return dateFormat.format(new Date(`${date}T00:00:00`))
}
</script>

<style scoped>
header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: .375rem;
    margin-bottom: .875rem;
}

header span {
    display: flex;
    align-items: center;
    gap: .25rem;
    color: var(--green);
    font-weight: 500;
}

.confirmation-enter-active,
.confirmation-leave-active {
    transition: opacity .2s ease;
}

.confirmation-enter-from,
.confirmation-leave-to {
    opacity: 0;
}

strong {
    color: var(--neutral-900);
    font-weight: 500;
    background: var(--neutral-200);
    padding: .1rem .3rem;
    border-radius: 3px;
}

.gain {
    color: var(--green);
}

.loss {
    color: var(--red);
}

.paid {
    font-weight: 400;
    color: var(--neutral-700);
}

.calculation {
    color: var(--neutral-600);
}

button {
    display: flex;
    align-items: center;
    gap: .25rem;
    margin: .5rem auto 0;
    padding: .875rem;
    font: 500 var(--p-size) cal-sans-ui, sans-serif;
    color: var(--neutral-600);
}

.edit {
    flex: none;
    align-self: flex-start;
    width: .875rem;
    height: .875rem;
    margin-left: .25rem;
    color: var(--neutral-900);
}

.swatch {
    display: inline-block;
    width: .5rem;
    height: .5rem;
    margin-right: .25rem;
    border-radius: 2px;
}
</style>

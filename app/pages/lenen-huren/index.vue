<template>
    <main :class="{ choosing: !method }">
        <section class="intro">
            <div>
                <h2>Een {{ product }} lenen</h2>
                <p class="label duurzaam">Duurzaam</p>
            </div>
            <p>Heb je de {{ product }} maar even nodig? Dan kan lenen duurzamer zijn dan kopen.</p>
        </section>

        <span class="hr" aria-hidden="true"></span>

        <fieldset class="lend-method">
            <legend>Hoe wil je een {{ product }} lenen?</legend>
            <div class="methods">
                <label for="lend-message" class="radio-card shadow" :class="{ 'white-card': method !== 'message' }">
                    <ClearableRadio id="lend-message" v-model="method" name="method" value="message" />
                    <Icon name="tabler:users" class="icon" aria-hidden="true" />
                    <span class="method-title">Bericht versturen</span>
                    <span class="radio-description">Vraag het aan vrienden, familie of buren</span>
                </label>

                <label for="lend-search" class="radio-card shadow" :class="{ 'white-card': method !== 'search' }">
                    <ClearableRadio id="lend-search" v-model="method" name="method" value="search" />
                    <Icon name="tabler:building-store" class="icon" aria-hidden="true" />
                    <span class="method-title">Zelf op zoek gaan</span>
                    <span class="radio-description">Bekijk het aanbod bij jou in de buurt</span>
                </label>
            </div>
        </fieldset>

        <span v-if="method" class="hr" aria-hidden="true"></span>

        <section v-if="method === 'message'" class="message white-card shadow">
            <header>
                <h2>Vraag het aan je omgeving</h2>
                <p>Maak een bericht dat je direct kunt delen.</p>
            </header>

            <div class="field">
                <label for="lend-when">Wanneer heb je hem nodig?</label>
                <input id="lend-when" v-model="when" type="text" name="when" placeholder="Bijv. dit weekend">
            </div>

            <div class="field">
                <label for="lend-purpose">Waarvoor heb je hem nodig?</label>
                <input id="lend-purpose" v-model="purpose" type="text" name="purpose"
                    placeholder="Bijv. een kast ophangen">
            </div>

            <section class="preview">
                <header>
                    <Icon name="tabler:message" class="icon" aria-hidden="true" />
                    <h3>Voorbeeldbericht</h3>
                    <button v-if="canShare" type="button" aria-label="Bericht kopiëren" @click="copyMessage">
                        <Icon :name="copied ? 'tabler:check' : 'tabler:copy'" class="icon" aria-hidden="true" />
                    </button>
                </header>
                <p>{{ message }}</p>
            </section>

            <button type="button" class="btn btn-primary share" @click="shareMessage">
                {{ canShare ? 'Bericht delen' : 'Bericht kopiëren' }}
                <Icon :name="canShare ? 'tabler:share' : copied ? 'tabler:check' : 'tabler:copy'"
                    class="icon" aria-hidden="true" />
            </button>
            <p v-if="feedback" role="status">{{ feedback }}</p>
        </section>

        <div v-else-if="method === 'search'" class="lend-search">
            <div class="field">
                <label for="lend-date">Wanneer heb je de {{ product }} nodig? <span>Optioneel</span></label>
                <div class="date-field">
                    <input id="lend-date" v-model="startDate" type="date" name="startDate"
                        @click="$event.currentTarget.showPicker?.()">
                    <span class="date-display" aria-hidden="true">
                        <span v-if="startDate">{{ formattedDate }}</span>
                        <span v-else class="placeholder">Kies een datum</span>
                        <Icon name="tabler:calendar" class="icon" />
                    </span>
                </div>
            </div>

            <fieldset>
                <legend>Hoe lang wil je hem lenen? <span>Optioneel</span></legend>
                <div class="durations">
                    <label v-for="option in durations" :key="option.value" :for="`duration-${option.value}`"
                        class="shadow" :class="{ 'white-card': duration !== option.value }">
                        <ClearableRadio :id="`duration-${option.value}`" v-model="duration" name="duration"
                            class="visually-hidden" :value="option.value" />
                        {{ option.label }}
                    </label>
                </div>
            </fieldset>
        </div>

        <footer class="actions">
            <button v-if="method !== 'message'" type="button" class="btn btn-primary"
                :class="{ 'btn-disabled': !canSearch }" :disabled="!canSearch" @click="showOffers">
                Bekijk mijn mogelijkheden
            </button>
            <p v-if="noOffers" role="status">Er zijn nog geen uitleenpunten beschikbaar.</p>
            <button type="button" class="btn btn-secondary" @click="navigateBack">
                Bekijk andere opties
            </button>
        </footer>
    </main>
</template>

<script setup>
import { lendingFlow } from '~/data/provider-flows.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: lendingFlow.title,
    parentPage: 'suggesties',
    selectedItemTicket: 'details',
})

const { product } = useSelectedItem()
const navigateBack = usePreviousStep()
const method = useSessionStorage(sessionDataKeys.lendingMethod)
const startDate = useSessionStorage(sessionDataKeys.lendingDate)
const dateFormat = new Intl.DateTimeFormat('nl-NL', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
})
const formattedDate = computed(() => startDate.value
    ? dateFormat.format(new Date(`${startDate.value}T00:00:00`))
    : '')
const duration = useSessionStorage(sessionDataKeys.lendingDuration)
const durations = [
    { value: 'day', label: 'Een dag' },
    { value: 'weekend', label: 'Een weekend' },
    { value: 'week', label: 'Een week' },
    { value: 'longer', label: 'Langer' },
]

const canSearch = computed(() => method.value === 'search')
const noOffers = ref(false)
watch([method, startDate, duration], () => { noOffers.value = false })

function showOffers() {
    if (!lendingFlow.providers.length) {
        noOffers.value = true
        return
    }
    return navigateTo(lendingFlow.overviewPath)
}

const when = ref('')
const purpose = ref('')
const message = computed(() => {
    const period = when.value.trim()
    const task = purpose.value.trim().replace(/\.+$/, '')
    const request = `Hey! Heeft iemand toevallig een ${product} die ik ${period ? period + ' ' : ''}mag lenen?`
    return task ? `${request} Ik wil graag ${task}.` : request
})

const canShare = ref(false)
const feedback = ref('')
const copied = ref(false)
let copyTimer

onMounted(() => { canShare.value = typeof navigator.share === 'function' })
onUnmounted(() => clearTimeout(copyTimer))
watch([method, message], resetFeedback)

function resetFeedback() {
    clearTimeout(copyTimer)
    copied.value = false
    feedback.value = ''
}

async function copyMessage() {
    const text = message.value
    try {
        await navigator.clipboard.writeText(text)
        if (message.value !== text || method.value !== 'message') return

        feedback.value = 'Bericht gekopieerd. Plak het in je chat om het te versturen.'
        copied.value = true
        clearTimeout(copyTimer)
        copyTimer = setTimeout(resetFeedback, 3000)
    } catch {
        if (message.value !== text || method.value !== 'message') return
        resetFeedback()
        feedback.value = 'Kopiëren lukt niet. Selecteer de tekst om hem zelf te kopiëren.'
    }
}

async function shareMessage() {
    if (!canShare.value) return copyMessage()
    resetFeedback()
    const text = message.value
    try {
        await navigator.share({ text })
    } catch (error) {
        if (message.value !== text || method.value !== 'message') return
        if (error.name !== 'AbortError') feedback.value = 'Delen lukt niet. Je kunt het bericht wel kopiëren.'
    }
}
</script>

<style scoped>
main {
    flex: 1 0 auto;
    margin-bottom: calc(-1 * var(--block-padding));
}

main > * + * {
    margin-top: 2rem;
}

main .actions {
    display: grid;
    gap: .875rem;
}

/* Keep the actions in normal flow when switching between message and search. */
main.choosing {
    display: flex;
    flex-direction: column;
}

main.choosing .actions {
    margin-top: auto;
    padding-top: 2rem;
}

.hr {
    display: block;
    height: 1px;
    width: 100%;
    background: var(--neutral-400);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* INTRO                                               */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .intro {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main .intro>div {
    display: flex;
    gap: .5rem;
    align-items: center;
}

main .intro>div .label {
    white-space: nowrap;
    text-transform: uppercase;
    letter-spacing: .05em;
    font-size: .5rem;
    padding: .2rem .5rem;
    padding-top: calc(.2rem + 2px);
    border-radius: 5px;
}

.duurzaam {
    background: var(--pastel-green);
    color: var(--neutral-900);
}

main .intro>p {
    line-height: 1.4em;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* METHODES                                            */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .lend-method {
    display: flex;
    flex-direction: column;
}

main .lend-method legend {
    font-family: cal-sans-ui, sans-serif;
    font-weight: 500;
    font-size: var(--h2-size);
    margin-bottom: 1rem;
}

main .lend-method .methods {
    display: grid;
    grid-template-columns: 1fr 1fr;
    /* Keep the second icon on a whole pixel on odd-width screens. */
    grid-template-columns: round(down, calc(50% - .25rem), 1px) 1fr;
    gap: .5rem;
}

main .lend-method .methods label {
    position: relative;
    flex-direction: column;
    gap: .25rem;
    padding: .875rem;
}

main .lend-method .methods label input[type="radio"] {
    position: absolute;
    top: .875rem;
    right: .875rem;
}

main .lend-method .methods label .method-title {
    margin-top: .5rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* BERICHT VERSTUREN                                   */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .message {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    background: var(--neutral-100);
    padding: 1.5rem;
    border-radius: 1.25rem;
}

main .message>header {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--neutral-300);
}

main .message .field {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main .field label,
main .lend-search legend {
    font: 500 var(--h2-size) cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

main .message .field input {
    width: 100%;
    padding: .875rem;
    border-radius: .875rem;
    background: var(--neutral-200);
    color: var(--neutral-900);
    font: 400 var(--h3-size) cal-sans-ui, sans-serif;
    border: 1px solid var(--neutral-300);
}

main .message .field input::placeholder {
    color: var(--neutral-600);
    font-size: var(--h3-size);
}

main .message .preview {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    background: var(--neutral-200);
    padding: .875rem;
    border-radius: .875rem;
    color: var(--neutral-900);
}

main .message .preview header {
    display: flex;
    align-items: center;
    gap: .5rem;
}

main .message .preview header>.icon {
    width: 1.25rem;
    height: 1.25rem;
}

main .message .preview h3 {
    margin-right: auto;
}

main .message .preview button {
    display: grid;
    place-items: center;
    width: 2.5rem;
    height: 2.5rem;
    margin: -.625rem -.625rem -.625rem 0;
}

main .message .preview button .icon {
    width: 1.125rem;
    height: 1.125rem;
    color: var(--neutral-600);
}

main .message .preview p {
    color: var(--neutral-700);
    line-height: 1.4em;
}

.share {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.share::after {
    content: none;
}

.share .icon {
    width: 1rem;
    height: 1rem;
}

p[role="status"] {
    color: var(--neutral-700);
    line-height: 1.4;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* ZELF OP ZOEK GAAN                                   */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .lend-search {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

main .lend-search .field {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main .lend-search .field label,
main .lend-search legend {
    display: flex;
    align-items: center;
    width: 100%;
    gap: .5rem;
    line-height: 1.15em;
}

main .lend-search .field label span,
main .lend-search legend span {
    margin-left: auto;
    font-size: var(--small-text);
    font-weight: 400;
    color: var(--neutral-600);
}

main .date-field {
    position: relative;
    background: var(--neutral-300);
    border: 1px solid var(--neutral-400);
    border-radius: .875rem;
    font: 400 var(--h3-size) cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

main .date-field input {
    display: block;
    width: 100%;
    padding: .75rem .875rem;
    border: 0;
    border-radius: inherit;
    background: transparent;
    font: inherit;
    color: inherit;
    cursor: pointer;
}

@supports (-webkit-touch-callout: none) {

    main .message .field input,
    main .date-field input {
        font-size: max(1rem, 16px);
    }
}

main .date-display {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-inline: .875rem;
    border-radius: inherit;
    background: inherit;
    pointer-events: none;
    text-transform: capitalize;
}

/* Keep the native date editor available for keyboard input. */
main .date-field input:focus-visible+.date-display {
    display: none;
}

main .date-display .placeholder {
    color: var(--neutral-600);
    text-transform: none;
}

main .date-display .icon {
    width: 1rem;
    height: 1rem;
}

main .lend-search legend {
    margin-bottom: 1rem;
}

main .durations {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem;
}

main .durations label {
    display: grid;
    place-items: center;
    padding: .75rem;
    border-radius: .875rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    cursor: pointer;
}

main .durations label:has(input:checked) {
    background: var(--blue);
    color: var(--neutral-100);
}

main .durations label:has(input:focus-visible) {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
}

@media (max-width: 23rem) {
    main .durations {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>

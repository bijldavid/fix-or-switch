<template>
    <main>
        <section class="ticket shadow">
            <div class="ticket-upper">
                <Icon name="tabler:hammer-drill" class="icon" />
                <div>
                    <h2>Boormachine</h2>
                    <p>Geselecteerd item</p>
                </div>
                <button type="button" @click="navigateBack">
                    <Icon name="tabler:pencil" class="edit" />
                </button>
            </div>
            <span class="hr"></span>
            <ul class="ticket-lower">
                <li v-for="detail in ticketDetails" :key="detail.label">
                    <p>{{ detail.label }}</p>
                    <p :class="{ empty: detail.value === 'Onbekend' }">{{ detail.value }}</p>
                </li>
            </ul>
        </section>

        <section class="suggestions" :aria-busy="isLoading">
            <div class="suggestion-heading">
                <DataScanner v-if="isLoading" />
                <h2 :class="{ thinking: isLoading }" aria-live="polite" aria-atomic="true">
                    {{ isLoading ? loadingMessages[loadingMessageIndex] : 'Op basis van jouw situatie, raden wij aan:'
                    }}
                </h2>
                <button type="button" class="shadow" popovertarget="suggesties-uitleg"
                    aria-label="Uitleg bij de suggesties">
                    <Icon name="tabler:info-circle" class="icon" aria-hidden="true" />
                </button>
                <div id="suggesties-uitleg" class="suggesties-popover" popover="auto">
                    <div>
                        <Icon name="tabler:sparkles-filled" class="icon" />
                        <p>Slimme AI functionaliteit</p>
                    </div>
                    <p>We rangschikken deze suggesties op jouw situatie en hoe vaak je het product nodig hebt.</p>
                </div>
            </div>
            <ul v-if="isLoading" class="suggestion-skeletons" aria-hidden="true">
                <li v-for="placeholder in 5" :key="placeholder" class="suggestion-skeleton shadow">
                    <span class="skeleton-icon"></span>
                    <span class="skeleton-copy">
                        <span class="skeleton-line skeleton-title"></span>
                        <span class="skeleton-line skeleton-description"></span>
                    </span>
                    <span class="skeleton-chevron"></span>
                </li>
            </ul>
            <ul v-else>
                <li v-if="situationIsBroken">
                    <NuxtLink to="/suggesties" class="shadow">
                        <Icon name="tabler:sparkle-highlight" class="icon" />
                        <div>
                            <h3>Laten repareren</h3>
                            <p>Laat jouw product nakijken of herstellen</p>
                        </div>
                        <p class="label best-match">Best match</p>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li>
                    <NuxtLink to="/suggesties" class="shadow">
                        <Icon name="tabler:hand-grab" class="icon" />
                        <div>
                            <h3>Lenen / huren</h3>
                            <p>Handig als je hem maar af en toe nodig hebt</p>
                        </div>
                        <p v-if="situationIsBroken" class="label duurzaam">Duurzaam</p>
                        <p v-else class="label best-match">Best match</p>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li v-if="situationIsBroken">
                    <NuxtLink to="/suggesties" class="shadow">
                        <Icon name="tabler:hammer" class="icon" />
                        <div>
                            <h3>Zelf repareren</h3>
                            <p>Volg een do-it-yourself stappenplan</p>
                        </div>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li>
                    <NuxtLink to="/suggesties" class="shadow">
                        <Icon name="tabler:bandage" class="icon" />
                        <div>
                            <h3>Tweedehands kopen</h3>
                            <p>Kijk of een gebruikt alternatief past</p>
                        </div>
                        <p class="label budget">Budget</p>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li>
                    <NuxtLink to="/suggesties" class="shadow">
                        <Icon name="tabler:shopping-bag" class="icon" />
                        <div>
                            <h3>Nieuw kopen</h3>
                            <p>Als repareren of lenen niet past</p>
                        </div>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
            </ul>
        </section>
    </main>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { sessionDataKeys } from '~/composables/useSessionStorage'

const { navigateBack } = useBackNavigation()
const situatie = useSessionStorage(sessionDataKeys.situation)
const frequentie = useSessionStorage(sessionDataKeys.frequency)
const merk = useSessionStorage(sessionDataKeys.brand)
const stuk = useSessionStorage(sessionDataKeys.damage)
const overig = useSessionStorage(sessionDataKeys.other)

const isLoading = ref(true)
const loadingMessageIndex = ref(0)
const loadingMessages = [
    'Gegevens ophalen...',
    'Vergelijken...',
    'Bronnen raadplegen...',
]
let loadingMessageInterval
let loadingTimeout

const situationIsBroken = computed(() => situatie.value === 'optie0')
const frequencyLabels = {
    optie0: 'Eenmalig',
    optie1: 'Regelmatig',
    optie2: 'Vaak',
}
const situationLabels = {
    optie1: 'Ik wil mijn huidige boormachine vervangen',
    optie2: 'Ik heb nog geen boormachine',
}
const ticketDetails = computed(() => {
    const details = []

    if (situationIsBroken.value) {
        details.push(
            { label: 'Kapot:', value: stuk.value.trim() || 'Onbekend' },
            { label: 'Model:', value: merk.value.trim() || 'Onbekend' },
        )
    } else if (situationLabels[situatie.value]) {
        details.push({ label: 'Situatie:', value: situationLabels[situatie.value] })
    }

    details.push({ label: 'Gebruik:', value: frequencyLabels[frequentie.value] ?? frequentie.value })

    if (overig.value.trim()) {
        details.push({ label: 'Overig:', value: overig.value })
    }

    return details
})

onMounted(() => {
    loadingMessageInterval = window.setInterval(() => {
        loadingMessageIndex.value = (loadingMessageIndex.value + 1) % loadingMessages.length
    }, 1000)
    loadingTimeout = window.setTimeout(() => {
        window.clearInterval(loadingMessageInterval)
        isLoading.value = false
    }, 3000)
})

onBeforeUnmount(() => {
    window.clearInterval(loadingMessageInterval)
    window.clearTimeout(loadingTimeout)
})

definePageMeta({
    layout: 'breadcrumbs',
})
</script>

<style scoped>
main {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1.5rem;
    min-height: 0;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* TICKET                                              */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */


main .ticket {
    background: var(--neutral-100);
    padding: .875rem;
    border-radius: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

/* - - - - - - - UPPER - - - - - - - */

main .ticket .ticket-upper {
    display: flex;
    align-items: center;
    gap: .75rem;
}

main .ticket .ticket-upper .icon {
    height: 2.5rem;
    width: 2.5rem;
    background: var(--neutral-300);
    padding: .33rem;
    border-radius: .75rem;
}

main .ticket .ticket-upper .icon :deep(path) {
    stroke-width: 1.875px;
    stroke: var(--neutral-700);
}

main .ticket .ticket-upper div {
    height: max-content;
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

main .ticket .ticket-upper div h2 {
    font-family: cal-sans, sans-serif;
    font-size: var(--large-text);
    font-weight: 700;
}

main .ticket .ticket-upper button {
    height: 1.5rem;
    width: 1.5rem;
    margin-left: auto;
    align-self: flex-start;
}

main .ticket .ticket-upper button .edit {
    height: 1.15rem;
    width: 1.15rem;
}

main .ticket .hr {
    display: block;
    height: 1px;
    width: 100%;
    background-color: var(--neutral-400);
}

/* - - - - - - - LOWER - - - - - - - */

main .ticket .ticket-lower {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main .ticket .ticket-lower li {
    display: grid;
    grid-template-columns: 60px 1fr;
    gap: .5rem;
}

main .ticket .ticket-lower li p {
    color: var(--neutral-900);
}

main .ticket .ticket-lower li p.empty {
    color: var(--neutral-600);
}

main .ticket .ticket-lower li p:first-of-type {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--p-size);
    font-weight: 500;
}

main .ticket .ticket-lower li p:last-of-type {
    position: relative;
    white-space: nowrap;
    overflow: hidden;
}

main .ticket .ticket-lower li p:last-of-type::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 1.5rem;
    height: 100%;
    background: linear-gradient(to left, var(--neutral-100), transparent);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* SUGGESTIES                                          */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .suggestions {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main .suggestions>div {
    display: flex;
    align-items: center;
}

main .suggestions>div button {
    height: 1.5rem;
    width: 1.5rem;
    margin-left: auto;
    border-radius: 9999px;
    background: var(--neutral-100);
    display: grid;
    place-items: center;
}

main .suggestions>div button .icon {
    height: 1.25rem;
    width: 1.25rem;
}

main .suggestions>div button .icon :deep(path) {
    stroke: var(--blue);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* POPOVER                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

.suggesties-popover {
    width: min(14rem, calc(100vw - 2rem));
    padding: .875rem;
    border-radius: .75rem 0 .75rem .75rem;
    background: var(--neutral-100);
    border: none;
    box-shadow: 0 5px 10px rgba(0, 0, 0, .2);
}

.suggesties-popover div {
    display: flex;
    align-items: center;
    gap: .5rem;
    margin-bottom: .5rem;
}

.suggesties-popover div p {
    font-weight: 500;
    color: var(--blue);
}

.suggesties-popover div .icon {
    height: 1.5rem;
    width: 1.5rem;
    background: var(--blue-accent);
    padding: .25rem;
    border-radius: 9999px;
}

.suggesties-popover div .icon :deep(path) {
    fill: var(--blue);
}

.suggesties-popover p {
    color: var(--neutral-900);
    line-height: 1.4em;
}

@supports (position-area: bottom span-left) {
    .suggesties-popover {
        position-area: bottom span-left;
        margin: .5rem 0;
        translate: -4px 2px;
        overflow: visible;
    }

    .suggesties-popover::before {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        width: .75rem;
        height: .75rem;
        background: inherit;
        translate: calc(50% * (1 - sqrt(2))) -50%;
        rotate: 45deg;
    }
}

main .suggestions ul {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* SKELETON                                            */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .suggestions div>h2.thinking {
    color: var(--neutral-600);
    font-weight: 400;
}

.suggestion-heading {
    gap: .5rem;
}

.suggestion-skeleton {
    display: flex;
    align-items: center;
    gap: .75rem;
    min-height: 4.5rem;
    padding: .875rem;
    border-radius: 1.25rem;
    background: var(--neutral-100);
}

.skeleton-icon,
.skeleton-line,
.skeleton-chevron {
    display: block;
    background: linear-gradient(90deg, var(--neutral-300) 25%, var(--neutral-200) 50%, var(--neutral-300) 75%);
    background-size: 200% 100%;
    animation: skeleton-shimmer 1.5s ease-in-out infinite;
}

.skeleton-icon {
    width: 2.5rem;
    height: 2.5rem;
    flex: 0 0 2.5rem;
    border-radius: .75rem;
}

.skeleton-copy {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: .5rem;
}

.skeleton-line {
    height: .7rem;
    border-radius: 9999px;
}

.skeleton-title {
    width: 45%;
}

.skeleton-description {
    width: 75%;
}

.skeleton-chevron {
    width: 1.25rem;
    height: 1.25rem;
    flex: 0 0 1.25rem;
    border-radius: 50%;
}

@keyframes skeleton-shimmer {
    to {
        background-position: -200% 0;
    }
}

@media (prefers-reduced-motion: reduce) {

    .skeleton-icon,
    .skeleton-line,
    .skeleton-chevron {
        animation: none;
    }
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* OPTIONS                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .suggestions ul li a {
    display: flex;
    align-items: center;
    gap: .75rem;
    padding: .875rem;
    background: var(--neutral-100);
    border-radius: 1.25rem;
}

main .suggestions ul li a .icon {
    background: var(--blue-accent);
    height: 2.5rem;
    width: 2.5rem;
    padding: .33rem;
    border-radius: .75rem;
    flex-shrink: 0;
}

main .suggestions ul li a .icon :deep(path) {
    stroke-width: 1.875px;
    stroke: var(--blue);
}

main .suggestions ul li a div {
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

main .suggestions ul li a div p {
    line-height: 1.4em;
}

main .suggestions ul li a:has(.label) div {
    max-width: 22ch;
}

main .suggestions ul li a .label {
    white-space: nowrap;
    text-transform: uppercase;
    letter-spacing: .05em;
    font-size: .5rem;
    padding: .2rem .5rem;
    padding-top: calc(.2rem + 2px);
    border-radius: 5px;
}

.best-match {
    background: var(--pastel-blue);
    color: var(--neutral-100);
}

.duurzaam {
    background: var(--pastel-green);
    color: var(--neutral-900);
}

.budget {
    background: var(--pastel-brown);
    color: var(--neutral-100);
}

main .suggestions li a :nth-child(3) {
    margin-left: auto;
}

main .suggestions ul li a .chevron {
    height: 1.25rem;
    width: 1.25rem;
}

main .suggestions ul li a .chevron :deep(path) {
    stroke: var(--neutral-900);
}
</style>

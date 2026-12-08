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

        <section>
            <div>
                <h2>Op basis van jouw situatie, raden wij aan:</h2>
                <button class="shadow">
                    <Icon name="tabler:info-circle" class="icon" />
                </button>
            </div>
            <ul>
                <li v-if="situationIsBroken" class="shadow">
                    <NuxtLink to="/suggesties">
                        <Icon name="tabler:sparkle-highlight" class="icon" />
                        <div>
                            <h3>Laten repareren</h3>
                            <p>Laat jouw product nakijken of herstellen</p>
                        </div>
                        <p class="label best-match">Best match</p>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li class="shadow">
                    <NuxtLink to="/suggesties">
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
                <li v-if="situationIsBroken" class="shadow">
                    <NuxtLink to="/suggesties">
                        <Icon name="tabler:hammer" class="icon" />
                        <div>
                            <h3>Zelf repareren</h3>
                            <p>Volg een do-it-yourself stappenplan</p>
                        </div>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li class="shadow"> 
                    <NuxtLink to="/suggesties">
                        <Icon name="tabler:bandage" class="icon" />
                        <div>
                            <h3>Tweedehands kopen</h3>
                            <p>Kijk of een gebruikt alternatief past</p>
                        </div>
                        <p class="label budget">Budget</p>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li class="shadow">
                    <NuxtLink to="/suggesties">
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
import { sessionDataKeys } from '~/composables/useSessionStorage'

const { navigateBack } = useBackNavigation()
const situatie = useSessionStorage(sessionDataKeys.situation)
const frequentie = useSessionStorage(sessionDataKeys.frequency)
const merk = useSessionStorage(sessionDataKeys.brand)
const stuk = useSessionStorage(sessionDataKeys.damage)
const overig = useSessionStorage(sessionDataKeys.other)

const situationIsBroken = computed(() => situatie.value === 'optie0')
const frequencyLabels = {
    optie0: 'Eenmalig',
    optie1: 'Regelmatig',
    optie2: 'Vaak',
}
const ticketDetails = computed(() => {
    const details = []

    if (situationIsBroken.value) {
        details.push(
            { label: 'Kapot:', value: stuk.value.trim() || 'Onbekend' },
            { label: 'Model:', value: merk.value.trim() || 'Onbekend' },
        )
    }

    details.push({ label: 'Gebruik:', value: frequencyLabels[frequentie.value] ?? frequentie.value })

    if (overig.value.trim()) {
        details.push({ label: 'Overig:', value: overig.value })
    }

    return details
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
    height: 1rem;
    width: 1rem;
    margin-left: auto;
    align-self: flex-start;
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

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* SUGGESTIES                                          */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main section {
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

main section>div {
    display: flex;
    align-items: center;
}

main section>div button {
    height: 1.5rem;
    width: 1.5rem;
    margin-left: auto;
    border-radius: 9999px;
    background: var(--neutral-100);
    display: grid;
    place-items: center;
}

main section>div button .icon {
    height: 1.25rem;
    width: 1.25rem;
}

main section>div button .icon :deep(path) {
    stroke: var(--blue);
}

main section ul {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main section ul li a {
    display: flex;
    align-items: center;
    gap: .75rem;
    padding: .875rem;
    background: var(--neutral-100);
    border-radius: 1.25rem;
}

main section ul li a .icon {
    background: var(--blue-accent);
    height: 2.5rem;
    width: 2.5rem;
    padding: .33rem;
    border-radius: .75rem;
    flex-shrink: 0;
}

main section ul li a .icon :deep(path) {
    stroke-width: 1.875px;
    stroke: var(--blue);
}

main section ul li a div {
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

main section ul li a div p {
    line-height: 1.4em;
}

main section ul li a:has(.label) div {
    max-width: 22ch;
}

main section ul li a .label {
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

main section li a :nth-child(3) {
    margin-left: auto;
}

main section ul li a .chevron {
    height: 1.25rem;
    width: 1.25rem;
}

main section ul li a .chevron :deep(path) {
    stroke: var(--neutral-900);
}
</style>
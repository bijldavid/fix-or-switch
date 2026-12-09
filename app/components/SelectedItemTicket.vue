<template>
    <section class="ticket shadow" :class="{ 'ticket--summary': !showDetails }">
        <div class="ticket-upper">
            <Icon name="tabler:hammer-drill" class="icon" />
            <div>
                <h2>Boormachine</h2>
                <p>Geselecteerd item</p>
            </div>
            <button v-if="showDetails" type="button" aria-label="Situatie bewerken"
                @click="editSituation">
                <Icon name="tabler:pencil" class="edit" />
            </button>
        </div>
        <Transition name="ticket-details">
            <div v-if="showDetails" class="ticket-details">
                <div class="ticket-details-content">
                    <span class="hr"></span>
                    <ul class="ticket-lower">
                        <li v-for="detail in ticketDetails" :key="detail.label">
                            <p>{{ detail.label }}</p>
                            <p :class="{ empty: detail.value === 'Onbekend' }">{{ detail.value }}</p>
                        </li>
                    </ul>
                </div>
            </div>
        </Transition>
    </section>
</template>

<script setup>
import { computed, watch } from 'vue'
import { sessionDataKeys, useSessionStorage } from '~/composables/useSessionStorage'

const props = defineProps({
    showDetails: {
        type: Boolean,
        default: true,
    },
})

const { navigateBackTo } = useBackNavigation()
const situatie = useSessionStorage(sessionDataKeys.situation)
const frequentie = useSessionStorage(sessionDataKeys.frequency)
const merk = useSessionStorage(sessionDataKeys.brand)
const stuk = useSessionStorage(sessionDataKeys.damage)
const overig = useSessionStorage(sessionDataKeys.other)

function editSituation(event) {
    return navigateBackTo('/situatie', event)
}

watch(() => props.showDetails, (showDetails) => {
    if (!showDetails || !import.meta.client) return

    situatie.value = window.sessionStorage.getItem(sessionDataKeys.situation) ?? ''
    frequentie.value = window.sessionStorage.getItem(sessionDataKeys.frequency) ?? ''
    merk.value = window.sessionStorage.getItem(sessionDataKeys.brand) ?? ''
    stuk.value = window.sessionStorage.getItem(sessionDataKeys.damage) ?? ''
    overig.value = window.sessionStorage.getItem(sessionDataKeys.other) ?? ''
})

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

    if (situatie.value === 'optie0') {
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
</script>

<style scoped>
.ticket {
    background: var(--neutral-100);
    padding: .875rem;
    border-radius: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    transition: gap var(--page-slide-duration) cubic-bezier(0.32, 0.72, 0, 1);
}

.ticket--summary {
    gap: 0;
}

.ticket-details {
    height: auto;
    interpolate-size: allow-keywords;
    overflow: hidden;
    opacity: 1;
    transition:
        height var(--page-slide-duration) cubic-bezier(0.32, 0.72, 0, 1),
        opacity var(--page-slide-duration) cubic-bezier(0.32, 0.72, 0, 1);
}

.ticket-details-enter-from,
.ticket-details-leave-to {
    height: 0;
    opacity: 0;
}

.ticket-details-content {
    display: flex;
    min-height: 0;
    flex-direction: column;
    gap: 1rem;
    overflow: hidden;
}

.ticket .ticket-upper {
    display: flex;
    align-items: center;
    gap: .75rem;
}

.ticket .ticket-upper .icon {
    height: 2.5rem;
    width: 2.5rem;
    background: var(--neutral-300);
    padding: .33rem;
    border-radius: .75rem;
}

.ticket .ticket-upper .icon :deep(path) {
    stroke-width: 1.875px;
    stroke: var(--neutral-700);
}

.ticket .ticket-upper div {
    height: max-content;
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

.ticket .ticket-upper div h2 {
    font-family: cal-sans, sans-serif;
    font-size: var(--large-text);
    font-weight: 700;
}

.ticket .ticket-upper button {
    height: 1.5rem;
    width: 1.5rem;
    margin-left: auto;
    align-self: flex-start;
}

.ticket .ticket-upper button .edit {
    height: 1.15rem;
    width: 1.15rem;
}

.ticket .hr {
    display: block;
    height: 1px;
    width: 100%;
    background-color: var(--neutral-400);
}

.ticket .ticket-lower {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

.ticket .ticket-lower li {
    display: grid;
    grid-template-columns: 60px 1fr;
    gap: .5rem;
}

.ticket .ticket-lower li p {
    color: var(--neutral-900);
}

.ticket .ticket-lower li p.empty {
    color: var(--neutral-600);
}

.ticket .ticket-lower li p:first-of-type {
    font-family: cal-sans-ui, sans-serif;
    font-size: var(--p-size);
    font-weight: 500;
}

.ticket .ticket-lower li p:last-of-type {
    position: relative;
    white-space: nowrap;
    overflow: hidden;
}

.ticket .ticket-lower li p:last-of-type::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 1.5rem;
    height: 100%;
    background: linear-gradient(to left, var(--neutral-100), transparent);
}

@media (prefers-reduced-motion: reduce) {
    .ticket,
    .ticket-details-enter-active,
    .ticket-details-leave-active {
        transition: none;
    }
}
</style>

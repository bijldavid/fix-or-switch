<template>
    <main>
        <section class="suggestions" :aria-busy="isLoading">
            <div class="suggestion-heading">
                <DataScanner v-if="isLoading" />
                <h2 :class="{ thinking: isLoading }" aria-live="polite" aria-atomic="true">
                    {{ isLoading ? loadingMessages[loadingMessageIndex] : 'Op basis van jouw situatie, raden wij aan:'
                    }}
                </h2>
                <button v-if="!isLoading" type="button" class="shadow" popovertarget="suggesties-uitleg"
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
            <ul class="suggestions-list" v-else>
                <li v-if="situationIsBroken">
                    <NuxtLink :to="professionalRepairFlow.startPath" class="shadow">
                        <Icon name="tabler:sparkle-highlight" class="icon" />
                        <div>
                            <h3>{{ professionalRepairFlow.title }}</h3>
                            <p>Laat jouw {{ product }} nakijken of herstellen</p>
                        </div>
                        <div class="label-container">
                            <p class="label best-match">Best match</p>
                            <p class="opties">{{ optionCountLabel(professionalRepairFlow.providers.length) }}</p>
                        </div>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li>
                    <NuxtLink :to="lendingFlow.startPath" class="shadow">
                        <Icon name="tabler:hand-grab" class="icon" />
                        <div>
                            <h3>{{ lendingFlow.title }}</h3>
                            <p>Handig als je hem maar af en toe nodig hebt</p>
                        </div>
                        <div class="label-container">
                            <p v-if="situationIsBroken" class="label duurzaam">Duurzaam</p>
                            <p v-else class="label best-match">Best match</p>
                            <p class="opties">{{ optionCountLabel(lendingFlow.providers.length) }}</p>
                        </div>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li v-if="situationIsBroken">
                    <NuxtLink :to="homeRepairFlow.startPath" class="shadow">
                        <Icon name="tabler:hammer" class="icon" />
                        <div>
                            <h3>{{ homeRepairFlow.title }}</h3>
                            <p>Volg een do-it-yourself stappenplan</p>
                        </div>
                        <div class="label-container">
                            <p class="opties">{{ optionCountLabel(homeRepairOptions.length) }}</p>
                        </div>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li>
                    <NuxtLink :to="secondhandFlow.startPath" class="shadow">
                        <Icon name="tabler:bandage" class="icon" />
                        <div>
                            <h3>{{ secondhandFlow.title }}</h3>
                            <p>Kijk of een gebruikt alternatief past</p>
                        </div>
                        <div class="label-container">
                            <p class="label budget">Budget</p>
                            <p class="opties">{{ optionCountLabel(secondhandFlow.providers.length) }}</p>
                        </div>
                        <Icon name="tabler:chevron-right" class="chevron" />
                    </NuxtLink>
                </li>
                <li>
                    <NuxtLink :to="newFlow.startPath" class="shadow">
                        <Icon name="tabler:shopping-bag" class="icon" />
                        <div>
                            <h3>{{ newFlow.title }}</h3>
                            <p>Als repareren of lenen niet past</p>
                        </div>
                        <div class="label-container">
                            <p class="opties">{{ optionCountLabel(newFlow.providers.length) }}</p>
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
import { homeRepairOptions } from '~/data/home-repair-options.js'
import { professionalRepairFlow, lendingFlow, homeRepairFlow, secondhandFlow, newFlow } from '~/data/provider-flows.js'

const { product } = useSelectedItem()
const situatie = useSessionStorage(sessionDataKeys.situation)

function optionCountLabel(count) {
    return `${count} ${count === 1 ? 'optie' : 'opties'}`
}

// Only the direction on entry matters, not the next navigation out of this page.
const isLoading = ref(!useIsBackNavigation().value)
const loadingMessageIndex = ref(0)
const loadingMessages = [
    'Gegevens ophalen...',
    'Vergelijken...',
    'Bronnen raadplegen...',
]
let loadingMessageInterval
let loadingTimeout

const situationIsBroken = computed(() => situatie.value === 'optie0')

onMounted(() => {
    if (!isLoading.value) return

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
    headerTitle: 'Suggesties',
    parentPage: 'situatie',
    selectedItemTicket: 'details',
})
</script>

<style scoped>
main {
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 1.5rem;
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
    margin-left: auto;
    display: grid;
    place-items: center;
}

main .suggestions>div button .icon {
    height: 1.25rem;
    width: 1.25rem;
}

main .suggestions>div button .icon :deep(path) {
    stroke: var(--neutral-900);
}

.suggestion-heading:has(.suggesties-popover:popover-open) button .icon :deep(path) {
    stroke: var(--blue);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* POPOVER                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

.suggesties-popover {
    width: min(14rem, calc(100vw - 2rem));
    padding: .875rem;
    border-radius: 1rem;
    background: var(--neutral-100);
    border: none;
    outline: 1px solid #fff;
    box-shadow:
        inset 0 4px 20px rgba(0, 0, 0, 0.025),
        0 4px 20px rgba(0, 0, 0, 0.05);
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
    min-height: 5rem;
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

main .suggestions .suggestions-list li a {
    position: relative;
    display: grid;
    grid-template-columns: max-content minmax(0, 22ch) 1fr max-content;
    align-items: center;
    gap: .75rem;
    padding: .875rem;
    background: var(--neutral-100);
    border-radius: 1.25rem;
}

main .suggestions .suggestions-list li a .icon {
    background: var(--blue-accent);
    height: 2.5rem;
    width: 2.5rem;
    padding: .33rem;
    border-radius: .75rem;
    flex-shrink: 0;
}

main .suggestions .suggestions-list li a .icon :deep(path) {
    stroke-width: 1.875px;
    stroke: var(--blue);
}

main .suggestions .suggestions-list li a div {
    display: flex;
    flex-direction: column;
    gap: .25rem;
}

main .suggestions .suggestions-list li a div p {
    line-height: 1.4em;
}

/* main .suggestions .suggestions-list li a div {
    max-width: 22ch;
} */

main .suggestions .suggestions-list li a .label-container {
    display: flex;
    flex-direction: column;
    gap: .25rem;
    align-items: center;
}

main .suggestions .suggestions-list li a .label-container p {
    white-space: nowrap;
    text-transform: uppercase;
    letter-spacing: .05em;
    font-size: .5rem;
    padding: .2rem .5rem;
    padding-top: calc(.2rem + 2px);
    border-radius: 5px;
}

main .suggestions .suggestions-list li a .label-container .opties {
    color: var(--neutral-900);
    /* background: var(--neutral-200); */
    border: 1px solid var(--neutral-400);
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

main .suggestions .suggestions-list li a :nth-child(4) {
    margin-left: auto;
}

main .suggestions .suggestions-list li a .chevron {
    height: 1.25rem;
    width: 1.25rem;
}

main .suggestions .suggestions-list li a .chevron :deep(path) {
    stroke: var(--neutral-900);
}
</style>

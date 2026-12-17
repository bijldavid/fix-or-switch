<template>
    <main>
        <template v-if="!showGuides">
            <section class="warning-message">
                <Icon name="tabler:alert-hexagon" class="icon" aria-hidden="true" />
                <h2>Vertel ons iets meer</h2>
                <p>Om passende reparatiehandleidingen te vinden, hebben we wat meer informatie nodig over je {{ product
                }}.
                </p>
            </section>

            <span class="hr"></span>

            <form @submit.prevent="submitDetails">
                <fieldset>
                    <legend class="visually-hidden">Merk</legend>
                    <label for="merk">Merk of model</label>
                    <textarea id="merk" name="merk" rows="3" required placeholder="Vul het merk of model in"
                        v-model="merk"></textarea>
                </fieldset>

                <fieldset>
                    <legend class="visually-hidden">Stuk</legend>
                    <label for="stuk">Wat is er stuk?</label>
                    <textarea id="stuk" name="stuk" rows="3" required placeholder="Beschrijf wat er misgaat"
                        v-model="stuk"></textarea>
                </fieldset>

                <button class="btn btn-primary" type="submit" :disabled="!hasDetails"
                    :class="{ 'btn-disabled': !hasDetails }">{{ homeRepairFlow.title }}</button>
            </form>
        </template>

        <template v-else>
            <section class="intro">
                <h2 ref="heading" tabindex="-1">Zelf aan de slag</h2>
                <p>We hebben handleidingen en video’s gevonden die mogelijk passen bij jouw probleem.</p>
            </section>

            <section class="guides" aria-label="Handleidingen en video’s">
                <header>
                    <p role="status">{{ results.length }} {{ results.length === 1 ? 'resultaat' : 'resultaten' }}</p>
                    <ProviderFilters v-model="filters" :groups="homeRepairFilters" />
                </header>
                <ul>
                    <li v-for="guide in results" :key="guide.id">
                        <HomeRepairCard :guide="guide" />
                    </li>
                </ul>
                <p v-if="!results.length">Geen resultaten. Probeer andere filters.</p>
            </section>

            <Transition name="notice" appear>
                <aside v-if="showNotice" class="notice" aria-labelledby="notice-heading">
                    <div class="notice-content">
                        <Icon name="tabler:alert-hexagon" class="icon" aria-hidden="true" />
                        <div role="status">
                            <h2 id="notice-heading">Let op bij accureparaties</h2>
                            <p>Maak een beschadigde accu nooit open. Kies bij twijfel voor professionele hulp.</p>
                        </div>
                        <button type="button" aria-label="Melding sluiten" @click="showNotice = false">
                            <Icon name="tabler:x" aria-hidden="true" />
                        </button>
                    </div>
                    <NuxtLink :to="professionalRepairFlow.startPath" class="btn btn-primary" replace>
                        Toch laten repareren
                    </NuxtLink>
                </aside>
            </Transition>
        </template>
    </main>
</template>

<script setup>
import { homeRepairFlow, professionalRepairFlow } from '~/data/provider-flows.js'
import { filterHomeRepairOptions, homeRepairFilters } from '~/data/home-repair-options.js'

const { product } = useSelectedItem()
const situatie = useSessionStorage(sessionDataKeys.situation)
const merk = useSessionStorage(sessionDataKeys.brand)
const stuk = useSessionStorage(sessionDataKeys.damage)
const hasDetails = computed(() => Boolean(merk.value.trim() && stuk.value.trim()))
const showGuides = ref(false)
const heading = ref(null)
const filters = ref({})
const results = computed(() => filterHomeRepairOptions(filters.value))

// Remember the first display across page visits, until the demo reloads.
const noticeSeen = useState('home-repair-notice-seen', () => false)
const showNotice = ref(false)

function openGuides() {
    showGuides.value = true
    showNotice.value = !noticeSeen.value
    noticeSeen.value = true
}

onMounted(() => {
    // A refresh clears the ticket, but this route always concerns a broken item.
    if (!situatie.value) situatie.value = 'optie0'
    // Typing in the last field must not hide the form before submission.
    if (hasDetails.value) openGuides()
})

async function submitDetails() {
    if (!hasDetails.value) return
    openGuides()
    await nextTick()
    heading.value?.focus({ preventScroll: true })
    heading.value?.closest('.page-panel')?.scrollTo(0, 0)
}

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: homeRepairFlow.title,
    parentPage: 'suggesties',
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
    /* padding-bottom: 0; */
    margin-bottom: calc(-1 * var(--block-padding));
}

.hr {
    display: block;
    width: 100%;
    height: 1px;
    background: var(--neutral-400);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* WARNING                                             */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .warning-message {
    display: grid;
    justify-items: center;
    gap: .5rem;
    text-align: center;
}

main .warning-message .icon {
    width: 2.5rem;
    height: 2.5rem;
    padding: .375rem;
    border: 1px solid var(--neutral-400);
    border-radius: .875rem;
    background: var(--neutral-300);
    color: var(--neutral-900);
}

main .warning-message .icon :deep(path) {
    stroke-width: 1.875px;
}

main .warning-message p {
    line-height: 1.4em;
    max-width: 32ch;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* TEXT AREAS                                          */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    flex: 1;
}

main form fieldset label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font: 500 var(--h2-size)/1.15 cal-sans-ui, sans-serif;
}

main form fieldset textarea {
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

main form fieldset textarea::placeholder {
    font-size: var(--h3-size);
    color: var(--neutral-700);
}

@supports (-webkit-touch-callout: none) {
    main form fieldset textarea {
        font-size: max(1rem, 16px);
    }
}

/* - - - - - - - - BUTTON - - - - - - - - - */

main form button {
    margin-top: auto;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* INTRO                                               */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .intro {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

main .intro p {
    line-height: 1.4em;
}

main .guides {
    border-top: 1px solid var(--neutral-400);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* HEADER                                              */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .guides header {
    --options-heading-height: 1.25rem;
    display: flex;
    align-items: center;
    gap: .75rem;
    padding-block: 1rem;
    padding-top: 1.5rem;
}

main .guides header .status {
    color: var(--neutral-600);
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* CARD CONTAINER                                      */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .guides ul {
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

/* - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* POPUP                                               */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - */

main .notice {
    position: sticky;
    bottom: calc(1rem - var(--block-padding));
    z-index: 3;
    flex-shrink: 0;
    background: var(--blue);
    color: white;
    border-radius: 1.25rem;
    overflow: hidden;
    box-shadow: 0 4px 24px rgb(0 0 0 / 20%);
}

@media (prefers-reduced-motion: no-preference) {

    .notice-enter-active,
    .notice-leave-active {
        animation: notice-in 220ms ease-out both;
    }

    .notice-enter-active {
        animation-delay: var(--page-slide-duration);
    }

    .notice-leave-active {
        animation-direction: reverse;
        pointer-events: none;
    }
}

@keyframes notice-in {
    from {
        transform: translateY(.75rem);
        opacity: 0;
    }
}

main .notice-content {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: .75rem;
    padding: .875rem;
}

main .notice-content .icon {
    width: 2.5rem;
    height: 2.5rem;
    padding: .375rem;
    background: rgb(255 255 255 / 18%);
    border-radius: .875rem;
}

main .notice-content .icon :deep(path) {
    stroke-width: 1.875px;
}

main .notice h2,
main .notice p,
main .notice button,
main .notice a {
    color: inherit;
}

main .notice p {
    margin-top: .25rem;
    line-height: 1.4em;
    color: var(--blue-accent);
}

main .notice button {
    display: grid;
    place-items: center;
    align-self: start;
    width: 2.5rem;
    height: 2.5rem;
    margin: -.75rem;
}

main .notice a {
    border-radius: 0;
    border-top: 1px solid rgb(255 255 255 / 30%);
    background: rgb(255 255 255 / 12%);
}
</style>

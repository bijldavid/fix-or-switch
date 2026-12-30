<template>
    <section class="carousel" aria-label="Jouw impact" aria-roledescription="carrousel"
        @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
        <div ref="track" class="slides" tabindex="0" @scroll.passive="updateSlide">
            <section v-for="(slide, index) in slides" :key="slide.metric" class="slide"
                :inert="current !== index" :aria-hidden="current !== index">
                <h2>{{ slide.title }}</h2>
                <ImpactDonut v-if="slide.metric === 'choices'" class="chart"
                    :counts="summary.counts" :total="summary.entries.length" />
                <div v-else-if="slide.metric === 'environment'" class="estimate">
                    <AppImage src="/images/Milieu-impact.webp" alt="" draggable="false" />
                    <p class="result">
                        <strong>{{ environment.count ? formatCO2(environment.kg) : 'Nog geen schatting' }}</strong>
                        <span v-if="environment.count">mogelijk vermeden uitstoot<br>ten opzichte van nieuw kopen</span>
                    </p>
                    <div class="details note">
                        <Icon name="tabler:car" aria-hidden="true" />
                        <p>Vergelijkbaar met de uitstoot van
                            <b>{{ environment.count ? environment.km.toLocaleString('nl-NL') : '—' }} km autorijden</b>
                        </p>
                    </div>
                </div>
                <div v-else class="estimate">
                    <AppImage src="/images/financiele-besparing.webp" alt="" draggable="false" />
                    <p class="result">
                        <strong>{{ money.count ? formatEuros(Math.abs(money.savedCents)) : 'Nog geen schatting' }}</strong>
                        <span v-if="money.count">
                            {{ money.savedCents < 0 ? 'meer betaald' : 'mogelijk bespaard' }}
                            door reparatie en tweedehands kopen
                        </span>
                        <span v-else>voor reparaties en tweedehands aankopen</span>
                    </p>
                    <dl class="details costs">
                        <div v-for="bar in comparison" :key="bar.label">
                            <dt>{{ bar.label }}</dt>
                            <dd>
                                <span class="bar" aria-hidden="true">
                                    <span v-if="money.count" :style="{ width: bar.width }"></span>
                                </span>
                                <span v-if="money.count">{{ formatEuros(bar.amount) }}</span>
                                <span v-else>
                                    <span aria-hidden="true">—</span>
                                    <span class="visually-hidden">Geen gegevens</span>
                                </span>
                            </dd>
                        </div>
                    </dl>
                </div>

                <InfoPopover class="chart-info" :class="{ 'legend-toggle': slide.metric === 'choices' }"
                    button-class="white-card" :label="slide.info">
                    <template v-if="slide.metric === 'choices'" #icon>
                        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                            <rect v-for="y in [2, 8, 14]" :key="y" x="2" :y="y" width="4" height="4" rx="1"
                                fill="currentColor" stroke="none" />
                            <path d="M9 4h9M9 10h9M9 16h9" stroke="currentColor" stroke-linecap="round" />
                        </svg>
                    </template>
                    <ul v-if="slide.metric === 'choices'" class="legend" aria-label="Aantal keuzes per categorie">
                        <li v-for="option in impactOptions" :key="option.id">
                            <span class="swatch" :style="{ background: option.color }"></span>
                            {{ option.shortLabel }}
                            <span class="count">{{ summary.counts[option.id] }}</span>
                        </li>
                    </ul>
                    <template v-else>
                        <h3>{{ slide.info }}</h3>
                        <template v-if="slide.metric === 'environment'">
                            <p>We vergelijken repareren, lenen, huren en tweedehands kopen met nieuw kopen. De cijfers zijn fictief.</p>
                            <p>
                                Per type keuze schatten we welk deel van de uitstoot je bespaart.
                                In deze demo staat 1 kg CO₂e voor {{ carKmPerKg }} km autorijden.
                            </p>
                        </template>
                        <template v-else>
                            <p>
                                Voor reparaties en tweedehands aankopen vergelijken we wat je betaalde met de
                                geschatte nieuwprijs. Het totaal laat zien hoeveel je mogelijk bespaarde of
                                extra betaalde. De nieuwprijzen in deze demo zijn fictief.
                            </p>
                            <p>
                                Bij lenen en huren gebruik je iets tijdelijk. Daarom tellen deze keuzes niet mee
                                in de besparing en de grafiek. Je ziet wat je betaalde in het overzicht per keuze.
                            </p>
                        </template>
                    </template>
                </InfoPopover>
            </section>
        </div>

        <button type="button" class="previous white-card shadow" aria-label="Vorige visualisatie" @click="move(-1)">
            <Icon name="tabler:arrow-left" aria-hidden="true" />
        </button>
        <button type="button" class="next white-card shadow" aria-label="Volgende visualisatie" @click="move(1)">
            <Icon name="tabler:arrow-right" aria-hidden="true" />
        </button>
        <div class="pagination">
            <button v-for="({ title }, index) in slides" :key="title" type="button" :aria-label="title"
                :aria-current="index === current ? 'true' : undefined" @click="showSlide(index)"></button>
        </div>
        <p class="visually-hidden" role="status">{{ slides[current].title }}, {{ current + 1 }} van {{ slides.length }}</p>
    </section>
</template>

<script setup>
import { carKmPerKg, formatCO2, formatEuros, impactOptions } from '~/data/impact.js'

const props = defineProps({
    summary: { type: Object, required: true },
})
const emit = defineEmits(['change'])
const slides = [
    { metric: 'choices', title: 'Jouw keuzes', info: 'Legenda van jouw keuzes' },
    { metric: 'environment', title: 'Milieu-impact', info: 'Hoe schatten we de uitstoot?' },
    { metric: 'money', title: 'Financiële impact', info: 'Hoe bepalen we je financiële impact?' },
]
const track = ref(null)
const current = ref(0)
watch(current, index => {
    track.value.querySelectorAll('[popover]').forEach(menu => menu.hidePopover?.())
    emit('change', slides[index].metric)
})
const environment = computed(() => props.summary.environment)
const money = computed(() => props.summary.money)
const comparison = computed(() => {
    const { spentCents, newCents } = money.value
    const largest = Math.max(spentCents, newCents, 1)
    return [
        { label: 'Betaald', amount: spentCents, width: `${100 * spentCents / largest}%` },
        { label: 'Nieuwprijs', amount: newCents, width: `${100 * newCents / largest}%` },
    ]
})

function updateSlide() {
    const { scrollLeft, clientWidth } = track.value
    current.value = Math.max(0, Math.min(slides.length - 1, Math.round(scrollLeft / clientWidth)))
}

function showSlide(index) {
    track.value.scrollTo({ left: index * track.value.clientWidth })
}

function move(delta) {
    showSlide((current.value + delta + slides.length) % slides.length)
}
</script>

<style scoped>
.carousel {
    --heading-height: 2rem;
    --diameter: min(16.625rem, calc(100cqw - 6rem));
    --figure-font: 700 min(var(--large-text), calc(var(--diameter) * .092))/1.15 cal-sans, sans-serif;
    position: relative;
    display: grid;
    grid-template-rows: var(--heading-height) auto auto;
    container-type: inline-size;
    flex: none;
    margin-top: 1.33rem;
}

.slides {
    grid-area: 1 / 1 / 3;
    /* Geef de schaduw van de infoknop ruimte binnen het scrollgebied. */
    margin-inline: calc(-1 * var(--inline-padding));
    min-width: 0;
    display: flex;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
}

@media (prefers-reduced-motion: no-preference) {
    .slides {
        scroll-behavior: smooth;
    }
}

.slide {
    position: relative;
    padding-inline: var(--inline-padding);
    flex: 0 0 100%;
    min-width: 0;
    scroll-snap-align: start;
    display: grid;
    grid-template-rows: var(--heading-height) minmax(var(--diameter), auto);
    justify-items: center;
    align-items: center;
}

.slide h2 {
    align-self: start;
}

.chart {
    width: var(--diameter);
    height: var(--diameter);
}

.previous, .next, .chart-info :deep(button) {
    position: relative;
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--neutral-100);
    font-size: 1.125rem;
}

.previous, .next {
    grid-area: 2 / 1;
    align-self: center;
}

.previous {
    justify-self: start;
}

.next {
    justify-self: end;
}

.previous::before, .next::before, .chart-info :deep(button::before) {
    content: "";
    position: absolute;
    inset: -.375rem;
}

.pagination {
    display: flex;
    justify-content: center;
    margin-top: .75rem;
}

.pagination button {
    display: grid;
    place-items: center;
    padding-inline: .3125rem;
    height: 2rem;
}

.pagination button:first-child {
    padding-inline: 1.25rem 0;
}

.pagination button:last-child {
    padding-inline: 0 1.25rem;
}

.pagination button::after {
    content: "";
    width: .3125rem;
    height: .3125rem;
    border-radius: 1rem;
    background: var(--neutral-400);
    transition: width .2s ease, background-color .2s ease;
}

.pagination button[aria-current]::after {
    width: .9375rem;
    background: var(--blue);
}

.chart-info {
    position: absolute;
    top: var(--heading-height);
    right: var(--inline-padding);
}

.legend-toggle svg {
    color: var(--neutral-900);
}

.chart-info :deep([popover]) {
    max-width: var(--diameter);
}

.chart-info p {
    margin-top: .5rem;
    color: var(--neutral-700);
    line-height: 1.4;
}

.legend {
    display: grid;
    gap: .75rem;
    font: 400 var(--p-size)/1.15 cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

.legend li {
    display: flex;
    gap: .5rem;
    align-items: center;
}

.swatch {
    flex: none;
    width: .375rem;
    height: .375rem;
}

.count {
    margin-left: auto;
}

.estimate {
    display: flex;
    flex-direction: column;
    align-self: stretch;
    align-items: center;
    gap: clamp(.75rem, 4cqw, 1rem);
    width: 100%;
    text-align: center;
}

.estimate img {
    height: min(11.5rem, calc(var(--diameter) * .7));
    object-fit: contain;
}

.result {
    display: grid;
    max-width: var(--diameter);
    gap: .375rem;
    line-height: 1.35;
    color: var(--neutral-700);
    text-wrap: balance;
}

.result strong {
    font: var(--figure-font);
}

.details {
    margin-top: auto;
    width: min(19rem, calc(100% - 2 * var(--inline-padding)));
    min-height: 2.625rem;
    color: var(--neutral-700);
    text-align: left;
}

.note {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: .75rem;
}

.note svg {
    flex: none;
    width: 2.5rem;
    height: 2.5rem;
    padding: .5rem;
    border-radius: .75rem;
    background: var(--neutral-300);
}

.note p {
    display: grid;
    gap: .25rem;
    color: inherit;
}

.note b {
    font-size: var(--h2-size);
    font-weight: 500;
    color: var(--neutral-900);
}

.costs {
    display: grid;
    grid-template-columns: max-content 1fr max-content;
    gap: .625rem 1rem;
    font: 400 var(--h3-size)/1.15 cal-sans-ui, sans-serif;
    font-variant-numeric: tabular-nums;
}

.costs > div, .costs dd {
    display: grid;
    grid-template-columns: subgrid;
    grid-column: 1 / -1;
    align-items: center;
}

.costs dd {
    grid-column: 2 / -1;
    text-align: right;
}

.bar {
    height: .5rem;
    background: var(--neutral-300);
    border-radius: 1rem;
}

.bar span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--pastel-blue);
}

.costs > :first-child .bar span {
    background: var(--pastel-green);
}

@media (max-width: 600px) and (max-height: 720px) {
    .carousel {
        --diameter: min(13.75rem, calc(100cqw - 5.5rem));
        margin-top: 1.5rem;
    }
}
</style>

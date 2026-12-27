<template>
    <div class="search-results" lang="nl">
        <div class="categories" role="group" aria-label="Categorieën">
            <button v-for="category in categories" :key="category.id" type="button"
                :aria-pressed="selectedCategory === category"
                @click="toggleCategory(category, $event)">
                <AppImage :src="`/images/${category.id}.webp`" alt="" />
                {{ category.label }}
            </button>
        </div>

        <hr>

        <div ref="results" class="results">
            <section v-if="query.trim()" class="suggestions">
                <h2>Suggesties</h2>
                <ul v-if="suggestions.length" class="white-card shadow">
                    <li v-for="item in suggestions" :key="item.term">
                        <component :is="result.tag" v-bind="result.attrs" class="result" @click="$emit('open', $event, item)">
                            <Icon :name="getIcon(item)" aria-hidden="true" />
                            {{ item.label ?? item.term }}
                            <Icon name="tabler:chevron-right" class="chevron" aria-hidden="true" />
                        </component>
                    </li>
                </ul>
                <p v-else role="status">Geen suggesties. Probeer een andere zoekterm.</p>
            </section>

            <section v-else-if="!selectedCategory" class="history">
                <h2>Zoekgeschiedenis</h2>
                <ul>
                    <li v-for="item in history.slice(0, 4)" :key="item.term">
                        <component :is="result.tag" v-bind="result.attrs" class="result white-card shadow"
                            @click="$emit('open', $event, item)">
                            <Icon name="tabler:history" aria-hidden="true" />
                            {{ item.label ?? item.term }}
                        </component>
                    </li>
                </ul>
            </section>

            <section v-if="selectedCategory" class="category-items">
                <header aria-live="polite">
                    <h2>{{ selectedCategory.label }}</h2>
                    <p>{{ categoryItems.length }} {{ categoryItems.length === 1 ? 'item' : 'items' }}</p>
                </header>
                <ul>
                    <li v-for="item in categoryItems" :key="item.term">
                        <component :is="result.tag" v-bind="result.attrs" class="result white-card shadow"
                            @click="$emit('open', $event, item)">
                            <Icon :name="getIcon(item)" class="item-icon" aria-hidden="true" />
                            <span>{{ item.label ?? item.term }}</span>
                            <Icon name="tabler:chevron-right" class="chevron" aria-hidden="true" />
                        </component>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<script setup>
import { NuxtLink } from '#components'
import { categories, getIcon, items, searchItems } from '~/data/search-items.js'

const props = defineProps({
    query: { type: String, required: true },
    history: { type: Array, required: true },
    selectable: Boolean,
})
const emit = defineEmits(['open', 'category-toggle'])

const result = computed(() => props.selectable
    ? { tag: 'button', attrs: { type: 'button' } }
    : { tag: NuxtLink, attrs: { to: '/situatie' } })
const results = ref(null)
const selectedCategory = shallowRef(null)
const suggestions = computed(() => searchItems(props.query))
const categoryItems = computed(() => items.filter(item => item.category === selectedCategory.value?.id))

function toggleCategory(category, event) {
    emit('category-toggle')
    selectedCategory.value = selectedCategory.value === category ? null : category
    event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

watch([() => props.query, selectedCategory], () => {
    results.value.scrollTop = 0
})
</script>

<style scoped>
.search-results {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 12rem;
    margin-inline: calc(-1 * var(--inline-padding));
}

.categories {
    display: flex;
    flex: none;
    gap: .5rem;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-padding-inline: var(--inline-padding);
    padding: .25rem var(--inline-padding) 1.25rem;
    margin-top: -.25rem;
}

.categories button {
    flex: 0 0 4.75rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .375rem;
    font: 400 var(--small-text)/1.15 cal-sans-ui, sans-serif;
    transition: opacity .15s ease;
}

.categories img {
    width: 100%;
    height: 2.875rem;
    object-fit: cover;
    border-radius: .875rem;
}

.categories button[aria-pressed="true"] {
    font-weight: 600;
    color: var(--blue);
}

.categories:has([aria-pressed="true"]) button[aria-pressed="false"] {
    opacity: .5;
}

hr {
    border: 0;
    margin-inline: var(--inline-padding);
    border-bottom: 1px solid var(--neutral-400);
}

.results {
    flex: 1;
    overflow-y: auto;
    padding: 1.25rem var(--inline-padding) var(--block-padding);
}

section + section {
    margin-top: 2rem;
}

h2 {
    font-weight: 600;
}

section > h2, header {
    margin-bottom: .875rem;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
}

.result {
    display: flex;
    align-items: center;
    gap: .5rem;
    color: var(--neutral-900);
    font: 400 var(--h3-size)/1.15 cal-sans-ui, sans-serif;
    text-align: left;
}

.result svg {
    flex: none;
    width: 1.125rem;
    height: 1.125rem;
}

.result .chevron {
    width: 1rem;
    height: 1rem;
    margin-left: auto;
}

.history ul {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem
}

.history .result {
    background: var(--neutral-100);
    padding: .625rem .875rem .625rem .75rem;
    border-radius: .875rem;
    color: var(--neutral-700);
}

.history svg {
    width: 1rem;
    height: 1rem;
}

.history svg :deep(path) {
    stroke-width: 1.125px;
}

.suggestions ul {
    padding: .1875rem .75rem;
    border-radius: .875rem;
    background: var(--neutral-100);
}

.suggestions li + li {
    border-top: 1px solid var(--neutral-200);
}

.suggestions .result {
    width: 100%;
    min-height: 2.625rem;
}

.category-items ul {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .5rem;
}

.category-items .result {
    width: 100%;
    height: 100%;
    padding: .875rem;
    gap: .375rem;
    background: var(--neutral-100);
    border-radius: 1.25rem;
}

.category-items span {
    font-size: var(--p-size);
    hyphens: auto;
    text-wrap: balance;
    overflow-wrap: anywhere;
}

.item-icon {
    width: 2rem !important;
    height: 2rem !important;
    padding: .33rem;
    border-radius: .75rem;
    background: var(--neutral-300);
    color: var(--neutral-700);
}

.item-icon :deep(path) {
    stroke-width: 1.5px;
}

@media (max-width: 374px) {
    .category-items .result {
        padding-inline: .5rem .375rem;
        gap: .25rem;
        font-size: var(--p-size);
    }

    .item-icon {
        width: 2rem;
        height: 2rem;
        padding: .25rem;
    }

    .category-items .chevron {
        width: .75rem;
        height: .75rem;
    }
}
</style>

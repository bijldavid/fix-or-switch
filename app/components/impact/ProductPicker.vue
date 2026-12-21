<template>
    <section class="product-picker" :class="{ searching }" @keydown.esc.prevent="setSearching(false)">
        <label for="impact-product">Om welk product gaat het?</label>
        <search class="item-search">
            <label class="field white-card shadow">
                <Icon :name="item && !searching ? getIcon(item) : 'tabler:search'" aria-hidden="true" />
                <input id="impact-product" ref="searchInput" type="search" placeholder="Zoek een item"
                    autocomplete="off" :value="searching ? query : term" @focus="setSearching(true)"
                    @input="query = $event.target.value" @keydown.enter.prevent="select(searchItems(query)[0])">
                <Icon v-if="item && !searching" name="tabler:pencil" class="edit-icon" aria-hidden="true" />
            </label>
            <button type="button" class="cancel" :inert="!searching" @click="setSearching(false)">
                <span>Annuleer</span>
            </button>
        </search>
        <SearchResults v-if="searching" selectable :query="query" :history="history"
            @category-toggle="searchInput.blur()" @open="(_, product) => select(product)" />
    </section>
</template>

<script setup>
import { findItem, getIcon, searchItems } from '~/data/search-items.js'

defineProps({ history: { type: Array, required: true } })
const term = defineModel({ type: String, required: true })
const searching = defineModel('searching', { type: Boolean, required: true })
const item = computed(() => findItem(term.value))
const { searchInput, query, setSearching } = useItemSearch(searching, { viewTransition: false })

function select(product) {
    if (!product) return
    term.value = product.term
    setSearching(false)
}
</script>

<style scoped>
.product-picker {
    display: flex;
    flex-direction: column;
    gap: .875rem;
}

.product-picker.searching {
    flex: 1;
}

/* Laat het veld meebewegen met de natuurlijke breedte van Annuleer. */
.item-search {
    gap: 0;
}

.cancel {
    display: grid;
    flex: none;
    grid-template-columns: 0fr;
    opacity: 0;
}

.cancel span {
    overflow: hidden;
    text-indent: .5rem;
}

.searching .cancel {
    grid-template-columns: 1fr;
    opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
    .cancel {
        transition: grid-template-columns var(--page-slide-duration) var(--page-slide-easing), opacity .1s ease;
    }

    .searching .cancel {
        transition-delay: 0s, .1s;
    }

    .search-results {
        animation: page-fade .2s ease-out;
    }
}

label {
    font: 500 var(--h2-size)/1.15 cal-sans-ui, sans-serif;
    color: var(--neutral-900);
    cursor: text;
}

.edit-icon {
    margin-left: auto;
}

.field:has(.edit-icon) input {
    padding-right: 3rem;
}
</style>

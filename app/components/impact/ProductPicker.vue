<template>
    <div class="product-picker" :class="{ searching }" @keydown.esc.prevent="setSearching(false)">
        <header>
            <h2><label for="impact-product">Om welk product gaat het?</label></h2>
            <p v-if="sessions.length">Kies een eerdere sessie of zoek een ander product.</p>
            <p v-else>Zoek een product of kies er een uit de lijst.</p>
            <search class="item-search">
                <div class="field white-card shadow">
                    <Icon name="tabler:search" aria-hidden="true" />
                    <input id="impact-product" ref="searchInput" v-model="query" type="search"
                        autocomplete="off" placeholder="Zoek een product" @focus="setSearching(true)"
                        @keydown.enter.prevent="select(searchItems(query)[0])">
                </div>
                <button type="button" class="cancel" :inert="!searching" @click="setSearching(false)">
                    <span>Annuleer</span>
                </button>
            </search>
        </header>
        <SearchResults v-if="searching" selectable :query="query" :history="history"
            @category-toggle="searchInput.blur()" @open="(_, product) => select(product)" />
        <template v-else>
            <section v-if="sessions.length">
                <h2>Uit je eerdere sessies</h2>
                <ul class="session-list">
                    <li v-for="session in sessions" :key="sessionId(session)">
                        <SessionCard class="suggestion" :item="session.item" :detail="sessionDateLabel(session)"
                            :to="sessionChoiceRoute(session)">
                            <span class="visually-hidden">Keuze vastleggen voor bekeken optie</span>
                            {{ session.label }} • {{ session.provider.name }}
                            <template #action>
                                <span class="add-choice" aria-hidden="true">
                                    <Icon name="tabler:plus" class="icon" />
                                </span>
                            </template>
                        </SessionCard>
                    </li>
                </ul>
            </section>
            <section>
                <h2>Veelgekozen producten</h2>
                <SearchChips :items="popularProducts" @open="(_, product) => select(product)" />
            </section>
        </template>
    </div>
</template>

<script setup>
import { findItem, searchItems } from '~/data/search-items.js'
import { sessionDateLabel, sessionId } from '~/data/session-history.js'
import { sessionChoiceRoute } from '~/utils/navigation.js'

defineProps({
    history: { type: Array, required: true },
    sessions: { type: Array, required: true },
})
const emit = defineEmits(['select'])
const popularProducts = ['Telefoon', 'Laptop', 'Boormachine', 'Waterkoker', 'Koptelefoon', 'Fiets'].map(findItem)
const { searchInput, query, searching, setSearching } = useItemSearch(ref(false), { viewTransition: false })

function select(product) {
    if (!product) return
    searchInput.value.blur()
    emit('select', product)
}
</script>

<style scoped>
.product-picker {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.product-picker.searching {
    flex: 1;
}

header p {
    margin-block: .5rem 1rem;
    line-height: 1.4;
}

section h2 {
    margin-bottom: .875rem;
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

.session-card.suggestion {
    overflow: hidden;
    padding-right: 0;
}

.add-choice {
    display: grid;
    place-items: center;
    align-self: stretch;
    flex: 0 0 2.375rem;
    margin-block: calc(-1 * var(--card-padding));
    margin-left: .5rem;
    border-left: 1px solid #fff;
    background: #f8f6f1;
    color: var(--neutral-900);
}

.add-choice .icon {
    width: 1.125rem;
    height: 1.125rem;
}
</style>

<template>
    <HistoryOverview v-slot="{ entries }" v-model="filters" title="Jouw favorieten" :by-date="byDate" :groups="groups"
        :count-label="results.length === 1 ? '1 favoriet' : results.length + ' favorieten'"
        :empty-message="savedProviders.length ? 'Geen favorieten met deze filters.' : 'Tik bij een aanbieder op het hartje om die hier te bewaren.'">
        <ul class="session-list">
            <li v-for="entry in entries" :key="entry.provider.to">
                <ProviderCard :provider="entry.provider" @click="openFavorite($event, entry)" />
            </li>
        </ul>
    </HistoryOverview>
</template>

<script setup>
import { getFavoriteCards, groupSessionsByDate, historyFlowOptions } from '~/data/session-history.js'
import { prototypeItem } from '~/data/search-items.js'

definePageMeta({
    layout: 'breadcrumbs',
    parentPage: 'profiel',
    headerTitle: 'Favorieten',
})

const { savedProviders, sessions, startSession } = useProviderHistory()
const groups = [{ id: 'flow', label: 'Type aanbod', icon: 'tabler:building-store', options: historyFlowOptions }]
const filters = ref({})
const results = computed(() => getFavoriteCards(savedProviders.value, filters.value.flow))
const byDate = computed(() => groupSessionsByDate(results.value))

function openFavorite(event, entry) {
    const session = sessions.value.find(visit => visit.flow === entry.flow && visit.id === entry.id)
    startSession(event, session?.item ?? prototypeItem, session)
}
</script>

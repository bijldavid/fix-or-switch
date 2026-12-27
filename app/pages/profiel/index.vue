<template>
    <main>
        <ProfileHeading class="identity" :title="profile.username.trim() || 'Gast'"
            description="Beheer je gegevens, voorkeuren, locatie en favorieten.">
            <div class="avatar white-card shadow">
                <AppImage v-if="profile.photo" :src="profile.photo" alt="" />
                <Icon v-else name="tabler:user" aria-hidden="true" />
            </div>
        </ProfileHeading>

        <ul class="session-list" aria-label="Profielonderdelen">
            <li v-for="section in profileSections" :key="section.id">
                <SessionCard :item="section" :to="'/profiel/' + section.id">
                    {{ section.summary(profile) }}
                </SessionCard>
            </li>
            <li>
                <SessionCard :item="{ term: 'Favorieten', icon: 'heart' }" to="/profiel/favorieten">
                    {{ favorites.length === 1 ? '1 bewaarde aanbieder' : favorites.length + ' bewaarde aanbieders' }}
                </SessionCard>
            </li>
        </ul>
    </main>
</template>

<script setup>
import { profileSections } from '~/data/profile.js'

definePageMeta({
    layout: 'breadcrumbs',
    headerTitle: 'Profiel',
})

const profile = useOnboarding()
const { favorites } = useProviderHistory()
</script>

<style scoped>
.identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .875rem;
    margin-bottom: 1.25rem;
    text-align: center;
}

.avatar {
    position: relative;
    display: grid;
    flex: none;
    place-items: center;
    width: 5rem;
    aspect-ratio: 1;
    border: .25rem solid var(--neutral-100);
    border-radius: 50%;
    background: var(--neutral-300);
    color: var(--neutral-700);
    font-size: 2rem;
}

.avatar img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    object-fit: cover;
}
</style>

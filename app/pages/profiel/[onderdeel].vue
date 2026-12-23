<template>
    <main>
        <form @submit.prevent="save">
            <ProfileHeading :title="section.title" :description="section.description" />

            <ProfilePersonalFields v-if="section.id === 'gegevens'" v-model:username="draft.username"
                v-model:photo="draft.photo" v-model:custom-photo="draft.customPhoto" v-model:pending="uploading" />
            <template v-else-if="section.id === 'voorkeuren'">
                <ProfilePreferences v-model="draft.preferences" />
                <hr>
                <ProfileRepair v-model="draft.repair" label="Zelf repareren" />
            </template>
            <ProfileLocation v-else v-model:location="draft.location" v-model:manual-location="draft.manualLocation" />

            <button type="submit" class="btn btn-primary" :class="{ 'btn-disabled': !canSave }" :disabled="!canSave">
                Wijzigingen opslaan
            </button>
        </form>
    </main>
</template>

<script setup>
import { getProfileSection, hasProfileChanges } from '~/data/profile.js'

definePageMeta({
    layout: 'breadcrumbs',
    parentPage: 'profiel',
    validate: route => !!getProfileSection(route.params.onderdeel),
    headerTitle: route => getProfileSection(route.params.onderdeel)?.term,
})

const section = getProfileSection(useRoute().params.onderdeel)
const profile = useOnboarding()
const draft = reactive({ ...profile.value, preferences: [...profile.value.preferences] })
const uploading = ref(false)
const canSave = computed(() => {
    if (uploading.value || !hasProfileChanges(profile.value, draft)) return false
    return section.id !== 'locatie' || !draft.manualLocation || hasOnboardingLocation(draft)
})
const backToProfile = usePreviousStep()

function save() {
    if (!canSave.value) return
    Object.assign(profile.value, draft, { username: draft.username.trim() })
    backToProfile()
}
</script>

<style scoped>
main,
form {
    display: flex;
    flex-direction: column;
    flex: 1;
}

/* Houd ook bij een lang formulier de onderruimte van het paneel onder de knop. */
main {
    margin-bottom: calc(-1 * var(--block-padding));
}

main:has(.location),
form:has(.location) {
    min-height: 0;
}

form {
    gap: 1.25rem;
}

hr {
    border: 0;
    border-top: 1px solid var(--neutral-400);
}

form :deep(.username) {
    padding-top: 0;
    border-top: 0;
}

.btn-primary {
    margin-top: auto;
}

@media (max-width: 600px) and (max-height: 720px) {
    main {
        padding-top: 1rem;
    }

    form {
        gap: 1rem;
    }
}
</style>

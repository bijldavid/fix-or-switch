<template>
    <OnboardingStep label="Zelf aan de slag" title="Ga jij graag zelf aan de slag?"
        description="We houden rekening met hoe graag jij zelf iets probeert te repareren.">
        <fieldset class="repair-options">
            <legend class="visually-hidden">Ga jij graag zelf aan de slag?</legend>
            <label v-for="option in options" :key="option.value" class="radio-card shadow"
                :class="{ 'white-card': onboarding.repair !== option.value }">
                <Icon :name="option.icon" class="icon" aria-hidden="true" />
                <span class="details">
                    <span>{{ option.label }}</span>
                    <span class="radio-description">{{ option.description }}</span>
                </span>
                <input v-model="onboarding.repair" type="radio" name="repair" :value="option.value">
            </label>
        </fieldset>
    </OnboardingStep>
</template>

<script setup>
definePageMeta({
    layout: 'onboarding',
    step: 3,
    parentPage: 'onboarding-voorkeuren',
})

const onboarding = useOnboarding()
const options = [
    {
        value: 'outsource',
        icon: 'fos:repair-person',
        label: 'Liever uitbesteden',
        description: 'Ik laat mijn spullen het liefst door iemand anders repareren.',
    },
    {
        value: 'guided',
        icon: 'tabler:book',
        label: 'Met een beetje hulp',
        description: 'Met een handleiding wil ik het best proberen.',
    },
    {
        value: 'myself',
        icon: 'tabler:tool',
        label: 'Zelf aan de slag',
        description: 'Ik vind het leuk om zelf dingen te repareren.',
    },
]
</script>

<style scoped>
.repair-options {
    display: grid;
    grid-auto-rows: 1fr;
    gap: .5rem;
}

.repair-options label {
    align-items: center;
    gap: .625rem;
    padding: .875rem;
}

.repair-options .details {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: .25rem;
}
</style>

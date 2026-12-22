<template>
    <OnboardingStep class="location-step" label="Jouw omgeving" title="Waar mogen we voor je zoeken?"
        description="Kies je huidige locatie of typ minstens 3 tekens. Deze demo gebruikt geen gps en zoomt altijd in op Amsterdam.">
        <ProfileLocation v-model:location="onboarding.location" v-model:manual-location="onboarding.manualLocation" />
    </OnboardingStep>
</template>

<script setup>
definePageMeta({
    layout: 'onboarding',
    step: 4,
    parentPage: 'onboarding-zelf-aan-de-slag',
})

const onboarding = useOnboarding()
</script>

<style scoped>
.location-step {
    height: 100%;
}
</style>

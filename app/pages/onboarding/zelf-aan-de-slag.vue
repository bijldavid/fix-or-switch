<template>
    <OnboardingStep label="Zelf aan de slag" title="Ga jij graag zelf aan de slag?"
        description="We houden rekening met hoe graag jij zelf iets probeert te repareren.">
        <ProfileRepair v-model="onboarding.repair" />
    </OnboardingStep>
</template>

<script setup>
definePageMeta({
    layout: 'onboarding',
    step: 3,
    parentPage: 'onboarding-voorkeuren',
})

const onboarding = useOnboarding()
</script>

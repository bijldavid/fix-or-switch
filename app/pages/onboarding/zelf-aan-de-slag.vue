<template>
    <OnboardingStep label="Repareren" title="Repareer je graag zelf?"
        description="Geef aan of je zelf wilt repareren, hulp wilt of het liever uitbesteedt.">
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

<template>
    <OnboardingStep label="Jouw voorkeuren" title="Wat vind jij belangrijk?"
        description="We stemmen onze suggesties af op wat jij belangrijk vindt.">
        <ProfilePreferences v-model="onboarding.preferences" />
    </OnboardingStep>
</template>

<script setup>
definePageMeta({
    layout: 'onboarding',
    step: 2,
    parentPage: 'onboarding-profiel',
})

const onboarding = useOnboarding()
</script>

<style scoped>
@media (max-width: 600px) and (max-height: 640px) {
    section.onboarding-step {
        padding-block: .5rem .25rem;
        gap: .5rem;
    }
}
</style>

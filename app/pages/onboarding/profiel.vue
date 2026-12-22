<template>
    <OnboardingStep label="Persoonlijke gegevens" title="Hoe mogen we je noemen?"
        description="Even kennismaken! Laten we Fix or Switch een beetje persoonlijker maken. Je kunt je profiel later altijd aanpassen.">
        <ProfilePersonalFields v-model:username="onboarding.username" v-model:photo="onboarding.photo"
            v-model:custom-photo="onboarding.customPhoto" />
    </OnboardingStep>
</template>

<script setup>
definePageMeta({
    layout: 'onboarding',
    step: 1,
    parentPage: 'index',
})

const onboarding = useOnboarding()
</script>

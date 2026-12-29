<template>
    <OnboardingStep label="Persoonlijke gegevens" title="Stel je profiel in"
        description="Vul je naam in of kies een profielfoto. Je kunt beide later aanpassen.">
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

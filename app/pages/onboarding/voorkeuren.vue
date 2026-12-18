<template>
    <OnboardingStep label="Jouw voorkeuren" title="Wat vind jij belangrijk?"
        description="We stemmen onze suggesties af op wat jij belangrijk vindt.">
        <fieldset class="preferences">
            <legend class="visually-hidden">Wat vind jij belangrijk?</legend>
            <label v-for="option in preferences" :key="option" class="radio-card shadow"
                :class="{ 'white-card': onboarding.preference !== option }">
                <span class="placeholder" aria-hidden="true"></span>
                <span class="caption">
                    <input v-model="onboarding.preference" type="radio" name="preference" :value="option" data-press-label>
                    {{ option }}
                </span>
            </label>
        </fieldset>
    </OnboardingStep>
</template>

<script setup>
definePageMeta({
    layout: 'onboarding',
    step: 2,
    parentPage: 'onboarding-profiel',
})

const onboarding = useOnboarding()
const preferences = ['Geld besparen', 'Duurzaamheid', 'Tijd besparen', 'Gemak', 'Kwaliteit', 'Dichtbij huis']
</script>

<style scoped>
.preferences {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .5rem;
    min-width: 0;
}

.preferences label {
    flex-direction: column;
    overflow: hidden;
}

.preferences label:has(input:checked) {
    outline: 1px solid var(--blue);
}

.preferences .placeholder {
    height: 4.25rem;
    background: var(--neutral-300);
}

@media (max-width: 600px) and (max-height: 640px) {
    .preferences .placeholder {
        height: 2.5rem;
    }
}

.preferences .caption {
    display: flex;
    flex: 1;
    align-items: center;
    gap: .625rem;
    padding: .75rem .875rem;
}

@media (max-width: 360px) {
    .preferences .caption {
        gap: .5rem;
        padding-inline: .625rem;
    }
}
</style>

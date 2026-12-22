<template>
    <OnboardingStep label="Jouw voorkeuren" title="Wat vind jij belangrijk?"
        description="We stemmen onze suggesties af op wat jij belangrijk vindt.">
        <fieldset class="preferences">
            <legend>
                Kies maximaal {{ limit }} opties
                <span class="counter" role="status" aria-atomic="true">
                    {{ onboarding.preferences.length }}/{{ limit }}<span class="visually-hidden"> gekozen</span>
                </span>
            </legend>
            <label v-for="option in options" :key="option" class="radio-card shadow"
                :class="{ 'white-card': !onboarding.preferences.includes(option) }">
                <img :src="`/images/${option}.webp`" width="1158" height="464" alt="" draggable="false">
                <span class="caption">
                    <input v-model="onboarding.preferences" type="checkbox" name="preferences" :value="option"
                        :disabled="atLimit && !onboarding.preferences.includes(option)" data-press-label>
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
const options = ['Geld besparen', 'Duurzaamheid', 'Tijd besparen', 'Gemak', 'Kwaliteit', 'Dichtbij huis']
const limit = 3
const atLimit = computed(() => onboarding.value.preferences.length >= limit)
</script>

<style scoped>
.preferences {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: .5rem;
    min-width: 0;
}

.preferences legend {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: .75rem;
    font: 500 var(--h2-size) cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

.counter {
    font-size: var(--p-size);
    color: var(--neutral-600);
    font-weight: 400;
}

.preferences label {
    flex-direction: column;
    overflow: hidden;
}

.preferences label:has(input:checked) {
    outline: 1px solid var(--blue);
}

.preferences label:has(input:disabled) {
    opacity: .5;
    cursor: not-allowed;
}

.preferences input[type="checkbox"] {
    border-radius: .3125rem;
}

.preferences img {
    width: 100%;
    height: auto;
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

@media (max-width: 600px) and (max-height: 640px) {
    section.onboarding-step {
        padding-block: .5rem .25rem;
        gap: .5rem;
    }

    .preferences legend {
        margin-bottom: .5rem;
    }

    .preferences .caption {
        padding-block: .375rem;
    }
}
</style>

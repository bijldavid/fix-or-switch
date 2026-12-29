<template>
    <div class="app-shell onboarding">
        <AppHeader @back="navigateBack">
            <div class="progress" role="progressbar" aria-label="Voortgang"
                :aria-valuemax="steps.length" :aria-valuenow="step" :aria-valuetext="`Stap ${step} van ${steps.length}`">
                <span v-for="number in steps.length" :key="number" :class="{ complete: number <= step }"></span>
                <p>{{ step }} / {{ steps.length }}</p>
            </div>
        </AppHeader>

        <main>
            <form id="onboarding-form" ref="content" class="page-container" @submit.prevent="advance">
                <slot />
            </form>

            <footer>
                <button type="submit" form="onboarding-form" class="btn btn-primary"
                    :class="{ 'btn-disabled': !canAdvance }" :disabled="!canAdvance">
                    {{ step === steps.length ? 'Profiel opslaan' : 'Volgende' }}
                </button>
                <button type="button" class="skip" @click="skip">
                    Vraag overslaan
                    <Icon name="tabler:chevron-right" class="icon" aria-hidden="true" />
                </button>
            </footer>
        </main>
    </div>
</template>

<script setup>
const steps = [
    { next: '/onboarding/voorkeuren', fields: ['username', 'photo'] },
    { next: '/onboarding/zelf-aan-de-slag', fields: ['preferences'] },
    { next: '/onboarding/locatie', fields: ['repair'] },
    { next: '/voorbereiden', fields: ['location', 'manualLocation'], isComplete: hasOnboardingLocation },
]

const route = useRoute()
const step = computed(() => route.meta.step)
const currentStep = computed(() => steps[step.value - 1])
const content = ref(null)
const onboarding = useOnboarding()
const canAdvance = computed(() => {
    const { fields, isComplete } = currentStep.value
    if (isComplete) return isComplete(onboarding.value)
    return fields.some(field => {
        const answer = onboarding.value[field]
        return Array.isArray(answer) ? answer.length > 0 : answer.trim() !== ''
    })
})
const navigateBack = usePreviousStep()

watch(step, () => content.value?.scrollTo(0, 0), { flush: 'post' })

function advance() {
    if (canAdvance.value) return navigateTo(currentStep.value.next)
}

function skip() {
    if (step.value === 1 && onboarding.value.customPhoto) {
        URL.revokeObjectURL(onboarding.value.customPhoto)
        onboarding.value.customPhoto = ''
    }
    for (const field of currentStep.value.fields) {
        onboarding.value[field] = Array.isArray(onboarding.value[field]) ? [] : ''
    }
    return navigateTo(currentStep.value.next)
}
</script>

<style scoped>
.app-shell.onboarding {
    padding-inline: 0;
    overflow: clip;
}

@media (max-width: 600px) {
    .app-shell.onboarding {
        padding-top: 1rem;
    }
}

.progress {
    grid-column: 2 / -1;
    align-self: center;
    display: flex;
    align-items: center;
    gap: .5rem;
    margin-left: 1rem;
}

.progress span {
    flex: 1;
    height: .25rem;
    border-radius: 9999px;
    background: var(--neutral-400);
    transition: background-color var(--page-slide-duration) ease;
}

.progress span.complete {
    background: var(--blue);
}

.progress p {
    width: 1.75rem;
    text-align: right;
}

main {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
}

.page-container {
    position: relative;
    flex: 1;
    overflow: hidden auto;
    overflow-anchor: none;
}

footer {
    display: flex;
    flex-direction: column;
    gap: .75rem;
    margin-top: auto;
    padding: .5rem var(--inline-padding) 0;
}

.skip {
    display: flex;
    align-self: center;
    align-items: center;
    gap: .25rem;
    padding: .5rem;
    font: 400 var(--p-size) cal-sans-ui, sans-serif;
    color: var(--blue);
}

.skip .icon {
    width: .875rem;
    height: .875rem;
}

@media (max-width: 600px) and (max-height: 720px) {
    .app-shell.onboarding {
        padding-bottom: 1rem;
    }

    footer {
        gap: .5rem;
    }
}
</style>

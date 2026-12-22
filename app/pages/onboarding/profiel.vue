<template>
    <OnboardingStep label="Persoonlijke gegevens" title="Hoe mogen we je noemen?"
        description="Even kennismaken! Laten we Fix or Switch een beetje persoonlijker maken. Je kunt je profiel later altijd aanpassen.">
        <div class="username">
            <label for="username">Gebruikersnaam</label>
            <div class="select-field">
                <input id="username" v-model="onboarding.username" type="text" name="username"
                    placeholder="David Bijl" autocomplete="username">
            </div>
        </div>

        <fieldset>
            <legend>Kies een profielfoto</legend>
            <div class="photos">
                <label v-for="photo in photos" :key="photo.src" class="photo shadow">
                    <ClearableRadio v-model="onboarding.photo" name="photo" class="visually-hidden"
                        :value="photo.src" :aria-label="photo.label" @change="photoError = false" />
                    <img :src="photo.src" alt="">
                </label>

                <label class="upload shadow" :class="{ 'has-photo': onboarding.customPhoto }">
                    <input type="file" accept="image/*" class="visually-hidden" aria-label="Eigen foto kiezen"
                        @change="choosePhoto">
                    <Icon :name="onboarding.customPhoto ? 'tabler:pencil' : 'tabler:plus'" aria-hidden="true" />
                </label>
            </div>
            <p v-if="photoError" role="alert">Deze afbeelding kan niet worden geopend. Kies een andere foto.</p>
        </fieldset>
    </OnboardingStep>
</template>

<script setup>
definePageMeta({
    layout: 'onboarding',
    step: 1,
    parentPage: 'index',
})

const onboarding = useOnboarding()
const photoError = ref(false)
const profilePhotos = [
    { src: '/images/elektronica-pfp.webp', label: 'Koptelefoon' },
    { src: '/images/muziek-pfp.webp', label: 'Gitaar' },
    { src: '/images/meubels-pfp.webp', label: 'Fauteuil' },
    { src: '/images/gereedschap-pfp.webp', label: 'Steeksleutel' },
    { src: '/images/kleding-pfp.webp', label: 'T-shirt' },
    { src: '/images/keuken-pfp.webp', label: 'Blender' },
    { src: '/images/baby-pfp.webp', label: 'Babyfles' },
]
const photos = computed(() => {
    const src = onboarding.value.customPhoto
    return src ? [...profilePhotos, { src, label: 'Eigen foto' }] : profilePhotos
})

async function choosePhoto(event) {
    const input = event.currentTarget
    const file = input.files[0]
    if (!file) return

    const image = new Image()
    image.src = URL.createObjectURL(file)
    const valid = await image.decode().then(() => true, () => false)
    if (!input.isConnected || input.files[0] !== file) return URL.revokeObjectURL(image.src)

    input.value = ''
    photoError.value = !valid
    if (!valid) return URL.revokeObjectURL(image.src)

    if (onboarding.value.customPhoto) URL.revokeObjectURL(onboarding.value.customPhoto)
    onboarding.value.customPhoto = image.src
    onboarding.value.photo = image.src
}
</script>

<style scoped>
.username {
    padding-block: 1.25rem;
    border-block: 1px solid var(--neutral-400);
}

@media (max-width: 600px) and (max-height: 640px) {
    .username {
        padding-block: .625rem;
    }
}

.username label,
legend {
    font: 500 var(--h2-size)/1.15 cal-sans-ui, sans-serif;
    color: var(--neutral-900);
}

.username input::placeholder {
    font-size: var(--h3-size);
    color: var(--neutral-600);
}

@supports (-webkit-touch-callout: none) {
    .username input[type="text"] {
        font-size: 16px;
    }
}

.photos {
    position: relative;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: .5rem;
    margin-top: .5rem;
}

.photos label {
    position: relative;
    display: grid;
    place-items: center;
    width: 100%;
    aspect-ratio: 1;
    border-radius: 1.25rem;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}

.photo {
    border: .25rem solid var(--neutral-100);
}

.photo img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 1rem;
}

.photo:has(:checked) {
    border-color: var(--blue);
}

.photos label:has(input:focus-visible) {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
}

.photo:has(:checked)::after {
    content: "";
    position: absolute;
    top: .25rem;
    right: .25rem;
    width: 1rem;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--neutral-100) url('/images/checkmark-blue.svg') center / 55% no-repeat;
}

.upload {
    background: var(--blue);
    color: var(--neutral-100);
    font-size: 2rem;
}

.upload.has-photo {
    position: absolute;
    right: .25rem;
    bottom: .25rem;
    width: 2rem;
    border-radius: 50%;
    font-size: 1rem;
}

fieldset p {
    margin-top: .5rem;
    color: var(--neutral-700);
}
</style>

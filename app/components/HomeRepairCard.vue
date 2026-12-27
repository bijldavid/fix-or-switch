<template>
    <a class="guide-card white-card shadow" :href="guide.href" target="_blank" rel="noopener noreferrer">
        <div class="thumbnail" aria-hidden="true">
            <AppImage v-if="guide.image" :src="guide.image" alt="" />
            <Icon v-else :name="guide.icon" class="placeholder" />
        </div>
        <div class="description">
            <h3>{{ guide.title }}</h3>
            <p class="sub-title">{{ guide.source }}</p>
            <p>{{ guide.description }}</p>
            <div class="label-container">
                <span>
                    <Icon :name="guide.type === 'Video' ? 'tabler:brand-youtube-filled' : 'tabler:book-filled'"
                        aria-hidden="true" />
                    {{ guide.type }}
                </span>
                <span>
                    <Icon name="tabler:chart-bar" aria-hidden="true" />
                    {{ guide.difficulty }}
                </span>
            </div>
        </div>
        <Icon name="tabler:external-link" class="external-link" aria-hidden="true" />
        <span class="visually-hidden">Opent in een nieuw tabblad</span>
    </a>
</template>

<script setup>
defineProps({
    guide: { type: Object, required: true },
})
</script>

<style scoped>
.guide-card {
    position: relative;
    display: grid;
    grid-template-columns: 28% minmax(0, 1fr);
    gap: .875rem;
    padding: .875rem;
    border-radius: 1.25rem;
    background: var(--neutral-100);
    color: var(--neutral-900);
}

.thumbnail {
    position: relative;
    display: grid;
    place-items: center;
    border-radius: .875rem;
    overflow: hidden;
    background: var(--neutral-300);
    color: var(--neutral-700);
}

.thumbnail img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.placeholder {
    width: 2rem;
    height: 2rem;
}

.description {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: .5rem;
}

h3 {
    padding-right: 1.5rem;
    line-height: 1.4em;
}

p {
    color: inherit;
    line-height: 1.4em;
}

.sub-title {
    margin-top: -.25rem;
    color: var(--neutral-600);
}

.label-container {
    display: flex;
    flex-wrap: wrap;
    gap: .375rem;
    margin-top: auto;
}

.label-container span {
    display: flex;
    align-items: center;
    gap: .25rem;
    padding: .2rem .4rem;
    border-radius: .25rem;
    background: var(--neutral-200);
    font-size: var(--small-text);
}

.label-container :deep(svg) {
    width: .875rem;
    height: .875rem;
}

.external-link {
    position: absolute;
    top: .875rem;
    right: .875rem;
    width: 1rem;
    height: 1rem;
}

@media (max-width: 360px) {
    .guide-card {
        grid-template-columns: 23% minmax(0, 1fr);
        gap: .625rem;
        padding: .75rem;
    }
}
</style>

<template>
    <footer>
        <nav aria-label="Hoofdnavigatie">
            <ul>
                <li v-for="tab in navigationTabs" :key="tab.to">
                    <NuxtLink :to="demoTabPath(route, tab.to)" :class="{ active: route.path.startsWith(tab.to + '/') }">
                        <Icon :name="tab.icon" class="icon" aria-hidden="true" />
                        {{ tab.label }}
                    </NuxtLink>
                </li>
            </ul>
        </nav>
    </footer>
</template>

<script setup>
import { demoTabPath, navigationTabs } from '~/utils/navigation.js'

const route = useRoute()
</script>

<style scoped>
footer {
    background: rgba(255, 255, 255, 0.5);
    padding: 1rem 2rem;
    backdrop-filter: blur(5px);
    transition: opacity 0.25s ease, visibility 0s linear;
}

main.searching ~ footer {
    position: absolute;
    bottom: 0;
    width: 100%;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.25s ease, visibility 0s linear 0.25s;
}

ul {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

a {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .25rem;
    line-height: 1rem;
}

a:is([aria-current="page"], .active) {
    color: var(--blue);
    font-weight: 600;
}

.icon {
    height: 1.5rem;
    width: 1.5rem;
}

a:is([aria-current="page"], .active) .icon :deep(path) {
    stroke-width: 1.75px;
}

.icon :deep(path) {
    stroke-width: 1.35px;
}
</style>

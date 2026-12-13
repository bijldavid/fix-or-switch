<template>
    <footer>
        <nav>
            <ul>
                <li>
                    <a href="#">
                        <Icon name="tabler:home" class="icon" />
                        <p>Home</p>
                    </a>
                </li>
                <li>
                    <a href="#">
                        <Icon name="tabler:receipt" class="icon" />
                        <p>Sessies</p>
                    </a>
                </li>
                <li>
                    <a href="#">
                        <Icon name="tabler:user" class="icon" />
                        <p>Profiel</p>
                    </a>
                </li>
            </ul>
        </nav>
    </footer>
</template>

<style scoped>
    footer {
        position: sticky;
        bottom: 0;
        left: 0;
        width: 100%;
        background: rgba(255, 255, 255, 0.5);
        padding: 1rem 2rem;
        backdrop-filter: blur(5px);
        transition: opacity 0.25s ease, visibility 0s linear;
    }

    main.searching ~ footer {
        position: absolute;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: opacity 0.25s ease, visibility 0s linear 0.25s;
    }

    footer nav ul {
        display: flex;
        justify-content: space-around;
        align-items: center;
    }

    footer nav ul li a {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.25rem;
    }

    footer nav ul li a .icon {
        height: 1.5rem;
        width: 1.5rem;
    }

    footer nav ul li a .icon :deep(path) {
        vector-effect: non-scaling-stroke;
        stroke-width: 1.35px;
    }
</style>

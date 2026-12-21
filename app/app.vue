<template>
    <div class="page-stack" :class="{ 'is-back': isBack, 'tab-switch': isTabSwitch }"
        @pointerdown.capture="animateButtonSheen" @click.capture="animatePress">
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>

<script setup>
import '~/assets/css/reset.css'
import '~/assets/css/general.css'
import '~/assets/css/select-field.css'
import '~/assets/css/item-search.css'
import '~/assets/css/interactions.css'
import '~/assets/css/page-transitions.css'
import '~/assets/css/fonts.css'
import { animateButtonSheen, animatePress } from '~/utils/press-feedback.js'

const { isBack, isTabSwitch } = useNavigationDirection()
</script>

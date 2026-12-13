<template>
    <div class="page-stack" :class="{ 'is-back': isBack, 'tab-switch': isTabSwitch }">
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>

<script setup>
import '~/assets/css/reset.css'
import '~/assets/css/general.css'
import '~/assets/css/select-field.css'
import '~/assets/css/page-transitions.css'
import '~/assets/css/fonts.css'

const { isBack, isTabSwitch } = useNavigationDirection()
</script>

<template>
  <div class="relative min-h-screen">
    <RouterView />
    <BottomNav v-if="showNav" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BottomNav from './components/BottomNav.vue'
const route = useRoute()
const showNav = computed(() =>
  ['home', 'add', 'profile', 'detail', 'edit'].includes(route.name)
)
</script>

<style scoped>

</style>

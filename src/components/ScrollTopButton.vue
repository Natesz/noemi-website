<template>
  <Transition name="fade">
    <button
      v-show="visible"
      @click="toTop"
      aria-label="Vissza az oldal tetejére"
      class="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-primary text-white shadow-lg
             flex items-center justify-center hover:bg-primary-dark transition-colors
             focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-light/60"
    >
      <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 15l6-6 6 6" />
      </svg>
    </button>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const visible = ref(false)
const onScroll = () => { visible.value = window.scrollY > 500 }
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s, transform 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(8px); }
</style>

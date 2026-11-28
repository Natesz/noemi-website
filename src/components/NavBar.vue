<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-line transition-shadow duration-300"
    :class="{ 'shadow-sm': scrolled }"
  >
    <div class="max-w-6xl mx-auto px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2 sm:gap-4 min-w-0">
        <RouterLink :to="{ path: '/' }" class="flex items-center gap-2 sm:gap-3 shrink-0">
          <BrandLogo class="w-10 h-10 sm:w-12 sm:h-12" />
          <span class="flex flex-col leading-tight">
            <span class="font-serif text-lg sm:text-xl font-semibold text-heading whitespace-nowrap">Nyevelka Noémi</span>
            <span class="text-[10px] sm:text-xs tracking-[0.12em] uppercase text-primary font-semibold whitespace-nowrap">Online logopédus</span>
          </span>
        </RouterLink>
        <SocialLinks small />
      </div>

      <nav class="hidden xl:flex items-center gap-7">
        <RouterLink
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="text-base font-medium text-text-main hover:text-primary transition-colors"
        >
          {{ link.label }}
        </RouterLink>
        <a :href="bookingUrl" target="_blank" rel="noopener" class="btn-primary text-base py-2.5 px-6">
          Időpontot foglalok
        </a>
      </nav>

      <button
        @click="menuOpen = !menuOpen"
        class="xl:hidden p-1.5 rounded-lg text-heading hover:bg-bg-soft"
        :aria-expanded="menuOpen"
        aria-label="Menü"
      >
        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path v-if="!menuOpen" stroke-linecap="round" stroke-width="2" d="M4 7h16M4 12h16M4 17h16" />
          <path v-else stroke-linecap="round" stroke-width="2" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <Transition name="slide-down">
      <nav v-if="menuOpen" class="xl:hidden border-t border-line bg-white px-5 pb-5 flex flex-col">
        <RouterLink
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          @click="menuOpen = false"
          class="py-3 text-lg font-medium text-text-main border-b border-line"
        >
          {{ link.label }}
        </RouterLink>
        <a :href="bookingUrl" target="_blank" rel="noopener" class="btn-primary text-center mt-4" @click="menuOpen = false">
          Időpontot foglalok
        </a>
      </nav>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import BrandLogo from './BrandLogo.vue'
import SocialLinks from './SocialLinks.vue'
import { bookingUrl } from '../data/contact'

const menuOpen = ref(false)
const scrolled = ref(false)

const links = [
  { label: 'Miben segítek', to: { path: '/', hash: '#segitek' } },
  { label: 'Rólam',         to: { path: '/', hash: '#rolam' } },
  { label: 'Árak',          to: { path: '/', hash: '#arak' } },
  { label: 'Az órák',       to: { path: '/', hash: '#orak' } },
]

function handleScroll() {
  scrolled.value = window.scrollY > 20
}
onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active { transition: all 0.25s ease; overflow: hidden; }
.slide-down-enter-from,
.slide-down-leave-to { max-height: 0; opacity: 0; }
.slide-down-enter-to,
.slide-down-leave-from { max-height: 500px; opacity: 1; }
</style>

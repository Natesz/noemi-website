<template>
  <footer class="bg-heading text-white/75">
    <div class="max-w-5xl mx-auto px-5 py-14">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10">

        <div>
          <div class="flex items-center gap-3 mb-4">
            <BrandLogo class="w-12 h-12" />
            <div>
              <p class="font-serif text-xl font-semibold text-white leading-none">Nyevelka Noémi</p>
              <p class="text-xs tracking-[0.14em] uppercase text-primary-light font-semibold mt-1.5">Online logopédus</p>
            </div>
          </div>
        </div>

        <div>
          <p class="text-xs font-semibold tracking-[0.15em] uppercase text-white mb-4">Elérhetőség</p>
          <ul class="space-y-3">
            <li>
              <a :href="`mailto:${email}`" class="hover:text-white underline-offset-4 hover:underline break-all">{{ email }}</a>
            </li>
            <li>
              <a :href="facebook.url" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 hover:text-white hover:underline underline-offset-4">
                <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                {{ facebook.label }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p class="text-xs font-semibold tracking-[0.15em] uppercase text-white mb-4">Dokumentumok</p>
          <nav class="flex flex-col gap-2.5 text-sm">
            <RouterLink v-for="link in legalLinks" :key="link.label" :to="link.to" class="hover:text-white w-fit">
              {{ link.label }}
            </RouterLink>
            <button @click="reopen" class="text-left hover:text-white w-fit">Sütibeállítások</button>
          </nav>
        </div>

      </div>

      <p class="mt-12 pt-6 border-t border-white/10 text-xs text-white/50 text-center">
        © {{ new Date().getFullYear() }} Nyevelka Noémi
      </p>
    </div>
  </footer>
</template>

<script setup>
import BrandLogo from './BrandLogo.vue'
import { useCookieConsent } from '../composables/useCookieConsent'
import { email, facebook } from '../data/contact'

const { reopen } = useCookieConsent()

const legalLinks = [
  { label: 'Impresszum', to: '/impresszum' },
  { label: 'Adatkezelési tájékoztató', to: '/adatkezelesi-tajekoztato' },
  { label: 'ÁSZF', to: '/aszf' },
  { label: 'Sütikezelés', to: '/suti' },
]
</script>

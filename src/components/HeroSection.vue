<template>
  <section class="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-b from-white to-primary-soft/60">
    <div class="relative max-w-6xl mx-auto px-5">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

        <div class="text-center md:text-left order-2 md:order-1">
          <p class="section-label">Online logopédus</p>
          <h1 class="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-heading leading-tight mb-6">
            Szia, <span class="text-primary">Noémi</span> vagyok
          </h1>
          <p class="text-xl text-text-main leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
            Online logopédiai foglalkozásokat tartok gyerekeknek és felnőtteknek – egyénre szabottan, a saját tempódban.
          </p>

          <a :href="bookingUrl" target="_blank" rel="noopener" class="btn-primary text-lg px-10 py-4">
            Időpontot foglalok
          </a>
          <p class="text-sm text-muted mt-3">A szabad időpontokat az űrlapon látod.</p>
        </div>

        <div class="flex justify-center md:justify-end order-1 md:order-2">
          <div class="relative">
            <div class="absolute -bottom-4 -right-4 w-full h-full rounded-[2rem] bg-primary-light/40" />
            <img
              src="/noemi-hero.jpg"
              alt="Nyevelka Noémi logopédus"
              width="900" height="1200"
              class="relative w-64 sm:w-80 lg:w-96 aspect-[3/4] object-cover rounded-[2rem] shadow-lg"
            />
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { bookingUrl } from '../data/contact'
</script>

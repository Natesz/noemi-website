<template>
  <section id="orak" class="py-20 bg-bg-soft">
    <div class="max-w-5xl mx-auto px-5">
      <h2 class="section-title">Milyen egy óra?</h2>
      <div class="section-divider mb-12"></div>

      <!-- Az órák jellege -->
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <li
          v-for="item in traits"
          :key="item.title"
          class="bg-white rounded-2xl p-6 ring-1 ring-line flex items-start gap-4"
          :class="{ 'sm:col-span-2': item.wide }"
        >
          <span class="text-3xl leading-none flex-shrink-0" aria-hidden="true">{{ item.icon }}</span>
          <span>
            <span class="block font-serif text-xl font-semibold text-heading">{{ item.title }}</span>
            <span class="block text-text-main mt-1">{{ item.text }}</span>
          </span>
        </li>
      </ul>

      <!-- Hogyan kezdjük -->
      <h3 class="font-serif text-2xl font-semibold text-center mt-16 mb-8">Hogyan kezdjük?</h3>
      <ol class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <li v-for="(step, i) in steps" :key="step.title" class="bg-white rounded-2xl p-7 ring-1 ring-line text-center">
          <span class="w-12 h-12 rounded-full bg-primary text-white font-serif text-2xl font-semibold flex items-center justify-center mx-auto mb-4">
            {{ i + 1 }}
          </span>
          <p class="font-serif text-xl font-semibold text-heading mb-2">{{ step.title }}</p>
          <p class="text-text-main">{{ step.text }}</p>
        </li>
      </ol>

      <div class="text-center mt-12">
        <a :href="bookingUrl" target="_blank" rel="noopener" class="btn-primary text-lg px-10 py-4">
          Időpontot foglalok
        </a>
        <p class="text-sm text-muted mt-3">A szabad időpontokat az űrlapon látod.</p>
        <p class="text-sm text-muted mt-6">
          Az időpontot legalább 24 órával előtte díjmentesen lemondhatod vagy áthelyezheted.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { bookingUrl } from '../data/contact'

const traits = [
  { icon: '🎯', title: 'Egyénre szabva', text: 'Minden óra a te terápiás céljaidra épül, a saját tempódban.' },
  { icon: '💬', title: 'Spontán beszélgetés', text: 'A gyakorlás kötetlen beszélgetésből indul, nem száraz feladatsorból.' },
  { icon: '🧩', title: 'Játékosan', text: 'Gyerekeknél játékos feladatokkal dolgozunk.' },
  { icon: '📝', title: 'Házi feladat', text: 'Minden alkalom után kapsz házi feladatot, hogy otthon is gyakorolhass.' },
  { icon: '😄', title: 'Sokat nevetünk', text: 'A humor nem áll messze tőlem – az óráinkon sokat szoktunk nevetni.', wide: true },
]

const steps = [
  { title: 'Kitöltöd az űrlapot', text: 'és kiválasztasz egy szabad időpontot a felmérésre.' },
  { title: 'Visszaigazolom', text: 'e-mailben, a Zoom-linkkel együtt.' },
  { title: 'Az első alkalom', text: 'A felmérés után megbeszéljük az egyéni célokat és a terápia menetét.' },
]
</script>

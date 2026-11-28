<template>
  <section id="menete" class="py-20 bg-bg-soft">
    <div class="max-w-5xl mx-auto px-5">
      <h2 class="section-title">Hogyan működik?</h2>
      <div class="section-divider mb-12"></div>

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

const steps = [
  { title: 'Kitöltöd az űrlapot', text: 'és kiválasztasz egy szabad időpontot a felmérésre.' },
  { title: 'Visszaigazolom', text: 'e-mailben, a Zoom-linkkel együtt.' },
  { title: 'Találkozunk online', text: 'A felmérés után megbeszéljük, hogyan tovább.' },
]
</script>

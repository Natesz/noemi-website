<template>
  <section id="segitek" class="py-20 bg-white">
    <div class="max-w-4xl mx-auto px-5">
      <h2 class="section-title">Miben tudok segíteni?</h2>
      <div class="section-divider"></div>
      <p class="section-subtitle">Egyéni, online foglalkozások – Zoomon, otthonról.</p>

      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <li
          v-for="item in items"
          :key="item.title"
          class="flex items-start gap-4 bg-bg-soft rounded-2xl p-5 ring-1 ring-line"
        >
          <span class="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <span>
            <span class="block text-lg font-medium text-heading leading-snug">{{ item.title }}</span>
            <span v-if="item.note" class="block text-sm text-muted mt-0.5">{{ item.note }}</span>
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
// A lista Noémi Facebook-posztjából ("Miben tudok segíteni logopédusként?").
const items = [
  { title: 'Artikulációs terápia', note: 'hangcsere, hanghiány' },
  { title: 'Nyelvlökéses nyelés terápia', note: '8–9 éves kortól' },
  { title: 'Beszédtechnika' },
  { title: 'Beszédészlelés- és beszédértés-terápia' },
  { title: 'Komplex nyelvi fejlesztés' },
  { title: 'Nyelvi késés terápia, beszédindítás' },
  { title: 'Iskola-előkészítő foglalkozások' },
  { title: 'A beszédfolyamatosság zavarai', note: 'hadarás, dadogás' },
]
</script>

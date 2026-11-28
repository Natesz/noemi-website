<template>
  <section id="rolam" class="py-20 bg-bg-soft">
    <div class="max-w-5xl mx-auto px-5">
      <h2 class="section-title">Rólam</h2>
      <div class="section-divider mb-12"></div>

      <div class="grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
        <div class="md:col-span-2 flex justify-center">
          <img
            src="/noemi-rolam.jpg"
            alt="Noémi egy nagy, száj formájú bábbal"
            width="800" height="1067" loading="lazy"
            class="w-64 sm:w-72 aspect-[3/4] object-cover rounded-[2rem] shadow-md"
          />
        </div>

        <div class="md:col-span-3 space-y-4 text-lg leading-relaxed">
          <p>
            2018-ban végeztem az ELTE Bárczi Gusztáv Gyógypedagógiai Karán, logopédia és
            szomatopedagógia szakirányon.
          </p>
          <p>
            Fontos számomra, hogy a tanítványaim önazonosan tudják kifejezni magukat, és elérjék
            az egyéni céljaikat – hiszen a beszéd <strong class="text-heading">örömteli kapcsolódás</strong>.
          </p>
          <p>
            Pályafutásom során lehetőségem volt Németországban magyar nyelven logopédiai
            fejlesztést tartani kint élő magyaroknak. Azóta is online, magyar nyelven tartok
            foglalkozásokat a világ számos országában élő magyaroknak.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
        <div class="bg-white rounded-2xl p-7 ring-1 ring-line">
          <h3 class="font-serif text-xl font-semibold mb-4">Végzettségeim</h3>
          <ul class="space-y-3">
            <li v-for="q in qualifications" :key="q">
              <p class="font-medium text-heading">{{ q }}</p>
              <p class="text-sm text-muted">ELTE Bárczi Gusztáv Gyógypedagógiai Kar, 2018</p>
            </li>
          </ul>
        </div>

        <div class="bg-white rounded-2xl p-7 ring-1 ring-line">
          <h3 class="font-serif text-xl font-semibold mb-4">Legutóbbi továbbképzéseim</h3>
          <ul class="space-y-3">
            <li v-for="t in visibleTrainings" :key="t.date + t.title" class="flex gap-3">
              <span class="text-sm font-semibold text-primary whitespace-nowrap pt-0.5">{{ t.date }}</span>
              <span class="text-text-main leading-snug">{{ t.title }}</span>
            </li>
          </ul>
          <button
            @click="expanded = !expanded"
            class="mt-4 text-sm font-medium text-primary hover:text-primary-dark underline underline-offset-4"
          >
            {{ expanded ? 'Kevesebb' : `Mind a ${trainings.length} továbbképzés` }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const qualifications = ['Logopédus', 'Gyógypedagógus – szomatopedagógus']

const expanded = ref(false)
const trainings = [
  { date: '2026. 05.', title: 'Hangképzési zavarok és csőfonáció a logopédiában (Kelemen Márta)' },
  { date: '2026. 02.', title: 'Nyelvlökéses nyelés a gyakorlatban 1–2. (Cseh-Márton Réka)' },
  { date: '2025. 08.', title: 'A bizalom megteremtése a beszélgetésekben' },
  { date: '2025. 06.', title: 'Koragyermekkori dadogás szupervízió (Fehérné Kovács Zsuzsanna)' },
  { date: '2024. 03.', title: 'Dadogásterápia (Bognár Judit)' },
  { date: '2024. 02.', title: 'Beszédre-fel: Légzés (Balás Eszter)' },
  { date: '2023. 11.', title: 'Beszédépítő workshop (Kovács Ágnes)' },
  { date: '2023. 05.', title: 'Artikulációs praktikák a gyakorlatban (S. Peternék Magdolna)' },
  { date: '2023. 03.', title: 'BSZM és BHE-képzés (Havadi-Nagy Mariann)' },
  { date: '2023. 02.', title: 'Mindig R-re vágytam (S. Peternék Magdolna)' },
  { date: '2023. 02.', title: 'A hangtani tudatosság fejlesztése (Hang-lépcső)' },
  { date: '2022. 10.', title: 'Nyelvlökéses nyelés, Állkapocs tréning (Banó Zsuzsanna)' },
]
const visibleTrainings = computed(() => (expanded.value ? trainings : trainings.slice(0, 3)))
</script>

<template>
  <section id="arak" class="py-20 bg-white">
    <div class="max-w-4xl mx-auto px-5">
      <h2 class="section-title">Árak</h2>
      <div class="section-divider"></div>
      <p class="section-subtitle">Minden alkalom online, Zoomon zajlik.</p>

      <!-- Felmérés -->
      <div class="rounded-2xl bg-primary text-white p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
        <div>
          <p class="text-sm uppercase tracking-[0.15em] text-white/80 font-semibold">Első alkalom</p>
          <p class="font-serif text-2xl sm:text-3xl font-semibold mt-1">Logopédiai felmérés</p>
          <p class="text-white/85 mt-1">60 perc</p>
        </div>
        <p class="font-serif text-4xl font-semibold whitespace-nowrap">{{ assessment }}</p>
      </div>

      <!-- Foglalkozások -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div v-for="plan in plans" :key="plan.length" class="rounded-2xl ring-1 ring-line bg-bg-soft p-6 sm:p-7">
          <p class="font-serif text-2xl font-semibold text-heading">{{ plan.length }} perces foglalkozás</p>

          <div class="flex items-baseline justify-between py-4 border-b border-line">
            <span class="text-text-main">1 alkalom</span>
            <span class="text-xl font-semibold text-heading">{{ ft(plan.single) }}</span>
          </div>

          <div v-for="pass in plan.passes" :key="pass.count" class="py-4 border-b border-line last:border-0">
            <div class="flex items-baseline justify-between">
              <span class="text-text-main">{{ pass.count }} alkalmas bérlet</span>
              <span class="text-xl font-semibold text-heading">{{ ft(pass.price) }}</span>
            </div>
            <div class="flex flex-wrap items-center justify-between mt-1.5 gap-2">
              <span class="text-sm text-muted">{{ ft(Math.round(pass.price / pass.count)) }} / alkalom</span>
              <span class="text-sm font-semibold text-primary-dark bg-primary-soft rounded-full px-3 py-1 whitespace-nowrap">
                −{{ saving(plan, pass).percent }}% · {{ ft(saving(plan, pass).amount) }}-tal olcsóbb
              </span>
            </div>
          </div>
        </div>
      </div>

      <p class="text-center text-muted mt-8 max-w-2xl mx-auto">
        Fizetés átutalással: az egyes alkalmakról az óra után küldök számlát, a bérletet előre kell kifizetni.
      </p>
    </div>
  </section>
</template>

<script setup>
import { assessmentPrice as assessment } from '../data/impresszumData'

const plans = [
  { length: 30, single: 9000,  passes: [{ count: 4, price: 34000 }, { count: 8, price: 67000 }] },
  { length: 45, single: 12000, passes: [{ count: 4, price: 44000 }, { count: 8, price: 87000 }] },
]

// Mindig ezres tagolás (a hu-HU locale a 4 jegyű számokat nem tagolja): 9000 → 9 000 Ft
const ft = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Ft'

function saving(plan, pass) {
  const full = plan.single * pass.count
  return { amount: full - pass.price, percent: Math.round(((full - pass.price) / full) * 100) }
}
</script>

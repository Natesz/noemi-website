<template>
  <NavBar />
  <main>
    <HeroSection />
    <HelpSection />
    <AboutSection />
    <PricingSection />
    <StepsSection />
  </main>
  <FooterSection />
  <ScrollTopButton />
  <CookieBanner />
</template>

<script setup>
import NavBar from '../components/NavBar.vue'
import HeroSection from '../components/HeroSection.vue'
import HelpSection from '../components/HelpSection.vue'
import AboutSection from '../components/AboutSection.vue'
import PricingSection from '../components/PricingSection.vue'
import StepsSection from '../components/StepsSection.vue'
import FooterSection from '../components/FooterSection.vue'
import ScrollTopButton from '../components/ScrollTopButton.vue'
import CookieBanner from '../components/CookieBanner.vue'
</script>

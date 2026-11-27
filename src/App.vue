<script setup>
import ReviewPromptCard from './components/ReviewPromptCard.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <div class="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#fffdf7] pb-24 text-slate-900 antialiased md:pb-0">
    <SiteHeader />
    <router-view />
    <SiteFooter />
    <ReviewPromptCard />
  </div>
</template>

<script setup>
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'

defineProps({
  waHref: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section class="px-4 py-14 lg:px-6 lg:py-20">
    <div class="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 p-7 text-ink-900 shadow-soft sm:p-10 lg:p-12">
      <div class="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 class="text-2xl font-black tracking-tight text-ink-900 sm:text-3xl lg:text-4xl">
            Siap berangkat travel, sewa mobil, atau trip wisata Jawa Timur?
          </h2>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-ink-900/90 sm:text-base sm:leading-7">
            Kirim tanggal, titik jemput, dan tujuan Anda via WhatsApp. Admin Gunz Travel siap bantu cek ketersediaan unit dan jadwal.
          </p>
        </div>
        <a
          :href="waHref"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-ink-900 px-8 py-4 text-sm font-black text-white transition hover:bg-white hover:text-ink-900"
        >
          <font-awesome-icon :icon="faWhatsapp" class="text-xl" />
          Chat WhatsApp Sekarang
        </a>
      </div>
    </div>
  </section>
</template>

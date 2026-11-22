<script setup>
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

defineProps({
  services: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section id="layanan" class="px-4 py-14 lg:px-6 lg:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div class="max-w-2xl">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Layanan Utama</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Travel bandara, antar kota &amp; sewa mobil dengan driver
          </h2>
        </div>
        <p class="max-w-md text-sm leading-6 text-slate-600">
          Pilih layanan untuk melihat detail area penjemputan, pilihan armada, jadwal, dan estimasi harga.
        </p>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <router-link
          v-for="service in services"
          :key="service.title"
          :to="service.url"
          class="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
        >
          <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-lg text-brand-800 ring-1 ring-brand-200">
            <font-awesome-icon :icon="service.icon" />
          </div>
          <h3 class="text-lg font-black text-slate-950 group-hover:text-brand-800">{{ service.title }}</h3>
          <p class="mt-2 flex-1 text-sm leading-6 text-slate-600">{{ service.desc }}</p>
          <div class="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand-800">
            <span>Lihat detail</span>
            <font-awesome-icon class="text-xs transition group-hover:translate-x-0.5" :icon="faArrowRight" />
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

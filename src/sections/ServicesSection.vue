<script setup>
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'

const { t } = useLang()

defineProps({
  services: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section id="layanan" class="px-4 py-10 lg:px-6 lg:py-16">
    <div class="mx-auto max-w-7xl">
      <div class="text-center sm:flex sm:items-end sm:justify-between sm:text-left">
        <div class="mx-auto max-w-xl sm:mx-0">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Hierarki Layanan Utama', 'Core Services') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ t('Fokus utama: Travel Malang–Juanda, Surabaya & Sewa Mobil', 'Primary focus: Airport Shuttle, Intercity Travel & Car Rental') }}
          </h2>
        </div>
        <p class="mt-2 hidden max-w-md text-sm leading-6 text-slate-600 sm:mt-0 sm:block">
          {{ t('Layanan inti kami adalah antar jemput bandara, travel antar kota & sewa mobil di Malang; paket wisata tersedia sebagai layanan pelengkap di bawah.', 'Our core business is airport transfers, intercity shuttles & Malang car rental, complemented by East Java tour packages below.') }}
        </p>
      </div>

      <div class="mt-6 grid gap-3.5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
        <router-link
          v-for="service in services"
          :key="service.title"
          :to="service.url"
          class="group flex flex-col items-center rounded-2xl border p-5 text-center transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-soft sm:items-start sm:text-left"
          :class="service.primary ? 'border-brand-300 bg-brand-50/35' : 'border-slate-200 bg-white'"
        >
          <div class="mb-3 flex w-full items-center justify-center gap-2 sm:justify-between">
            <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-800 ring-1 ring-brand-200">
              <font-awesome-icon :icon="service.icon" />
            </div>
            <span
              v-if="service.tier"
              class="rounded-xl px-2.5 py-1 text-[11px] font-extrabold"
              :class="service.primary ? 'bg-brand-500 text-ink-900' : 'bg-slate-100 text-slate-700'"
            >
              {{ service.tier }}
            </span>
          </div>
          <h3 class="text-base font-black text-slate-950 group-hover:text-brand-800 sm:text-lg">{{ service.title }}</h3>
          <p class="mt-1.5 flex-1 text-sm leading-6 text-slate-600">{{ service.desc }}</p>
          <div class="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-800">
            <span>{{ service.cta || t('Lihat detail', 'View details') }}</span>
            <font-awesome-icon class="text-xs transition group-hover:translate-x-0.5" :icon="faArrowRight" />
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

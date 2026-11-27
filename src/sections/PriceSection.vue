<script setup>
import { useLang } from '../composables/useLang'

const { t } = useLang()

defineProps({
  prices: {
    type: Array,
    required: true,
  },
  waHref: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section id="harga" class="py-10 lg:py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-8">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Estimasi Harga', 'Starting Rates') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {{ t('Tarif transparan untuk travel reguler, carter & wisata', 'Transparent rates for shuttle, charter & tours') }}
          </h2>
          <p class="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            {{
              t(
                'Harga sewa mobil dan paket wisata menyesuaikan tanggal, lokasi penjemputan, serta jenis armada yang dipilih.',
                'Final rates adjust by travel date, pickup location in Malang/Batu/Surabaya, and selected vehicle class.',
              )
            }}
          </p>
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="cta-glow mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white sm:w-auto"
          >
            {{ t('Cek Harga Sesuai Jadwal Anda', 'Check Rates for Your Schedule') }}
          </a>
        </div>

        <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
          <div class="hidden grid-cols-3 bg-slate-50 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wide text-slate-700 sm:grid">
            <span>{{ t('Layanan', 'Service') }}</span>
            <span>{{ t('Tarif Mulai', 'Starting From') }}</span>
            <span>{{ t('Cocok Untuk', 'Best For') }}</span>
          </div>
          <div
            v-for="price in prices"
            :key="price.name"
            class="flex flex-col gap-1 border-t border-slate-100 px-4 py-3.5 text-sm first:border-t-0 transition hover:bg-slate-50/70 sm:grid sm:grid-cols-3 sm:items-center sm:gap-2 sm:px-5 sm:first:border-t"
          >
            <div class="flex items-start justify-between gap-3 sm:block">
              <p class="min-w-0 font-bold text-slate-950">
                <router-link v-if="price.url" :to="price.url" class="hover:text-brand-800 hover:underline">
                  {{ price.name }}
                </router-link>
                <span v-else>{{ price.name }}</span>
              </p>
              <p class="shrink-0 font-extrabold text-brand-800 sm:hidden">{{ price.price }}</p>
            </div>
            <p class="hidden min-w-0 break-words font-extrabold text-brand-800 sm:block">{{ price.price }}</p>
            <p class="min-w-0 break-words text-xs text-slate-600 sm:text-sm">{{ price.best }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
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
  <section id="harga" class="border-y border-slate-200/70 bg-white px-4 py-14 lg:px-6 lg:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Harga Ringkas</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Tarif awal jelas, konfirmasi final langsung via admin
          </h2>
          <p class="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Tarif menyesuaikan tanggal keberangkatan, jumlah peserta, titik jemput, dan jenis armada. Hubungi admin untuk penawaran resmi.
          </p>
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="cta-glow mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-brand-500 px-7 py-3.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white"
          >
            Cek Harga Sekarang
          </a>
        </div>

        <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <div class="grid min-w-0 grid-cols-3 bg-slate-50 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wide text-slate-700">
            <p class="min-w-0 break-words">Layanan</p>
            <p class="min-w-0 break-words">Mulai dari</p>
            <p class="min-w-0 break-words">Cocok untuk</p>
          </div>
          <div
            v-for="price in prices"
            :key="price.name"
            class="grid min-w-0 grid-cols-3 gap-2 border-t border-slate-100 px-5 py-3.5 text-sm transition hover:bg-slate-50/70"
          >
            <p class="min-w-0 break-words font-bold text-slate-950">
              <router-link v-if="price.url" :to="price.url" class="hover:text-brand-800 hover:underline">
                {{ price.name }}
              </router-link>
              <span v-else>{{ price.name }}</span>
            </p>
            <p class="min-w-0 break-words font-extrabold text-brand-800">{{ price.price }}</p>
            <p class="min-w-0 break-words text-slate-600">{{ price.best }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

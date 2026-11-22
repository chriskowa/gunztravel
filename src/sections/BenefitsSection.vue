<script setup>
defineProps({
  benefits: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section class="px-4 py-14 lg:px-6 lg:py-20">
    <div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
      <div>
        <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Kenapa Gunz Travel</p>
        <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
          Pemesanan ringkas, rute fleksibel, driver berpengalaman
        </h2>
        <p class="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          Mulai dari antar jemput Bandara Juanda tengah malam hingga rute wisata pegunungan seperti Bromo, B29, dan Tumpak Sewu, seluruh jadwal kami koordinasikan langsung via WhatsApp.
        </p>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div
          v-for="item in benefits"
          :key="item.title"
          class="rounded-3xl border border-slate-200 bg-white p-5 transition hover:border-brand-300"
        >
          <div class="mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-lg text-brand-800 ring-1 ring-brand-200">
            <font-awesome-icon :icon="item.icon" />
          </div>
          <h3 class="text-base font-black text-slate-950">{{ item.title }}</h3>
          <p class="mt-1.5 text-sm leading-6 text-slate-600">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

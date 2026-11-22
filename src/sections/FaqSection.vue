<script setup>
defineProps({
  faqs: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section id="faq" class="bg-white px-4 py-14 lg:px-6 lg:py-20">
    <div class="mx-auto max-w-4xl">
      <div class="text-center">
        <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">FAQ</p>
        <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
          Pertanyaan yang sering ditanyakan
        </h2>
        <p class="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
          Jika masih ada pertanyaan soal jadwal, titik jemput, atau paket wisata, silakan chat admin via WhatsApp.
        </p>
      </div>
      <div class="mt-8 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
        <details v-for="faq in faqs" :key="faq.q" class="group p-5 open:bg-slate-50/80 sm:p-6">
          <summary class="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base font-extrabold text-slate-950">
            <span>{{ faq.q }}</span>
            <span class="shrink-0 text-lg font-black text-brand-800 transition group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p class="mt-2.5 text-sm leading-6 text-slate-600 sm:leading-7">{{ faq.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

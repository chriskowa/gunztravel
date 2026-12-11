<script setup>
import { useLang } from '../composables/useLang'

const { t } = useLang()

defineProps({
  faqs: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section id="faq" class="py-10 lg:py-16">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">FAQ</p>
        <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
          {{ t('Pertanyaan yang sering ditanyakan', 'Frequently asked questions') }}
        </h2>
      </div>
      <div class="mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <details v-for="faq in faqs" :key="faq.q" class="group p-4 open:bg-slate-50/80 sm:p-6">
          <summary class="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-slate-950 sm:text-base">
            <span>{{ faq.q }}</span>
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-open:rotate-45">+</span>
          </summary>
          <p class="mt-2.5 text-sm leading-6 text-slate-600 sm:leading-7">{{ faq.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

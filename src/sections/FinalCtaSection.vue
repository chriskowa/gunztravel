<script setup>
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faPhone } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'

const { t } = useLang()

defineProps({
  waHref: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section class="pb-12 pt-4 lg:pb-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="rounded-2xl bg-gradient-to-br from-brand-500 via-brand-400 to-brand-300 px-5 py-8 shadow-soft sm:px-10 sm:py-11">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div class="max-w-2xl">
            <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-ink-900">
              {{ t('Siap Berangkat?', 'Ready to Travel?') }}
            </p>
            <h2 class="mt-1.5 text-xl font-black tracking-tight text-ink-900 sm:text-3xl lg:text-4xl">
              {{ t('Butuh travel, sewa mobil atau paket wisata hari ini?', 'Need airport travel, car rental or a private tour today?') }}
            </h2>
            <p class="mt-2 text-sm leading-6 text-ink-900/90 sm:text-base">
              {{
                t(
                  'Tim Gunz Travel siap bantu cek armada, jadwal jemput, dan estimasi biaya dalam satu chat WhatsApp.',
                  'Our team checks vehicle availability, pickup timing, and exact rates within minutes on WhatsApp.',
                )
              }}
            </p>
          </div>
          <div class="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-slate-800 sm:w-auto"
            >
              <font-awesome-icon :icon="faWhatsapp" />
              {{ t('Chat Admin Sekarang', 'Chat via WhatsApp') }}
            </a>
            <a
              href="tel:+6281805093192"
              class="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-ink-900/25 bg-white/85 px-5 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-white sm:w-auto"
            >
              <font-awesome-icon :icon="faPhone" />
              {{ t('Telepon 0818-0509-3192', 'Call +62 818-0509-3192') }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

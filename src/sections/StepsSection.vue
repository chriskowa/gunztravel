<script setup>
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCalendarCheck, faComments, faCircleCheck, faCarSide } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'

const { isEn, t } = useLang()

const props = defineProps({
  steps: {
    type: Array,
    default: null,
  },
})

const defaultStepsId = [
  {
    title: 'Kirim Rute & Jadwal',
    desc: 'Informasikan tanggal, jam terbang/berangkat, dan share location alamat jemput.',
    icon: faCalendarCheck,
  },
  {
    title: 'Cek Kursi & Tarif',
    desc: 'Admin langsung mengonfirmasi ketersediaan kursi atau unit mobil beserta biayanya.',
    icon: faComments,
  },
  {
    title: 'Catat Data Jemput',
    desc: 'Nama penumpang dan titik jemput dikunci; kontak driver dikirim sebelum keberangkatan.',
    icon: faCircleCheck,
  },
  {
    title: 'Driver Menjemput',
    desc: 'Driver datang ke rumah, hotel, stasiun, atau Terminal 1 & 2 Bandara Juanda.',
    icon: faCarSide,
  },
]

const defaultStepsEn = [
  {
    title: 'Pick Schedule',
    desc: 'Choose date, time & pickup location.',
    icon: faCalendarCheck,
  },
  {
    title: 'Message Admin',
    desc: 'Check seat or car availability on WhatsApp.',
    icon: faComments,
  },
  {
    title: 'Confirm Details',
    desc: 'Share passenger count & pickup address.',
    icon: faCircleCheck,
  },
  {
    title: 'Ready to Go',
    desc: 'Driver arrives on time at your doorstep.',
    icon: faCarSide,
  },
]

const resolvedSteps = computed(() => {
  if (props.steps && props.steps.length) return props.steps
  return isEn.value ? defaultStepsEn : defaultStepsId
})
</script>

<template>
  <section class="border-y border-slate-100 bg-white py-10 lg:py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
          {{ t('Cara Pemesanan', 'How to Book') }}
        </p>
        <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
          {{ t('Dari WhatsApp sampai dijemput di lokasi', 'How booking & pickup work') }}
        </h2>
      </div>
      <div class="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div
          v-for="(step, idx) in resolvedSteps"
          :key="step.title"
          class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#fffdf7] p-4 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft sm:p-5"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-800 sm:h-11 sm:w-11">
                <font-awesome-icon :icon="step.icon" class="text-base sm:text-lg" />
              </div>
              <span class="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-xs font-extrabold text-ink-900">
                {{ idx + 1 }}
              </span>
            </div>
            <h3 class="mt-3 text-sm font-black text-slate-950 sm:text-lg">{{ step.title }}</h3>
            <p class="mt-1 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

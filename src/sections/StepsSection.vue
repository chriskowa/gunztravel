<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCalendarCheck, faComments, faCircleCheck, faCarSide } from '@fortawesome/free-solid-svg-icons'

defineProps({
  steps: {
    type: Array,
    default: () => [
      {
        title: 'Pilih Jadwal',
        desc: 'Tentukan tanggal, jam, dan titik jemput.',
        icon: faCalendarCheck,
      },
      {
        title: 'Hubungi Admin',
        desc: 'Kirim format singkat via WhatsApp.',
        icon: faComments,
      },
      {
        title: 'Konfirmasi',
        desc: 'Admin konfirmasi harga dan unit.',
        icon: faCircleCheck,
      },
      {
        title: 'Berangkat',
        desc: 'Driver jemput dan siap melayani.',
        icon: faCarSide,
      },
    ],
  },
})
</script>

<template>
  <section class="border-y border-slate-200/70 bg-brand-50/50 px-4 py-14 text-slate-900 lg:px-6 lg:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div class="max-w-xl">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Cara Pemesanan</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Cepat, jelas, tanpa ribet
          </h2>
        </div>
        <p class="max-w-md text-sm leading-6 text-slate-600">
          Kirim rincian perjalanan via WhatsApp, dapatkan konfirmasi jadwal dan armada dari admin.
        </p>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(step, index) in steps"
          :key="step.title"
          class="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6"
        >
          <div class="mb-4 flex items-center justify-between">
            <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-lg text-brand-800 ring-1 ring-brand-200">
              <font-awesome-icon :icon="step.icon" />
            </div>
            <span class="text-2xl font-black text-slate-300">0{{ index + 1 }}</span>
          </div>
          <h3 class="text-lg font-black text-slate-950">{{ step.title }}</h3>
          <p class="mt-1.5 text-sm leading-6 text-slate-600">{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

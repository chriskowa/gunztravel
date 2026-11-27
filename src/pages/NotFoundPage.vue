<script setup>
import { onMounted, onUnmounted } from 'vue'
import { faArrowLeft, faHouse, faVanShuttle } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'
import { setRobotsMeta } from '../composables/useSeoSchema'

const { t } = useLang()

onMounted(() => {
  setRobotsMeta('noindex, nofollow')
})

onUnmounted(() => {
  setRobotsMeta('index, follow')
})
</script>

<template>
  <main class="grid min-h-[75vh] place-items-center bg-white px-4 py-12 lg:px-8 lg:py-20">
    <div class="mx-auto max-w-xl text-center">
      <div class="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-700 ring-1 ring-brand-200">
        <font-awesome-icon :icon="faVanShuttle" />
      </div>

      <h1 class="text-7xl font-black tracking-tighter text-slate-200 sm:text-9xl">404</h1>

      <div class="-mt-6 sm:-mt-10">
        <h2 class="text-2xl font-black tracking-tight text-slate-950 sm:text-4xl">
          {{ t('Halaman Tidak Ditemukan', 'Page Not Found') }}
        </h2>
        <p class="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {{
            t(
              'Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan. Kembali ke beranda untuk memesan travel, sewa mobil, atau paket wisata di Malang.',
              'Sorry, the page you are looking for is unavailable or moved. Return home to book airport travel, car rentals, or East Java tours.',
            )
          }}
        </p>
      </div>

      <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <router-link
          to="/"
          class="cta-glow inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-black text-ink-900 transition hover:bg-ink-900 hover:text-white sm:w-auto"
        >
          <font-awesome-icon :icon="faHouse" />
          {{ t('Kembali ke Beranda', 'Back to Home') }}
        </router-link>
        <button
          type="button"
          class="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-black text-slate-800 transition hover:border-brand-700 hover:bg-brand-50 hover:text-brand-800 sm:w-auto"
          @click="$router.back()"
        >
          <font-awesome-icon :icon="faArrowLeft" />
          {{ t('Halaman Sebelumnya', 'Go Back') }}
        </button>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-3 border-t border-slate-100 pt-8 sm:grid-cols-3">
        <router-link to="/travel-malang-juanda/" class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-bold text-slate-700 transition hover:bg-white hover:shadow-soft">
          Travel Juanda
        </router-link>
        <router-link to="/travel-malang-surabaya/" class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-bold text-slate-700 transition hover:bg-white hover:shadow-soft">
          Travel Surabaya
        </router-link>
        <router-link to="/sewa-mobil-malang/" class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-bold text-slate-700 transition hover:bg-white hover:shadow-soft">
          {{ t('Sewa Mobil', 'Car Rental') }}
        </router-link>
      </div>
    </div>
  </main>
</template>

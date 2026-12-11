<script setup>
import { reactive } from 'vue'
import { faArrowRight, faGlobe } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'

const { t } = useLang()
const brokenImg = reactive({})

defineProps({
  featuredTours: {
    type: Array,
    required: true,
  },
  moreTours: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section id="wisata" class="border-y border-slate-100 bg-white py-10 lg:py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Paket Wisata Unggulan', 'Featured Tour Packages') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {{ t('Bromo, Tumpak Sewu, Kawah Ijen & Keliling Jawa', 'Bromo, Tumpak Sewu, Ijen Crater & East Java') }}
          </h2>
        </div>

        <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
          <router-link
            to="/paket-wisata/"
            class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-center text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white sm:w-auto"
          >
            {{ t('Lihat Semua Wisata', 'Browse All Tours') }}
          </router-link>
          <router-link
            to="/paket-wisata-bromo/"
            class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-center text-sm font-extrabold text-slate-900 transition hover:border-ink-900 hover:bg-ink-900 hover:text-white sm:w-auto"
          >
            {{ t('Paket Bromo', 'Bromo Package') }}
          </router-link>
        </div>
      </div>

      <!-- Featured Overland Private Tour -->
      <div class="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-ink-900 text-white shadow-soft">
        <div class="grid lg:grid-cols-[1fr_1.15fr]">
          <div class="relative h-48 overflow-hidden bg-slate-800 sm:h-64 lg:h-auto lg:min-h-[300px]">
            <img
              :src="$asset('bromo.webp')"
              :alt="t('Private Overland Tour Jawa Bali Lombok - Gunz Travel', 'Private Overland Tour Java Bali Lombok - Gunz Travel')"
              width="720"
              height="480"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink-900/40" />
            <span class="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-3 py-1 text-xs font-extrabold text-ink-900">
              <font-awesome-icon :icon="faGlobe" />
              {{ t('Overland Jawa – Bali · 3H2M / Custom', 'Java – Bali Overland · 3D2N / Custom') }}
            </span>
          </div>

          <div class="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
            <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-400">
              {{ t('Private Trip · Driver Berbahasa Inggris', 'Private Custom Trip · English Driver') }}
            </p>
            <h3 class="mt-1.5 text-xl font-black tracking-tight sm:text-3xl">
              {{ t('East Java Overland: Bromo, Tumpak Sewu, Ijen hingga Bali', 'Java Private Tour: Jakarta, Jogja, Bromo, Ijen & Bali') }}
            </h3>
            <p class="mt-2.5 text-sm leading-6 text-slate-300">
              {{
                t(
                  'Private tour dengan driver berpengalaman melayani tamu internasional. Rute fleksibel mulai Surabaya atau Malang menuju Bromo, Tumpak Sewu, Kawah Ijen, Bali, hingga Yogyakarta & Jakarta.',
                  'English-friendly private car & driver from Surabaya or Malang to Bromo, Tumpak Sewu, Ijen Crater, Bali ferry, Yogyakarta, and Jakarta with flexible custom pacing.',
                )
              }}
            </p>
            <div class="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <router-link
                to="/paket-wisata-bromo-tumpak-sewu-ijen/"
                class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-center text-sm font-extrabold text-ink-900 transition hover:bg-white sm:w-auto"
              >
                {{ t('Lihat Detail & Rute', 'View Routes & Details') }}
                <font-awesome-icon :icon="faArrowRight" class="text-xs" />
              </router-link>
              <a
                href="https://wa.me/6281805093192?text=Hello%20Gunz%20Travel%2C%20I%20would%20like%20to%20inquire%20about%20a%20Private%20East%20Java%20Overland%20Tour."
                target="_blank"
                rel="noopener"
                class="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-white/25 px-5 py-2.5 text-center text-sm font-bold text-white transition hover:bg-white hover:text-ink-900 sm:w-auto"
              >
                {{ t('Konsultasi Custom Trip', 'Request Custom Quote') }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- 3 Featured Tour Cards -->
      <div class="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
        <router-link
          v-for="tour in featuredTours"
          :key="tour.url"
          :to="tour.url"
          class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
        >
          <div v-if="tour.image && !brokenImg[tour.url]" class="relative h-40 w-full overflow-hidden bg-slate-100 sm:h-44">
            <img
              :src="$asset(tour.image)"
              :alt="`${tour.title} - Gunz Travel`"
              width="480"
              height="270"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              @error="brokenImg[tour.url] = true"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink-900/45 via-transparent to-transparent" />
            <span class="absolute left-3.5 top-3.5 rounded-xl bg-brand-100 px-2.5 py-1 text-xs font-extrabold text-brand-800 shadow-sm">
              {{ tour.tag }}
            </span>
          </div>

          <div class="flex flex-1 flex-col p-4 sm:p-6">
            <div v-if="!tour.image || brokenImg[tour.url]" class="mb-3 flex items-center justify-between gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <font-awesome-icon :icon="tour.icon" />
              </div>
              <span class="rounded-xl bg-brand-100 px-2.5 py-1 text-xs font-extrabold text-brand-800">
                {{ tour.tag }}
              </span>
            </div>
            <h3 class="text-lg font-black text-slate-950 group-hover:text-brand-800 sm:text-xl">{{ tour.title }}</h3>
            <p class="mt-2 flex-1 text-sm leading-6 text-slate-600 line-clamp-2 sm:line-clamp-none">{{ tour.desc }}</p>
            <div class="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span class="text-xs font-extrabold text-slate-700">{{ tour.priceFrom }}</span>
              <span class="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-800">
                {{ t('Detail', 'Details') }}
                <font-awesome-icon class="text-xs transition group-hover:translate-x-0.5" :icon="faArrowRight" />
              </span>
            </div>
          </div>
        </router-link>
      </div>

      <!-- Compact More Tours Directory -->
      <div v-if="moreTours.length" class="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6">
        <div class="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-700">
            {{ t('Pilihan Destinasi Lainnya', 'More Popular Destinations') }}
          </p>
          <p class="text-xs text-slate-600">
            {{ t('Private trip fleksibel berangkat dari Malang, Batu & Surabaya', 'Flexible private departures from Malang, Batu & Surabaya') }}
          </p>
        </div>
        <div class="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <router-link
            v-for="item in moreTours"
            :key="item.url"
            :to="item.url"
            class="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3 transition hover:border-brand-300 hover:shadow-sm"
          >
            <div class="flex min-w-0 items-center gap-3">
              <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <font-awesome-icon :icon="item.icon" />
              </div>
              <div class="min-w-0">
                <p class="truncate text-sm font-extrabold text-slate-950 group-hover:text-brand-800">{{ item.title }}</p>
                <p class="truncate text-xs text-slate-600">{{ item.shortNote }}</p>
              </div>
            </div>
            <font-awesome-icon class="shrink-0 text-xs text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-brand-800" :icon="faArrowRight" />
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

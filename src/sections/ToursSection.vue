<script setup>
import { reactive } from 'vue'
import { faArrowRight, faGlobe } from '@fortawesome/free-solid-svg-icons'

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
  <section id="wisata" class="border-y border-slate-200/70 bg-white px-4 py-14 lg:px-6 lg:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div class="max-w-2xl">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Paket Wisata Jawa Timur</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Destinasi favorit wisatawan lokal &amp; mancanegara
          </h2>
          <p class="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Open trip, private trip, dan East Java Overland dari Malang atau Bandara Juanda Surabaya.
          </p>
        </div>
        <router-link
          to="/paket-wisata-bromo-tumpak-sewu-ijen/"
          class="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-900 transition hover:border-ink-900 hover:bg-ink-900 hover:text-white md:self-auto"
        >
          Paket East Java Overland (3D2N)
          <font-awesome-icon class="text-xs" :icon="faArrowRight" />
        </router-link>
      </div>

      <!-- Flagship Overland Spotlight -->
      <div class="mt-8 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-ink-900 text-white shadow-soft">
        <div class="grid lg:grid-cols-[1fr_1.15fr]">
          <div class="relative min-h-[220px] sm:min-h-[260px]">
            <img
              :src="$asset('bromo.webp')"
              alt="Gunung Bromo, Tumpak Sewu dan Kawah Ijen Tour - Gunz Travel"
              class="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink-900/80"></div>
            <span class="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-3.5 py-1.5 text-xs font-extrabold text-ink-900">
              <font-awesome-icon :icon="faGlobe" />
              East Java Overland #1
            </span>
          </div>

          <div class="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              <p class="text-xs font-bold uppercase tracking-wider text-brand-300">
                Paling Banyak Dicari Wisatawan Bule &amp; Lokal
              </p>
              <h3 class="mt-2 text-2xl font-black leading-snug text-white sm:text-3xl">
                Tour Bromo, Tumpak Sewu &amp; Kawah Ijen (Finish Bali / Surabaya)
              </h3>
              <p class="mt-3 text-sm leading-6 text-slate-200">
                Rute segitiga emas Jawa Timur dalam 3D2N atau 4D3N: Sunrise Gunung Bromo, Air Terjun Tumpak Sewu, dan Blue Fire Kawah Ijen.
                Penjemputan dari Malang atau Bandara Juanda Surabaya, dengan opsi pengantaran langsung ke Pelabuhan Ketapang (Bali).
              </p>
            </div>

            <div class="mt-6 flex flex-wrap items-center gap-3">
              <router-link
                to="/paket-wisata-bromo-tumpak-sewu-ijen/"
                class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-white"
              >
                Lihat Paket 3D2N &amp; 4D3N
                <font-awesome-icon class="text-xs" :icon="faArrowRight" />
              </router-link>
              <router-link
                to="/paket-wisata-kawah-ijen/"
                class="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white hover:text-ink-900"
              >
                Info Kawah Ijen Saja
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- 3 Core Hero Destinations: Bromo, B29, Tumpak Sewu -->
      <div class="mt-6 grid gap-5 md:grid-cols-3">
        <router-link
          v-for="tour in featuredTours"
          :key="tour.url"
          :to="tour.url"
          class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
        >
          <div v-if="tour.image && !brokenImg[tour.url]" class="relative h-44 w-full overflow-hidden bg-slate-100">
            <img
              :src="$asset(tour.image)"
              :alt="`${tour.title} - Gunz Travel`"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
              referrerpolicy="no-referrer"
              @error="brokenImg[tour.url] = true"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink-900/50 via-transparent to-transparent"></div>
            <span class="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-brand-800 shadow-sm">
              {{ tour.tag }}
            </span>
          </div>
          <div class="flex flex-1 flex-col p-6">
            <div v-if="!tour.image || brokenImg[tour.url]" class="mb-4 flex items-center justify-between gap-3">
              <div class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-lg text-brand-800 ring-1 ring-brand-200">
                <font-awesome-icon :icon="tour.icon" />
              </div>
              <span class="rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200">
                {{ tour.tag }}
              </span>
            </div>
            <h3 class="text-xl font-black text-slate-950 group-hover:text-brand-800">{{ tour.title }}</h3>
            <p class="mt-2.5 flex-1 text-sm leading-6 text-slate-600">{{ tour.desc }}</p>
            <div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span class="text-xs font-extrabold text-slate-700">{{ tour.priceFrom }}</span>
              <span class="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-800">
                Detail paket
                <font-awesome-icon class="text-xs transition group-hover:translate-x-0.5" :icon="faArrowRight" />
              </span>
            </div>
          </div>
        </router-link>
      </div>

      <!-- Compact Directory for Other High-Search Destinations -->
      <div v-if="moreTours.length" class="mt-8 rounded-3xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6">
        <div class="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-sm font-extrabold text-slate-900">Destinasi wisata populer lainnya</p>
          <p class="text-xs font-medium text-slate-600">Klik tujuan untuk lihat itinerary, fasilitas, dan harga</p>
        </div>

        <div class="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <router-link
            v-for="item in moreTours"
            :key="item.url"
            :to="item.url"
            class="group flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-brand-300 hover:bg-brand-50/40"
          >
            <div class="flex min-w-0 items-center gap-3">
              <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm text-brand-800">
                <font-awesome-icon :icon="item.icon" />
              </span>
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

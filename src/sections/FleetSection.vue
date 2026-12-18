<script setup>
import { reactive } from 'vue'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'

const { isEn, t } = useLang()
const brokenImages = reactive({})
const slideIndex = reactive({})

defineProps({
  fleets: {
    type: Array,
    required: true,
  },
})

function getIndex(carName, total) {
  return ((slideIndex[carName] || 0) % total + total) % total
}

function prev(carName, total) {
  slideIndex[carName] = getIndex(carName, total) - 1
}

function next(carName, total) {
  slideIndex[carName] = getIndex(carName, total) + 1
}

function formatMode(mode) {
  if (!isEn.value) return mode
  if (mode === 'Lepas kunci') return 'Self-drive'
  if (mode === 'Dengan driver') return 'With driver'
  return mode
}

function formatCapacity(cap) {
  if (!isEn.value) return cap
  return cap.replace(' sampai ', '–').replace(' penumpang', ' pax')
}

function formatPriceLabel(label) {
  if (!isEn.value) return label
  if (label === 'Mulai 300 ribuan (Call / WA)') return 'From IDR 300k range (Call / WA)'
  if (label === 'Hubungi via Call / WA') return 'Inquire via Call / WA'
  return label
}

function cardDescription(car) {
  if (!isEn.value) return car.desc
  const map = {
    'Brio / Ayla / City Car': 'Nimble and fuel-efficient city car for Malang & Batu trips. Available self-drive or with driver.',
    'Avanza / Mobilio': 'Practical MPV for small families, airport shuttles, and intercity transfers. Self-drive or with driver.',
    'Innova Reborn / Zenix': 'Spacious and comfortable MPV (Reborn & Zenix Hybrid) for VIP guests, families, and long Java transfers.',
    'Alphard / Vellfire': 'Executive luxury MPV with professional chauffeur for weddings, corporate & VIP trips.',
    'Pajero / Fortuner VRZ': 'High-clearance SUV built for mountain terrain, Bromo routes, and executive travel.',
    'Hiace Commuter / Premio': 'Spacious 10–14 seat van ideal for Bromo, Batu, Bali, and Jogja group tours.',
    'Elf Long 18 Seat / 14 Seat': 'Large minibus for group tours, study visits, company outings, and overland travel.',
    'Bus Pariwisata (Medium / Big Bus)': '30–59 seat Medium & Big Tour Bus with professional driver & crew for company outings, Batu, Bromo, Yogyakarta & Bali.',
  }
  return map[car.name] || car.desc
}
</script>

<template>
  <section id="armada" class="py-10 lg:py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Pilihan Armada', 'Our Fleet') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {{ t('Sewa Mobil Malang Lepas Kunci & Dengan Driver', 'Malang Car Rental: Self-Drive & Chauffeur Service') }}
          </h2>
          <p class="mt-1 text-xs text-slate-500 md:hidden">
            {{ t('Geser ke samping untuk melihat armada lainnya →', 'Swipe sideways to browse more vehicles →') }}
          </p>
        </div>
        <router-link
          to="/sewa-mobil-malang/"
          class="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-600 md:w-auto"
        >
          {{ t('Lihat Semua Armada', 'View All Vehicles') }}
        </router-link>
      </div>

      <!-- Mobile Horizontal Snap Carousel, Tablet/Desktop Grid -->
      <div
        class="-mx-4 mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
      >
        <div
          v-for="car in fleets"
          :key="car.name"
          class="group flex w-[82vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft md:w-auto md:max-w-none md:shrink"
        >
          <!-- Image / Carousel -->
          <div class="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <template v-if="car.images && car.images.length && !brokenImages[car.name]">
              <img
                :src="$asset(car.images[getIndex(car.name, car.images.length)]?.src)"
                :alt="car.images[getIndex(car.name, car.images.length)]?.alt || car.name"
                width="480"
                height="270"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                @error="brokenImages[car.name] = true"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-ink-900/35 via-transparent to-transparent" />

              <!-- Carousel controls if multiple images -->
              <template v-if="car.images.length > 1">
                <button
                  type="button"
                  :aria-label="t('Foto sebelumnya', 'Previous photo')"
                  class="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl bg-ink-900/65 text-white backdrop-blur transition hover:bg-brand-500 hover:text-ink-900"
                  @click.prevent="prev(car.name, car.images.length)"
                >
                  <font-awesome-icon :icon="faChevronLeft" class="text-xs" />
                </button>
                <button
                  type="button"
                  :aria-label="t('Foto berikutnya', 'Next photo')"
                  class="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl bg-ink-900/65 text-white backdrop-blur transition hover:bg-brand-500 hover:text-ink-900"
                  @click.prevent="next(car.name, car.images.length)"
                >
                  <font-awesome-icon :icon="faChevronRight" class="text-xs" />
                </button>
                <div class="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5">
                  <span
                    v-for="(_, i) in car.images"
                    :key="i"
                    class="h-1.5 rounded-full transition-all"
                    :class="i === getIndex(car.name, car.images.length) ? 'w-4 bg-white' : 'w-1.5 bg-white/55'"
                  ></span>
                </div>
              </template>
            </template>

            <div
              v-else
              class="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-brand-50/70 text-brand-700"
            >
              <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                <font-awesome-icon :icon="car.icon" class="text-xl" />
              </div>
              <span class="text-xs font-bold text-slate-600">{{ car.name }}</span>
            </div>

            <span class="absolute left-3 top-3 rounded-xl bg-white/95 px-2.5 py-1 text-xs font-extrabold text-slate-900 shadow-sm backdrop-blur">
              {{ formatCapacity(car.capacity) }}
            </span>
          </div>

          <!-- Content -->
          <div class="flex flex-1 flex-col p-4 sm:p-5">
            <h3 class="text-lg font-black text-slate-950 group-hover:text-brand-800">{{ car.name }}</h3>
            <p class="mt-1.5 text-sm leading-6 text-slate-600 line-clamp-2 sm:line-clamp-none">{{ cardDescription(car) }}</p>

            <div v-if="car.rentalModes?.length || car.priceLabel" class="mt-3 flex flex-wrap items-center gap-1.5">
              <span
                v-for="mode in car.rentalModes || []"
                :key="mode"
                class="rounded-xl bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700"
              >
                {{ formatMode(mode) }}
              </span>
              <span
                v-if="car.priceLabel"
                class="rounded-xl bg-brand-100 px-2.5 py-1 text-[11px] font-extrabold text-brand-800"
              >
                {{ formatPriceLabel(car.priceLabel) }}
              </span>
            </div>

            <div class="mt-auto pt-4">
              <router-link
                :to="car.url"
                class="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-brand-50 px-4 py-2.5 text-sm font-extrabold text-brand-800 transition hover:bg-ink-900 hover:text-white"
              >
                {{ t(`Detail & Harga ${car.name}`, `${car.name} Details & Rates`) }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

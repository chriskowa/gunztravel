<script setup>
import { reactive } from 'vue'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'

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
</script>

<template>
  <section id="armada" class="px-4 py-14 lg:px-6 lg:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div class="max-w-2xl">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Armada Tersedia</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Unit lengkap untuk pribadi, keluarga, kantor, dan rombongan
          </h2>
          <p class="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            Pilih kendaraan sesuai jumlah peserta dan rute perjalanan. Semua unit sudah termasuk driver.
          </p>
        </div>
        <router-link
          to="/sewa-mobil-malang/"
          class="inline-flex min-h-[44px] items-center justify-center self-start rounded-full bg-ink-900 px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-600 md:self-auto"
        >
          Lihat semua armada
        </router-link>
      </div>

      <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="car in fleets"
          :key="car.name"
          class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
        >
          <div class="relative border-b border-slate-100">
            <div
              v-if="car.images && car.images.length && !brokenImages[car.name]"
              class="relative h-48 overflow-hidden bg-slate-100"
            >
              <img
                :src="$asset(car.images[getIndex(car.name, car.images.length)]?.src)"
                :alt="car.images[getIndex(car.name, car.images.length)]?.alt || car.name"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                @error="brokenImages[car.name] = true"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"></div>

              <template v-if="car.images.length > 1">
                <button
                  type="button"
                  class="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md transition hover:bg-white hover:text-brand-800"
                  aria-label="Foto armada sebelumnya"
                  @click.prevent="prev(car.name, car.images.length)"
                >
                  <font-awesome-icon :icon="faChevronLeft" class="text-xs" />
                </button>
                <button
                  type="button"
                  class="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md transition hover:bg-white hover:text-brand-800"
                  aria-label="Foto armada berikutnya"
                  @click.prevent="next(car.name, car.images.length)"
                >
                  <font-awesome-icon :icon="faChevronRight" class="text-xs" />
                </button>

                <div class="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
                  <span
                    v-for="(img, i) in car.images"
                    :key="i"
                    class="h-1.5 rounded-full transition-all duration-300"
                    :class="i === getIndex(car.name, car.images.length) ? 'w-4 bg-white' : 'w-1.5 bg-white/55'"
                  ></span>
                </div>
              </template>

              <div class="absolute left-4 top-4 inline-flex rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-slate-900 shadow-sm">
                {{ car.capacity }}
              </div>
            </div>

            <div v-else class="flex items-center justify-between gap-3 bg-slate-50 p-6">
              <div>
                <p class="text-xs font-extrabold uppercase tracking-wide text-slate-600">Armada</p>
                <p class="mt-1 text-lg font-black text-slate-950">{{ car.name }}</p>
                <p class="mt-1 text-xs font-bold text-slate-600">{{ car.capacity }}</p>
              </div>
              <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl text-brand-800 ring-1 ring-slate-200">
                <font-awesome-icon :icon="car.icon" />
              </div>
            </div>
          </div>

          <div class="flex flex-1 flex-col p-6">
            <h3 v-if="car.images && car.images.length" class="text-lg font-black text-slate-950">{{ car.name }}</h3>
            <p class="mt-1.5 flex-1 text-sm leading-6 text-slate-600">{{ car.desc }}</p>
            <div class="mt-4 flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">Dengan driver</span>
              <span class="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800">Door to door</span>
            </div>
            <router-link
              :to="car.url"
              class="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl bg-brand-500 px-5 py-3 text-sm font-black text-ink-900 transition hover:bg-ink-900 hover:text-white"
            >
              Lihat detail &amp; pesan
            </router-link>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

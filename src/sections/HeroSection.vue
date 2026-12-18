<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faCheck, faStar } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'

const { t } = useLang()

defineProps({
  waHref: {
    type: String,
    required: true,
  },
})

const slides = [
  {
    id: 1,
    image: '/images/hero/bromo-mountain.webp',
    srcset: '/images/hero/bromo-mountain-sm.webp 640w, /images/hero/bromo-mountain.webp 1024w',
    alt: 'Paket Wisata Bromo, B29 dan Tumpak Sewu dari Malang - Gunz Travel',
    width: 1024,
    height: 1024,
  },
  {
    id: 2,
    image: '/images/hero/malang-city.webp',
    alt: 'Travel Malang Juanda - Pemandangan Kota Malang Gunz Travel',
    width: 1248,
    height: 832,
  },
  {
    id: 3,
    image: '/images/hero/juanda-airport.webp',
    alt: 'Travel Malang Juanda 24 Jam - Antar Jemput Bandara Juanda Surabaya',
    width: 1024,
    height: 1024,
  },
]

const currentSlide = ref(0)
const slidesReady = ref(false)
const isTransitioning = ref(false)
let slideInterval = null
let idleTimer = null

const goToSlide = (index) => {
  slidesReady.value = true
  if (isTransitioning.value || index === currentSlide.value) return
  isTransitioning.value = true
  currentSlide.value = index
  setTimeout(() => {
    isTransitioning.value = false
  }, 700)
}

const nextSlide = () => {
  const next = (currentSlide.value + 1) % slides.length
  goToSlide(next)
}

onMounted(() => {
  const enableSlides = () => {
    slidesReady.value = true
  }
  if ('requestIdleCallback' in window) {
    idleTimer = window.requestIdleCallback(enableSlides, { timeout: 2200 })
  } else {
    idleTimer = setTimeout(enableSlides, 1800)
  }
  slideInterval = setInterval(nextSlide, 5500)
})

onUnmounted(() => {
  if (slideInterval) {
    clearInterval(slideInterval)
    slideInterval = null
  }
  if (idleTimer !== null) {
    if ('cancelIdleCallback' in window) window.cancelIdleCallback(idleTimer)
    else clearTimeout(idleTimer)
  }
})
</script>

<template>
  <section class="relative overflow-hidden bg-ink-900">
    <!-- Background Slider -->
    <div class="absolute inset-0">
      <template v-for="(slide, index) in slides" :key="slide.id">
        <div
          v-if="index === 0 || slidesReady"
          class="absolute inset-0 transition-opacity duration-700 ease-in-out"
          :class="{ 'opacity-100': currentSlide === index, 'opacity-0': currentSlide !== index }"
        >
          <img
            :src="$asset(slide.image)"
            :srcset="slide.srcset || undefined"
            :sizes="slide.srcset ? '100vw' : undefined"
            :alt="slide.alt"
            :width="slide.width"
            :height="slide.height"
            class="h-full w-full object-cover"
            :loading="index === 0 ? 'eager' : 'lazy'"
            :fetchpriority="index === 0 ? 'high' : 'low'"
            :decoding="index === 0 ? 'sync' : 'async'"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-ink-900/65 to-ink-900/25"></div>
        </div>
      </template>
    </div>

    <!-- Content -->
    <div class="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:px-6 lg:pt-20 lg:pb-24">
      <div class="max-w-xl lg:max-w-2xl">
        <h1 class="text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-4xl lg:text-[3.1rem] lg:leading-[1.15]">
          {{
            t(
              'Travel Malang Juanda & Surabaya 24 Jam',
              'Malang – Juanda Airport & Surabaya 24h Shuttle'
            )
          }}
        </h1>

        <p class="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:mt-4 sm:text-lg sm:leading-7">
          {{
            t(
              'Antar jemput langsung dari rumah, hotel, dan stasiun. Perjalanan via tol dengan driver berpengalaman.',
              'Door-to-door pickup from your home, hotel, or train station. Direct toll-road trips with experienced drivers.'
            )
          }}
        </p>

        <p class="mt-4 text-lg font-extrabold tracking-tight text-brand-400 sm:text-xl">
          {{ t('Mulai Rp150.000/orang', 'From IDR 150,000/person') }}
        </p>

        <ul class="mt-3.5 flex flex-col gap-2 text-sm font-semibold text-slate-100 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">
          <li class="inline-flex items-center gap-2">
            <font-awesome-icon :icon="faCheck" class="text-xs text-brand-400" />
            <span>{{ t('Jemput di alamat', 'Door-to-door pickup') }}</span>
          </li>
          <li class="inline-flex items-center gap-2">
            <font-awesome-icon :icon="faCheck" class="text-xs text-brand-400" />
            <span>{{ t('Reservasi 24 jam', '24-hour reservation') }}</span>
          </li>
          <li class="inline-flex items-center gap-2">
            <font-awesome-icon :icon="faCheck" class="text-xs text-brand-400" />
            <span>{{ t('Reguler dan carter pribadi', 'Shared & private charter') }}</span>
          </li>
        </ul>

        <div class="mt-6 flex flex-col items-start gap-3">
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="cta-glow inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-white sm:w-auto sm:text-base"
          >
            <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
            <span>{{ t('Cek Harga & Jadwal via WhatsApp', 'Check Rates & Schedule on WhatsApp') }}</span>
          </a>

          <a
            href="https://share.google/XVfAGbT1kTYnMESGD"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-[36px] items-center gap-2 text-sm font-semibold text-slate-200 underline decoration-white/40 underline-offset-4 transition hover:text-brand-300 hover:decoration-brand-300"
          >
            <font-awesome-icon :icon="faStar" class="text-xs text-brand-400" />
            <span>{{ t('Lihat ulasan pelanggan di Google', 'Read customer reviews on Google') }}</span>
          </a>
        </div>

        <!-- Compact Slider Dots -->
        <div class="mt-5 flex items-center gap-1 sm:mt-7">
          <button
            v-for="(slide, index) in slides"
            :key="slide.id"
            type="button"
            class="flex h-11 w-9 items-center justify-center rounded-lg"
            :aria-label="`Tampilkan foto hero ${index + 1}`"
            @click="goToSlide(index)"
          >
            <span
              class="block h-1.5 rounded-full transition-all duration-300"
              :class="currentSlide === index ? 'w-5 bg-brand-400' : 'w-2 bg-white/45 hover:bg-white/80'"
            ></span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

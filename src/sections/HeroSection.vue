<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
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
        <p class="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-400">
          {{ t('Gunz Travel Malang · Antar Jemput Alamat via Tol', 'Gunz Travel Malang · 24/7 Direct Transfers') }}
        </p>

        <h1 class="text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-4xl lg:text-[3.1rem] lg:leading-[1.15]">
          {{
            t(
              'Travel Malang Juanda & Surabaya 24 Jam, dan Sewa Mobil Malang',
              'Malang – Juanda Airport Shuttle, Car Rental & East Java Tours'
            )
          }}
        </h1>

        <p class="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:mt-4 sm:text-lg sm:leading-7">
          {{
            t(
              'Jemput langsung dari rumah, hotel, atau stasiun di Malang, Batu, dan Singosari mulai Rp150.000/kursi. Tersedia juga sewa mobil lepas kunci mulai 300 ribuan serta paket wisata Bromo & Jawa Timur.',
              'Direct pickup from your hotel, home, or train station in Malang & Batu to Juanda Airport (SUB) and Surabaya from IDR 150k/seat, plus car rental and Mount Bromo – Ijen tours.'
            )
          }}
        </p>

        <div class="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
          <!-- Desktop-only primary WA button (Mobile already has bottom sticky WA bar) -->
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="cta-glow hidden min-h-[46px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-white md:inline-flex"
          >
            <font-awesome-icon :icon="faWhatsapp" class="text-base" />
            <span>{{ t('Pesan via WhatsApp', 'Book via WhatsApp') }}</span>
          </a>

          <!-- Mobile primary action: scroll to quick price/schedule form -->
          <a
            href="#cek-harga"
            class="cta-glow inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-white md:hidden"
          >
            {{ t('Cek Harga & Jadwal', 'Check Rates & Schedule') }}
          </a>

          <router-link
            to="/paket-wisata/"
            class="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/40 bg-ink-900/45 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-ink-900 md:min-h-[46px]"
          >
            {{ t('Lihat Paket Wisata', 'Explore Tour Packages') }}
          </router-link>
        </div>

        <!-- Compact Slider Dots -->
        <div class="mt-6 flex items-center gap-1 sm:mt-8">
          <button
            v-for="(slide, index) in slides"
            :key="slide.id"
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-lg"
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

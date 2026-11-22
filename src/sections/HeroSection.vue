<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { faBolt, faClock, faCompass, faLocationDot, faShieldHalved, faVanShuttle } from '@fortawesome/free-solid-svg-icons'

defineProps({
  waHref: {
    type: String,
    required: true,
  },
})

const slides = [
  {
    id: 1,
    image: '/images/hero/malang-city.jpg',
    alt: 'Travel Malang Juanda - Pemandangan Kota Malang Gunz Travel',
  },
  {
    id: 2,
    image: '/images/hero/bromo-mountain.jpg',
    alt: 'Paket Wisata Bromo, B29 dan Tumpak Sewu dari Malang - Gunz Travel',
  },
  {
    id: 3,
    image: '/images/hero/juanda-airport.jpg',
    alt: 'Travel Malang Juanda 24 Jam - Antar Jemput Bandara Juanda Surabaya',
  },
]

const currentSlide = ref(0)
const isTransitioning = ref(false)
let slideInterval = null

const goToSlide = (index) => {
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
  slideInterval = setInterval(nextSlide, 5500)
})

onUnmounted(() => {
  if (slideInterval) {
    clearInterval(slideInterval)
    slideInterval = null
  }
})
</script>

<template>
  <section class="relative min-h-[540px] lg:min-h-[640px] overflow-hidden bg-ink-900">
    <!-- Background Slider -->
    <div class="absolute inset-0">
      <div
        v-for="(slide, index) in slides"
        :key="slide.id"
        class="absolute inset-0 transition-opacity duration-700 ease-in-out"
        :class="{ 'opacity-100': currentSlide === index, 'opacity-0': currentSlide !== index }"
      >
        <img
          :src="$asset(slide.image)"
          :alt="slide.alt"
          class="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-ink-900/70 to-ink-900/35"></div>
      </div>
    </div>

    <!-- Content -->
    <div class="relative z-10 mx-auto grid max-w-7xl gap-8 px-4 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-6 lg:py-24">
      <div class="flex flex-col justify-center">
        <div class="mb-5 flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink-900/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
            <font-awesome-icon class="text-brand-300" :icon="faBolt" />
            Respon cepat
          </span>
          <span class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink-900/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
            <font-awesome-icon class="text-brand-300" :icon="faClock" />
            24 jam by reservation
          </span>
          <span class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink-900/60 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
            <font-awesome-icon class="text-brand-300" :icon="faShieldHalved" />
            Driver berpengalaman
          </span>
        </div>

        <h1 class="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
          Travel Malang Juanda 24 Jam, Sewa Mobil &amp; Paket Wisata Jawa Timur
        </h1>

        <p class="mt-4 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
          Antar jemput door to door <strong>Malang, Batu, Surabaya &amp; Bandara Juanda</strong>, sewa mobil dengan driver, hingga trip wisata
          <strong>Bromo, B29 Lumajang, Tumpak Sewu &amp; Kawah Ijen</strong> untuk wisatawan lokal maupun mancanegara.
        </p>

        <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="cta-glow inline-flex min-h-[48px] items-center justify-center rounded-full bg-brand-500 px-7 py-3.5 text-base font-extrabold text-ink-900 transition hover:bg-white hover:text-ink-900"
          >
            Pesan via WhatsApp
          </a>
          <a
            href="#cek-harga"
            class="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/50 bg-ink-900/50 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-ink-900"
          >
            Cek harga cepat
          </a>
          <a
            href="#wisata"
            class="inline-flex min-h-[44px] items-center justify-center px-3 text-sm font-bold text-brand-200 underline decoration-brand-300/60 underline-offset-4 transition hover:text-white"
          >
            Lihat paket wisata Jawa Timur
          </a>
        </div>

        <div class="mt-8 grid gap-3 sm:grid-cols-3">
          <div class="rounded-2xl border border-white/15 bg-ink-900/60 p-4 backdrop-blur-sm">
            <div class="flex items-center gap-2 text-sm font-extrabold text-white">
              <font-awesome-icon class="text-brand-300" :icon="faLocationDot" />
              Jemput door to door
            </div>
            <p class="mt-1.5 text-xs leading-5 text-slate-200">Jemput di rumah, hotel, stasiun, atau Bandara Juanda T1/T2.</p>
          </div>
          <div class="rounded-2xl border border-white/15 bg-ink-900/60 p-4 backdrop-blur-sm">
            <div class="flex items-center gap-2 text-sm font-extrabold text-white">
              <font-awesome-icon class="text-brand-300" :icon="faVanShuttle" />
              Unit lengkap terawat
            </div>
            <p class="mt-1.5 text-xs leading-5 text-slate-200">Avanza, Innova Reborn, Pajero, Alphard, Hiace, dan Elf Long.</p>
          </div>
          <div class="rounded-2xl border border-white/15 bg-ink-900/60 p-4 backdrop-blur-sm">
            <div class="flex items-center gap-2 text-sm font-extrabold text-white">
              <font-awesome-icon class="text-brand-300" :icon="faCompass" />
              Wisata lokal &amp; bule
            </div>
            <p class="mt-1.5 text-xs leading-5 text-slate-200">Trip Bromo, B29, Tumpak Sewu, Ijen, hingga drop Pelabuhan Ketapang.</p>
          </div>
        </div>
      </div>

      <!-- Slider Indicators (Desktop) -->
      <div class="hidden items-end justify-end pb-4 lg:flex">
        <div class="flex items-center gap-1 rounded-full bg-ink-900/50 px-2 py-1 backdrop-blur-sm">
          <button
            v-for="(slide, index) in slides"
            :key="slide.id"
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-full"
            :aria-label="`Tampilkan foto hero ${index + 1}`"
            @click="goToSlide(index)"
          >
            <span
              class="block h-2 rounded-full transition-all duration-300"
              :class="currentSlide === index ? 'w-6 bg-brand-400' : 'w-2 bg-white/50 hover:bg-white/80'"
            ></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Slider Indicators -->
    <div class="relative z-20 flex justify-center pb-8 lg:hidden">
      <div class="flex items-center gap-1 rounded-full bg-ink-900/50 px-2 py-0.5">
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          class="flex h-11 w-11 items-center justify-center rounded-full"
          :aria-label="`Tampilkan foto hero ${index + 1}`"
          @click="goToSlide(index)"
        >
          <span
            class="block h-2 rounded-full transition-all duration-300"
            :class="currentSlide === index ? 'w-6 bg-brand-400' : 'w-2 bg-white/50'"
          ></span>
        </button>
      </div>
    </div>
  </section>
</template>

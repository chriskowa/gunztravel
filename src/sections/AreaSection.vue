<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useLang } from '../composables/useLang'

const { t } = useLang()

defineProps({
  areas: {
    type: Array,
    required: true,
  },
})

const sectionEl = ref(null)
const bgEl = ref(null)
const bgLoaded = ref(false)
let observer = null

function updateParallax() {
  if (!sectionEl.value || !bgEl.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = sectionEl.value.getBoundingClientRect()
  const vh = window.innerHeight || 0
  if (rect.bottom < 0 || rect.top > vh) return
  const total = vh + rect.height
  const progress = total > 0 ? Math.min(1, Math.max(0, 1 - (rect.top + rect.height) / total)) : 0
  const scale = 1.06 + progress * 0.14
  const translateY = (progress - 0.5) * 20

  bgEl.value.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`
}

onMounted(() => {
  if ('IntersectionObserver' in window && sectionEl.value) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          bgLoaded.value = true
          observer?.disconnect()
        }
      },
      { rootMargin: '250px 0px' },
    )
    observer.observe(sectionEl.value)
  } else {
    bgLoaded.value = true
  }

  updateParallax()
  window.addEventListener('scroll', updateParallax, { passive: true })
  window.addEventListener('resize', updateParallax)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', updateParallax)
  window.removeEventListener('resize', updateParallax)
})
</script>

<template>
  <section ref="sectionEl" class="relative overflow-hidden bg-ink-900 py-12 text-white lg:py-18">
    <!-- Bromo Parallax Background -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        ref="bgEl"
        class="h-full w-full bg-cover bg-center bg-no-repeat transition-transform duration-100 ease-out will-change-transform"
        :style="bgLoaded ? { backgroundImage: `url('${$asset('bromo.webp')}')` } : undefined"
      ></div>
      <div class="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/75 to-ink-900/90"></div>
    </div>

    <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-400">
          {{ t('Area Layanan & Rute Favorit', 'Coverage & Popular Routes') }}
        </p>
        <h2 class="mt-1.5 text-xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
          {{ t('Jemput langsung di Malang Raya hingga perjalanan luar kota', 'Door-to-door pickup across Greater Malang & East Java') }}
        </h2>
        <p class="mt-2.5 text-sm leading-6 text-slate-300">
          {{
            t(
              'Penjemputan melayani Malang Kota, Kota Batu, Singosari, Lawang, hingga Kepanjen menuju Surabaya, Bandara Juanda, dan destinasi Jawa Timur.',
              'Pickup across Malang City, Batu, Singosari, Lawang, and Kepanjen to Juanda Airport, Surabaya, East Java landmarks, and Bali ferry port.',
            )
          }}
        </p>
      </div>
      <div class="mt-6 flex flex-wrap justify-center gap-2 sm:gap-2.5">
        <span
          v-for="area in areas"
          :key="area"
          class="rounded-xl border border-white/25 bg-ink-900/65 px-3.5 py-2 text-center text-xs font-extrabold text-white backdrop-blur-sm sm:px-4 sm:text-sm"
        >
          {{ area }}
        </span>
      </div>
    </div>
  </section>
</template>

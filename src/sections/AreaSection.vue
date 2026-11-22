<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps({
  areas: {
    type: Array,
    required: true,
  },
})

const sectionEl = ref(null)
const bgEl = ref(null)

function updateParallax() {
  if (!sectionEl.value || !bgEl.value) return

  const rect = sectionEl.value.getBoundingClientRect()
  const vh = window.innerHeight || 0

  const total = vh + rect.height
  const progress = total > 0 ? Math.min(1, Math.max(0, 1 - (rect.top + rect.height) / total)) : 0

  const scale = 1.06 + progress * 0.14
  const translateY = (progress - 0.5) * 20

  bgEl.value.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`
}

onMounted(() => {
  updateParallax()
  window.addEventListener('scroll', updateParallax, { passive: true })
  window.addEventListener('resize', updateParallax)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateParallax)
  window.removeEventListener('resize', updateParallax)
})
</script>

<template>
  <section id="area" ref="sectionEl" class="relative overflow-hidden px-4 py-16 lg:px-6 lg:py-24">
    <div class="pointer-events-none absolute inset-0">
      <div
        ref="bgEl"
        class="absolute inset-0 bg-ink-900 bg-cover bg-center will-change-transform"
        :style="{ backgroundImage: `url('${$asset('bromo.webp')}')` }"
      ></div>
      <div class="absolute inset-0 bg-ink-900/75"></div>
    </div>

    <div class="relative mx-auto max-w-7xl">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-xs font-extrabold uppercase tracking-wider text-brand-200">Area Layanan</p>
        <h2 class="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
          Melayani Malang, Batu, Juanda, Surabaya, Bromo, Lumajang, Banyuwangi &amp; Bali
        </h2>
        <p class="mt-3 text-sm leading-6 text-slate-200 sm:text-base sm:leading-7">
          Penjemputan fleksibel di rumah, hotel, stasiun, terminal, atau Bandara Juanda sesuai kesepakatan.
        </p>
      </div>

      <div class="mt-8 flex flex-wrap justify-center gap-2.5">
        <div
          v-for="area in areas"
          :key="area"
          class="rounded-full border border-white/25 bg-ink-900/60 px-4 py-2 text-center text-xs font-extrabold text-white backdrop-blur-sm sm:px-5 sm:py-2.5 sm:text-sm"
        >
          {{ area }}
        </div>
      </div>
    </div>
  </section>
</template>

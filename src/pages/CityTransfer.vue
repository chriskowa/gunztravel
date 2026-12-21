<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLang } from '../composables/useLang'
import { GUNZ_WA_PHONE } from '../utils/whatsappBooking'

const props = defineProps({ trip: { type: Object, required: true } })
const { t } = useLang()
const route = useRoute()
const reverse = computed(() => ({
  path: '/travel-' + props.trip.to.toLowerCase() + '-' + props.trip.from.toLowerCase() + '/',
  query: route.query,
}))
const contact = computed(() => {
  const { from, to } = props.trip
  const msg = t(
    'Halo Gunz Travel, saya ingin cek jadwal dan tarif travel dari ' + from + ' ke ' + to + '.',
    'Hello Gunz Travel, please send times and fares from ' + from + ' to ' + to + '.',
  )
  return 'https://wa.me/' + GUNZ_WA_PHONE + '?text=' + encodeURIComponent(msg)
})
</script>

<template>
  <main class="mx-auto max-w-6xl px-5 py-8 md:py-16">
    <div class="grid items-center gap-8 lg:grid-cols-2">
      <section>
        <p class="mb-3 font-semibold text-brand-800">{{ t('Travel antar kota', 'City transfers') }}</p>
        <h1 class="text-4xl font-bold tracking-tight md:text-5xl">
          Travel {{ trip.from }} {{ t('ke', 'to') }} {{ trip.to }}
        </h1>
        <p class="mt-5 text-lg leading-relaxed text-slate-700">{{ t(trip.id, trip.en) }}</p>
        <a :href="contact" target="_blank" rel="noopener" class="mt-6 inline-flex rounded-xl bg-emerald-800 px-5 py-4 font-bold text-white hover:bg-emerald-900">
          {{ t('Cek tarif & jadwal via WhatsApp', 'Check fares & times on WhatsApp') }}
        </a>
        <p class="mt-3 text-sm text-slate-600">{{ t('Siapkan tanggal perjalanan dan jumlah penumpang.', 'Include your travel date and passenger count.') }}</p>
        <router-link :to="reverse" class="mt-5 inline-block font-semibold underline underline-offset-4">
          {{ t('Arah sebaliknya', 'Return trip') }} ? {{ trip.to }} ? {{ trip.from }}
        </router-link>
      </section>
      <img :src="trip.image" alt="" class="aspect-[4/3] w-full rounded-2xl object-cover" fetchpriority="high" />
    </div>
    <dl class="mt-10 grid gap-6 border-t border-slate-200 pt-6 md:grid-cols-2">
      <div v-for="side in ['pickup', 'drop']" :key="side">
        <dt class="text-xl font-bold">{{ side === 'pickup' ? t('Jemput di ', 'Pickup in ') + trip.from : t('Antar ke ', 'Drop-off in ') + trip.to }}</dt>
        <dd class="mt-2 text-slate-700">{{ trip[side].join(' ? ') }}</dd>
      </div>
    </dl>
  </main>
</template>

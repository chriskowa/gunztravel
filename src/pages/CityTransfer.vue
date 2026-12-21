<script setup>
import { computed } from 'vue'
import TravelLandingPage from './TravelLandingPage.vue'
import { useLang } from '../composables/useLang'

const props = defineProps({ trip: { type: Object, required: true } })
const { t } = useLang()
const details = computed(() => {
  const { from, to, pickup, drop, id, en, image } = props.trip
  const label = from + ' \u2192 ' + to
  const airport = from === 'Juanda'
  const tip = airport
    ? t('Kirim nomor penerbangan dan terminal kedatangan agar admin bisa menentukan titik temu.', 'Share your flight number and arrival terminal to arrange a meeting point.')
    : t('Kirim lokasi penjemputan, alamat tujuan, dan jam tiba yang Anda inginkan.', 'Share your pickup and destination addresses and preferred arrival time.')
  const price = t('Cek tarif via WA', 'Ask for a quote')
  return {
    title: 'Travel ' + from + t(' ke ', ' to ') + to,
    subtitle: t(id, en), routeLabel: label, heroImage: image,
    bookingService: 'Travel ' + from + ' ' + to,
    pickupAreas: pickup, dropAreas: drop, priceFrom: price,
    schedule: [{
      time: airport ? t('Setelah mendarat', 'After landing') : t('Jam jemput', 'Pickup time'),
      eta: t('Konfirmasi via WA', 'Confirm via WhatsApp'),
      note: tip,
    }],
    notes: [tip, t('Sertakan jumlah penumpang dan koper agar admin dapat mencocokkan kapasitas kendaraan.', 'Share your passenger and luggage count so we can check vehicle capacity.')],
    pricingOptions: [
      { tag: label, name: t('Travel reguler', 'Shared shuttle'), price, desc: t('Tarif per orang sesuai titik jemput dan tujuan.', 'Per person, based on pickup and destination.'), features: pickup },
      { tag: label, name: t('Carter satu mobil', 'Private car'), price, desc: t('Untuk keluarga atau rombongan yang ingin berangkat bersama.', 'For families or groups travelling together.'), features: drop },
    ],
    faqs: [
      { q: t('Di mana saya bisa dijemput di ', 'Where can I be picked up in ') + from + '?', a: pickup.join(', ') + '. ' + tip },
      { q: t('Bagaimana cara cek tarif ke ', 'How do I check fares to ') + to + '?', a: t('Kirim tanggal perjalanan, jumlah penumpang, dan kedua alamat melalui WhatsApp. Admin akan mengonfirmasi tarif sebelum Anda memesan.', 'Send your travel date, passenger count and addresses via WhatsApp for a quote before booking.') },
    ],
  }
})
</script>

<template>
  <TravelLandingPage :key="trip.path" :transfer="trip" v-bind="details" />
  <p class="mx-auto max-w-6xl px-5 py-4 text-xs text-slate-600">
    <a class="underline" :href="'https://commons.wikimedia.org/wiki/File:' + trip.photo[3]">{{ trip.photo[1] }}</a>
    &middot; {{ trip.photo[2] }} &middot;
    <a class="underline" :href="'https://creativecommons.org/licenses/' + trip.photo[4] + '/'">CC {{ trip.photo[4].replace('/', ' ').toUpperCase() }}</a>
  </p>
</template>

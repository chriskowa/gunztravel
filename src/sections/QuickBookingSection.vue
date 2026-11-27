<script setup>
import { reactive, watch } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '../composables/useLang'

const { t } = useLang()

const props = defineProps({
  defaultService: {
    type: String,
    default: 'Travel Malang Juanda',
  },
  defaultDestination: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['submit'])

const booking = reactive({
  service: props.defaultService,
  car: 'Belum memilih',
  date: '',
  passengers: '',
  destination: props.defaultDestination,
})

watch(
  () => [props.defaultService, props.defaultDestination],
  ([srv, dest]) => {
    if (srv) booking.service = srv
    if (dest !== undefined) booking.destination = dest
  }
)

function submit() {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: 'quick_booking_whatsapp',
      service: booking.service,
      car: booking.car,
      destination: booking.destination || '',
      page_path: window.location.pathname,
    })
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-16762703567/IFGfCPHe_PMaEM-dirk-',
        transport_type: 'beacon',
      })
    }
  }
  emit('submit', { ...booking })
}
</script>

<template>
  <section id="cek-harga" class="relative z-10 -mt-5 px-4 lg:-mt-8 lg:px-6">
    <div class="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:p-6">
      <div class="grid gap-4 lg:grid-cols-[0.68fr_1.32fr] lg:items-center lg:gap-6">
        <div>
          <p class="text-[11px] font-extrabold uppercase tracking-wider text-brand-800">
            {{ t('Cek Harga & Kursi', 'Quick Rate Check') }}
          </p>
          <h2 class="mt-1 text-lg font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ t('Cek ketersediaan via WhatsApp', 'Check availability on WhatsApp') }}
          </h2>
          <p class="mt-1 hidden text-sm leading-6 text-slate-600 sm:block">
            {{ t('Isi data singkat untuk membuat format pesan otomatis ke admin Gunz Travel.', 'Fill in quick details to send an automated inquiry to our team.') }}
          </p>
        </div>

        <form class="grid grid-cols-2 gap-2.5 lg:grid-cols-12 lg:gap-3" @submit.prevent="submit">
          <label class="col-span-2 grid min-w-0 gap-1 sm:col-span-1 lg:col-span-4">
            <span class="text-xs font-bold text-slate-700">{{ t('Layanan', 'Service') }}</span>
            <select
              v-model="booking.service"
              class="block h-11 w-full max-w-full min-w-0 truncate rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            >
              <optgroup :label="t('Travel & Bandara', 'Airport & Shuttle')">
                <option>Travel Malang Juanda</option>
                <option>Travel Juanda Malang</option>
                <option>Travel Malang Surabaya</option>
                <option>Travel Batu Juanda</option>
              </optgroup>
              <optgroup :label="t('Sewa Mobil (Lepas Kunci / Driver)', 'Car Rental')">
                <option>Sewa Mobil Lepas Kunci</option>
                <option>Sewa Mobil Malang (Dengan Driver)</option>
                <option>Sewa Hiace Malang</option>
                <option>Sewa Elf Malang</option>
              </optgroup>
              <optgroup :label="t('Paket Wisata Jawa Timur', 'East Java Tours')">
                <option>Paket Wisata Bromo</option>
                <option>Paket Fun Trail Savana Bromo</option>
                <option>Paket Wisata B29 Lumajang</option>
                <option>Paket Wisata Tumpak Sewu</option>
                <option>Paket Wisata Kawah Ijen</option>
                <option>Tour Bromo - Tumpak Sewu - Ijen</option>
                <option>Paket Wisata Pantai Selatan Malang</option>
                <option>Paket Wisata Ranu Regulo</option>
                <option>City Tour Malang Batu</option>
                <option>Wisata Religi Malang</option>
              </optgroup>
            </select>
          </label>

          <label class="col-span-2 grid min-w-0 gap-1 sm:col-span-1 lg:col-span-4">
            <span class="text-xs font-bold text-slate-700">{{ t('Armada', 'Vehicle') }}</span>
            <select
              v-model="booking.car"
              class="block h-11 w-full max-w-full min-w-0 truncate rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            >
              <option value="Belum memilih">{{ t('Belum memilih', 'Not selected') }}</option>
              <option>Brio / Ayla / Agya</option>
              <option>Avanza / Mobilio</option>
              <option>Innova Reborn</option>
              <option>Alphard / Vellfire</option>
              <option>Pajero / Fortuner VRZ</option>
              <option>Hiace Commuter / Premio</option>
              <option>Elf Long 18 Seat / 14 Seat</option>
            </select>
          </label>

          <label class="col-span-1 grid min-w-0 gap-1 lg:col-span-4">
            <span class="text-xs font-bold text-slate-700">{{ t('Tanggal', 'Date') }}</span>
            <input
              v-model="booking.date"
              type="date"
              class="block h-11 w-full max-w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <label class="col-span-1 grid min-w-0 gap-1 lg:col-span-3">
            <span class="text-xs font-bold text-slate-700">{{ t('Penumpang', 'Pax') }}</span>
            <input
              v-model="booking.passengers"
              type="number"
              min="1"
              :placeholder="t('Jumlah', 'Guests')"
              class="block h-11 w-full max-w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <label class="col-span-2 grid min-w-0 gap-1 sm:col-span-1 lg:col-span-5">
            <span class="text-xs font-bold text-slate-700">{{ t('Titik Jemput / Tujuan', 'Pickup / Destination') }}</span>
            <input
              v-model="booking.destination"
              type="text"
              :placeholder="t('Contoh: Singosari ke Juanda / Bromo', 'e.g. Malang Hotel to Bromo')"
              class="block h-11 w-full max-w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <button
            class="cta-glow col-span-2 flex h-11 w-full items-center justify-center gap-2 self-end rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white sm:col-span-1 lg:col-span-4"
            type="submit"
          >
            <font-awesome-icon :icon="faWhatsapp" class="text-base" />
            <span>{{ t('Cek via WhatsApp', 'Check via WhatsApp') }}</span>
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

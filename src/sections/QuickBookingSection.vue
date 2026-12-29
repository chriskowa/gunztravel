<script setup>
import { cityTransfers } from '../data/cityTransfers'
import { SURABAYA_AREAS } from '../data/surabayaAreas'
const routeServices = cityTransfers.map(({ from, to }) => 'Travel ' + from + ' ' + to)
const areaServices = SURABAYA_AREAS.map((a) => a.bookingService)
import { computed, reactive, ref, watch } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faLocationCrosshairs, faLocationDot, faSpinner, faXmark } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'
import { usePickupGeolocation } from '../composables/usePickupGeolocation'

const { t } = useLang()
const pickupInputRef = ref(null)
const formError = ref('')
let lastSubmitAt = 0

const SERVICE_OPTIONS = [
  'Travel Malang Juanda',
  'Travel Juanda Malang',
  'Travel Malang Surabaya',
  'Travel Batu Juanda',
  ...routeServices,
  'Sewa Mobil Lepas Kunci',
  'Sewa Mobil Malang (Dengan Driver)',
  'Sewa Hiace Malang',
  'Sewa Elf Malang',
  'Sewa Bus Pariwisata Malang',
  'Paket Wisata Bromo',
  'Paket Fun Trail Savana Bromo',
  'Paket Wisata B29 Lumajang',
  'Paket Wisata Tumpak Sewu',
  'Paket Wisata Kawah Ijen',
  'Tour Bromo - Tumpak Sewu - Ijen',
  'Paket Wisata Pantai Selatan Malang',
  'Travel & Wisata Tanjung Penyu',
  'Paket Wisata Ranu Regulo',
  'City Tour Malang Batu',
  'Wisata Religi Malang',
]

function normalizeServiceValue(raw) {
  const val = String(raw || '').trim()
  if (!val) return 'Travel Malang Juanda'
  if (SERVICE_OPTIONS.includes(val) || areaServices.includes(val)) return val
  const lower = val.toLowerCase()
  if (lower.includes('tanjung penyu')) return 'Travel & Wisata Tanjung Penyu'
  if (lower.includes('fun trail') || lower.includes('savana')) return 'Paket Fun Trail Savana Bromo'
  if (lower.includes('b29')) return 'Paket Wisata B29 Lumajang'
  if (lower.includes('tumpak sewu') && lower.includes('ijen')) return 'Tour Bromo - Tumpak Sewu - Ijen'
  if (lower.includes('tumpak sewu')) return 'Paket Wisata Tumpak Sewu'
  if (lower.includes('ijen')) return 'Paket Wisata Kawah Ijen'
  if (lower.includes('bromo')) return 'Paket Wisata Bromo'
  if (lower.includes('pantai selatan')) return 'Paket Wisata Pantai Selatan Malang'
  if (lower.includes('ranu regulo')) return 'Paket Wisata Ranu Regulo'
  if (lower.includes('city tour')) return 'City Tour Malang Batu'
  if (lower.includes('religi') || lower.includes('ziarah')) return 'Wisata Religi Malang'
  if (lower.includes('self-drive') || lower.includes('lepas kunci')) return 'Sewa Mobil Lepas Kunci'
  if (lower.includes('hiace')) return 'Sewa Hiace Malang'
  if (lower.includes('elf')) return 'Sewa Elf Malang'
  if (lower.includes('bus') || lower.includes('bis')) return 'Sewa Bus Pariwisata Malang'
  if (lower.includes('sewa mobil')) return 'Sewa Mobil Malang (Dengan Driver)'
  if (lower.includes('juanda malang')) return 'Travel Juanda Malang'
  if (lower.includes('batu') && lower.includes('juanda')) return 'Travel Batu Juanda'
  if (lower.includes('malang') && lower.includes('juanda')) return 'Travel Malang Juanda'
  if (lower.includes('surabaya')) return 'Travel Malang Surabaya'
  return val
}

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
  service: normalizeServiceValue(props.defaultService),
  car: 'Belum memilih',
  date: '',
  flightTime: '',
  passengers: '',
  pickup: '',
  destination: props.defaultDestination,
})

const hasCustomServiceOption = computed(() => Boolean(booking.service) && !SERVICE_OPTIONS.includes(booking.service))

const todayIso = computed(() => {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
})

const flightTimeLabel = computed(() => {
  const srv = String(booking.service || '').toLowerCase()
  if (srv.startsWith('travel juanda ')) {
    return t('Jam Landing Pesawat', 'Flight Arrival Time')
  }
  if (srv.includes('juanda')) {
    return t('Jam Keberangkatan Pesawat', 'Flight Departure Time')
  }
  if (srv.startsWith('travel ')) return t('Jam Jemput', 'Pickup Time')
  return t('Jam Keberangkatan / Pesawat', 'Departure / Flight Time')
})

const { locating, locationError, coords, clearCoords, formatMapsUrl, detectLocation } = usePickupGeolocation(t)

watch(
  () => [props.defaultService, props.defaultDestination],
  ([srv, dest]) => {
    if (srv) booking.service = normalizeServiceValue(srv)
    if (dest !== undefined) booking.destination = dest
  }
)

watch(
  () => booking.pickup,
  (val) => {
    if (!String(val || '').trim()) {
      clearCoords()
    }
  }
)

function handleDetectLocation() {
  detectLocation((resolvedAddress) => {
    booking.pickup = resolvedAddress
    pickupInputRef.value?.focus()
  })
}

function submit() {
  formError.value = ''
  const now = Date.now()
  if (now - lastSubmitAt < 800) return

  if (booking.date && booking.date < todayIso.value) {
    formError.value = t(
      'Tanggal keberangkatan tidak boleh di masa lalu. Silakan pilih tanggal hari ini atau setelahnya.',
      'Departure date cannot be in the past. Please pick today or a future date.',
    )
    return
  }

  let cleanPax = ''
  if (booking.passengers !== '' && booking.passengers !== null && booking.passengers !== undefined) {
    const num = Number(booking.passengers)
    if (!Number.isFinite(num) || num < 1 || num > 200) {
      formError.value = t(
        'Jumlah penumpang harus antara 1 sampai 200 orang.',
        'Passenger count must be between 1 and 200.',
      )
      return
    }
    cleanPax = String(Math.floor(num))
  }

  lastSubmitAt = now

  const pickupText = String(booking.pickup || '').trim()
  const mapsUrl = formatMapsUrl()
  const pickupForWa =
    coords.value && pickupText && !pickupText.includes('maps.google.com')
      ? `${pickupText} (${mapsUrl})`
      : pickupText || (mapsUrl ? mapsUrl : '')

  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: 'quick_booking_whatsapp',
      service: booking.service,
      car: booking.car,
      flight_time: booking.flightTime || '',
      pickup: pickupText,
      used_geolocation: Boolean(coords.value),
      destination: booking.destination || '',
      page_path: window.location.pathname,
    })
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'quick_booking_whatsapp', {
        service: booking.service,
        car: booking.car,
        page_path: window.location.pathname,
        transport_type: 'beacon',
      })
      window.gtag('event', 'conversion', {
        send_to: 'AW-16762703567/IFGfCPHe_PMaEM-dirk-',
        transport_type: 'beacon',
      })
    }
  }
  emit('submit', { ...booking, passengers: cleanPax, pickup: pickupForWa, flightTimeLabel: flightTimeLabel.value })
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
            {{ t('Isi detail singkat di samping, lalu kirim ke WhatsApp admin untuk cek kursi dan tarif.', 'Fill in your trip details and send them straight to our WhatsApp admin to check availability.') }}
          </p>
        </div>

        <form class="grid grid-cols-2 items-start gap-2.5 lg:grid-cols-12 lg:gap-3" @submit.prevent="submit">
          <label class="col-span-2 grid min-w-0 gap-1 sm:col-span-1 lg:col-span-4">
            <span class="text-xs font-bold text-slate-700">{{ t('Layanan', 'Service') }}</span>
            <select
              v-model="booking.service"
              class="block h-11 w-full max-w-full min-w-0 truncate rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            >
              <option v-if="hasCustomServiceOption" :value="booking.service">{{ booking.service }}</option>
              <optgroup :label="t('Travel & Bandara', 'Airport & Shuttle')">
                <option>Travel Malang Juanda</option>
                <option>Travel Juanda Malang</option>
                <option>Travel Malang Surabaya</option>
                <option>Travel Batu Juanda</option>
                <option v-for="service in routeServices" :key="service">{{ service }}</option>
              </optgroup>
              <optgroup :label="t('Sewa Mobil & Bus Pariwisata', 'Car & Bus Rental')">
                <option>Sewa Mobil Lepas Kunci</option>
                <option>Sewa Mobil Malang (Dengan Driver)</option>
                <option>Sewa Hiace Malang</option>
                <option>Sewa Elf Malang</option>
                <option>Sewa Bus Pariwisata Malang</option>
              </optgroup>
              <optgroup :label="t('Paket Wisata Jawa Timur', 'East Java Tours')">
                <option>Paket Wisata Bromo</option>
                <option>Paket Fun Trail Savana Bromo</option>
                <option>Paket Wisata B29 Lumajang</option>
                <option>Paket Wisata Tumpak Sewu</option>
                <option>Paket Wisata Kawah Ijen</option>
                <option>Tour Bromo - Tumpak Sewu - Ijen</option>
                <option>Paket Wisata Pantai Selatan Malang</option>
                <option>Travel & Wisata Tanjung Penyu</option>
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
              <option>Bus Pariwisata (Medium 30–35 / Big Bus 45–59 Seat)</option>
            </select>
          </label>

          <label class="col-span-1 grid min-w-0 gap-1 lg:col-span-2">
            <span class="text-xs font-bold text-slate-700">{{ t('Tanggal', 'Date') }}</span>
            <input
              v-model="booking.date"
              type="date"
              :min="todayIso"
              class="block h-11 w-full max-w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <label class="col-span-1 grid min-w-0 gap-1 lg:col-span-2">
            <span class="text-xs font-bold text-slate-700">{{ t('Penumpang', 'Pax') }}</span>
            <input
              v-model="booking.passengers"
              type="number"
              inputmode="numeric"
              min="1"
              max="200"
              :placeholder="t('Jumlah', 'Guests')"
              class="block h-11 w-full max-w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <label class="col-span-2 grid min-w-0 gap-1 sm:col-span-1 lg:col-span-3">
            <span class="truncate text-xs font-bold text-slate-700">{{ flightTimeLabel }}</span>
            <input
              id="quick-flight-time-input"
              v-model="booking.flightTime"
              type="time"
              class="block h-11 w-full max-w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <div class="col-span-2 grid min-w-0 gap-1 lg:col-span-5">
            <label for="quick-pickup-input" class="text-xs font-bold text-slate-700">
              {{ t('Lokasi Jemput', 'Pickup Location') }}
            </label>
            <div class="flex min-w-0 gap-1.5">
              <input
                id="quick-pickup-input"
                ref="pickupInputRef"
                v-model="booking.pickup"
                type="text"
                list="quick-pickup-areas"
                :placeholder="t('Alamat atau lokasi jemput', 'Pickup address or location')"
                class="block h-11 w-full max-w-full min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
              />
              <button
                type="button"
                :disabled="locating"
                :title="t('Deteksi alamat jemput via GPS', 'Detect pickup address via GPS')"
                :aria-label="t('Deteksi lokasi saya saat ini', 'Detect my current location')"
                class="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-brand-300 bg-brand-50 px-3 text-xs font-extrabold text-brand-800 transition hover:bg-brand-500 hover:text-ink-900 disabled:cursor-wait disabled:opacity-70"
                @click="handleDetectLocation"
              >
                <font-awesome-icon
                  :icon="locating ? faSpinner : faLocationCrosshairs"
                  :class="locating ? 'animate-spin' : ''"
                />
                <span>{{ locating ? t('Mencari...', 'Locating...') : t('Deteksi Lokasi', 'Detect') }}</span>
              </button>
            </div>
            <datalist id="quick-pickup-areas">
              <option value="Malang Kota (Klojen / Lowokwaru)" />
              <option value="Kota Batu (Hotel / Villa)" />
              <option value="Singosari / Karangploso" />
              <option value="Lawang / Kepanjen" />
              <option value="Stasiun Malang Kota Baru" />
              <option value="Bandara Juanda Terminal 1 (T1)" />
              <option value="Bandara Juanda Terminal 2 (T2)" />
              <option value="Surabaya Kota / Stasiun Gubeng" />
            </datalist>
            <div v-if="coords" class="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] font-bold text-emerald-800">
              <span class="inline-flex items-center gap-1">
                <font-awesome-icon :icon="faLocationDot" />
                {{ t('Pin GPS aktif untuk driver', 'GPS pin attached for driver') }}
              </span>
              <button
                type="button"
                class="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-slate-600 underline hover:bg-slate-100 hover:text-slate-900"
                @click="clearCoords"
              >
                <font-awesome-icon :icon="faXmark" class="text-[10px]" />
                {{ t('Hapus pin', 'Remove pin') }}
              </button>
            </div>
            <p v-else-if="locationError" role="alert" class="mt-0.5 text-[11px] font-semibold text-red-700">
              {{ locationError }}
            </p>
          </div>

          <label class="col-span-2 grid min-w-0 gap-1 sm:col-span-1 lg:col-span-4">
            <span class="text-xs font-bold text-slate-700">{{ t('Tujuan', 'Destination') }}</span>
            <input
              v-model="booking.destination"
              type="text"
              :placeholder="t('Contoh: Bandara Juanda / Surabaya / Bromo', 'e.g. Juanda Airport / Bromo')"
              class="block h-11 w-full max-w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <div class="col-span-2 self-center lg:col-span-8">
            <p v-if="formError" role="alert" class="text-xs font-bold leading-5 text-red-700">
              {{ formError }}
            </p>
            <p v-else class="text-xs leading-5 text-slate-500">
              {{
                booking.service.includes('Juanda') ? t(
                  'Isi jam keberangkatan / landing pesawat untuk rute Bandara Juanda agar admin merekomendasikan jam jemput paling aman.',
                  'Enter your flight departure or arrival time for Juanda Airport routes so we can suggest the safest pickup slot.',
                ) : t('Isi jam jemput yang diinginkan. Admin akan mengonfirmasi jadwal.', 'Enter your preferred pickup time for confirmation.')
              }}
            </p>
          </div>

          <button
            class="cta-glow col-span-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white lg:col-span-4"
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

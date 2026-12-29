<script setup>
import { computed, onUnmounted, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faBus,
  faCircleCheck,
  faClock,
  faHeadset,
  faLocationDot,
  faTicket,
  faUserGroup,
  faVanShuttle,
} from '@fortawesome/free-solid-svg-icons'
import { fleets } from '../data/fleets'
import { SURABAYA_AREAS } from '../data/surabayaAreas'
import { useLang } from '../composables/useLang'
import { openWhatsAppBooking } from '../utils/whatsappBooking'
import FleetSection from '../sections/FleetSection.vue'
import OfficePoolMapSection from '../sections/OfficePoolMapSection.vue'
import QuickBookingSection from '../sections/QuickBookingSection.vue'
import StepsSection from '../sections/StepsSection.vue'

const { isEn, t } = useLang()

const props = defineProps({
  transfer: { type: Object, default: null },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  routeLabel: { type: String, required: true },
  bookingService: { type: String, default: 'Travel Malang Juanda' },
  priceFrom: { type: String, required: true },
  pricingOptions: { type: Array, default: () => [] },
  pickupAreas: { type: Array, required: true },
  dropAreas: { type: Array, required: true },
  schedule: { type: Array, required: true },
  notes: { type: Array, default: () => [] },
  heroImage: { type: String, default: '' },
  gallery: { type: Array, default: () => [] },
  faqs: { type: Array, default: () => [] },
  guideSections: { type: Array, default: () => [] },
  relatedGuides: { type: Array, default: () => [] },
  parentRoute: { type: Object, default: null },
  defaultDestinationOverride: { type: String, default: '' },
  showSurabayaHub: { type: Boolean, default: false },
})

const phone = '6281805093192'
const heroImageOk = ref(true)
const showHeroImage = computed(() => Boolean(props.heroImage) && heroImageOk.value)

const waHref = computed(() => {
  const text = isEn.value
    ? `Hello Gunz Travel, I would like to check seat availability and rates for ${props.routeLabel}.`
    : `Halo Gunz Travel, saya ingin cek ketersediaan kursi & booking ${props.routeLabel}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function waOption(optName) {
  const text = isEn.value
    ? `Hello Gunz Travel, I would like to inquire about rates & schedule for ${optName} (${props.routeLabel}).`
    : `Halo Gunz Travel, saya ingin tanya harga & jadwal ${optName} (${props.routeLabel}).`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

const defaultBookingDestination = computed(() => {
  if (props.defaultDestinationOverride) return props.defaultDestinationOverride
  if (props.transfer) return props.transfer.to
  const srv = String(props.bookingService || '').toLowerCase()
  if (srv.includes('juanda malang')) return 'Malang / Batu'
  if (srv.includes('juanda')) return 'Bandara Juanda (T1 / T2)'
  if (srv.includes('surabaya')) return 'Surabaya'
  return ''
})

function sendBooking(booking) {
  openWhatsAppBooking(booking, {
    isEn: isEn.value,
    introId: `Halo Gunz Travel, saya ingin cek ketersediaan & harga untuk ${props.routeLabel}:`,
    introEn: `Hello Gunz Travel, I would like to book ${props.routeLabel}:`,
  })
}

const resolvedPricingOptions = computed(() => {
  if (props.pricingOptions?.length) return props.pricingOptions
  return [
    {
      tag: t('Reguler Per Kursi', 'Shared Shuttle'),
      name: t('Travel Reguler (Antar Jemput Alamat)', 'Direct Shared Shuttle'),
      price: props.priceFrom,
      desc: t(
        'Dijemput di alamat Malang/Batu/Singosari dan diantar langsung ke titik tujuan.',
        'Doorstep pickup in Malang/Batu/Singosari directly to your drop point via toll road.',
      ),
      features: isEn.value
        ? ['Toll road included', 'Experienced driver', 'Scheduled departure slots']
        : ['Via jalan tol', 'Driver berpengalaman', 'Berangkat sesuai slot jadwal'],
    },
    {
      tag: t('Private / Rombongan', 'Private Charter'),
      name: t('Carter Drop Private Mobil', 'Private Car Drop-off Charter'),
      price: t('Mulai Rp450.000/mobil', 'From IDR 450k / car'),
      desc: t(
        'Satu unit khusus untuk keluarga atau tamu dinas. Bebas atur jam jemput tanpa gabung penumpang lain.',
        'Dedicated private vehicle for families or business guests with custom departure time.',
      ),
      features: isEn.value
        ? ['Choose your pickup time', 'All-in driver + fuel + toll', 'Avanza, Innova, Hiace options']
        : ['Bebas pilih jam berangkat', 'Include driver, BBM & tol', 'Pilihan Avanza, Innova, Hiace'],
    },
  ]
})

const resolvedGallery = computed(() => {
  if (props.gallery?.length) return props.gallery
  return [
    { src: '/images/armada/innova-reborn-gunz.webp', alt: `${props.title} - Armada Innova Reborn Gunz Travel`, caption: t('Toyota Innova Reborn Siap Jalan', 'Ready Toyota Innova Reborn Fleet') },
    { src: '/images/armada/innova-zenix-gunz.webp', alt: `${props.title} - Armada Innova Zenix Gunz Travel`, caption: t('Toyota Innova Zenix Nyaman & Senyap', 'Quiet & Modern Toyota Innova Zenix') },
    { src: '/images/armada/penjemputan-innova-gunz.webp', alt: `${props.title} - Penjemputan Driver Gunz Travel`, caption: t('Penjemputan Langsung di Hotel & Alamat', 'Direct Hotel & Doorstep Pickup') },
    { src: '/images/armada/deretan-hiace-gunz.webp', alt: `${props.title} - Deretan Armada Hiace Gunz Travel`, caption: t('Deretan Hiace Siap Rombongan & Bandara', 'Hiace Fleet for Groups & Airport Transfers') },
    { src: '/images/armada/penjemputan-hiace-premio-gunz.webp', alt: `${props.title} - Penjemputan Hiace Premio`, caption: t('Penjemputan Rombongan Hiace Premio', 'Hiace Premio Group Boarding') },
    { src: '/images/armada/dashboard-innova-zenix-gunz.webp', alt: `${props.title} - Perjalanan Tol Subuh Juanda`, caption: t('Siaga 24 Jam via Tol Menuju Bandara', '24/7 Toll-Road Airport Departures') },
  ]
})

const faqs = computed(() => {
  if (props.faqs && props.faqs.length > 0 && !isEn.value) return props.faqs
  if (isEn.value) {
    return [
      {
        q: 'Are both shared shuttle and private charter available?',
        a: 'Yes. Shared travel charges per seat (door to door), while Private Charter reserves one whole vehicle with flexible departure timing.',
      },
      {
        q: 'Do you pick up from hotels, train stations, Malang, Batu & Singosari?',
        a: 'Yes. Door-to-door pickup covers Malang city center, Batu, Singosari, Lawang, hotels, and Malang train stations.',
      },
      {
        q: 'How much luggage is allowed?',
        a: 'Standard cabin luggage + medium suitcase per seat is fine. Let our WhatsApp admin know if you bring oversized bags so we assign a larger trunk.',
      },
      {
        q: 'How do I check seat availability and book?',
        a: 'Message us on WhatsApp or submit the Quick Booking form with your date, flight/train time, pickup address, and number of passengers.',
      },
    ]
  }
  return [
    {
      q: 'Apakah ini travel reguler atau private?',
      a: 'Tersedia keduanya. Reguler dihitung per kursi (dijemput langsung di alamat), sedangkan private (carter drop) satu mobil khusus Anda dengan jam berangkat bebas.',
    },
    {
      q: 'Apakah bisa jemput di Malang, Batu, atau Singosari?',
      a: 'Bisa. Penjemputan melayani area Malang Kota, Singosari, Lawang, Karangploso, Batu, hotel, stasiun, atau titik lain sesuai kesepakatan.',
    },
    {
      q: 'Berapa kapasitas bagasi yang diperbolehkan?',
      a: 'Menyesuaikan unit dan jumlah penumpang. Jika membawa banyak koper besar, informasikan ke admin via WhatsApp agar unit disesuaikan.',
    },
    {
      q: 'Bagaimana cara cek ketersediaan kursi dan booking?',
      a: 'Klik tombol WhatsApp, kirim tanggal, jam pesawat/kereta, titik jemput, dan jumlah penumpang. Admin akan konfirmasi ketersediaan dan tarif final.',
    },
  ]
})

const route = useRoute()

function setJsonLd(id, data) {
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.id = id
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function removeJsonLd(id) {
  document.getElementById(id)?.remove()
}

watchEffect(() => {
  const baseUrl = 'https://gunztravel.com'
  const cleanPath = route.path === '/' ? '/' : route.path.endsWith('/') ? route.path : `${route.path}/`
  const canonicalUrl = `${baseUrl}${cleanPath}`

  setJsonLd('ld-service', {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: props.title,
    description: props.subtitle,
    serviceType: props.routeLabel,
    provider: { '@id': 'https://gunztravel.com/#organization' },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      isPartOf: { '@id': 'https://gunztravel.com/#website' },
    },
    areaServed: [...props.pickupAreas, ...props.dropAreas],
    offers: !props.priceFrom.match(/\d/) ? undefined : {
      '@type': 'Offer',
      price: props.priceFrom.replace(/[^0-9]/g, '') || '150000',
      priceCurrency: 'IDR',
      availability: 'https://schema.org/InStock',
      url: canonicalUrl,
    },
  })

  if (faqs.value.length > 0) {
    setJsonLd('ld-faq', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.value.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl + '/' },
  ]
  if (props.parentRoute?.path && props.parentRoute?.name) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: props.parentRoute.name,
      item: baseUrl + props.parentRoute.path,
    })
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: props.title,
      item: canonicalUrl,
    })
  } else {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: props.title,
      item: canonicalUrl,
    })
  }

  setJsonLd('ld-breadcrumb', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  })
})

onUnmounted(() => {
  removeJsonLd('ld-service')
  removeJsonLd('ld-faq')
  removeJsonLd('ld-breadcrumb')
})
</script>

<template>
  <main id="home" class="overflow-x-hidden">
    <!-- Hero Section -->
    <section class="hero-grid overflow-hidden bg-white">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-16">
        <div class="flex flex-col justify-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ routeLabel }} · {{ transfer ? '' : t('Mulai', 'From') }} {{ priceFrom }}
          </p>

          <router-link
            v-if="parentRoute"
            :to="parentRoute.path"
            class="mt-2 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-slate-600 underline decoration-slate-300 underline-offset-4 transition hover:text-brand-800 hover:decoration-brand-400"
          >
            <span aria-hidden="true">←</span>
            <span>{{ parentRoute.name }}</span>
          </router-link>

          <h1 class="mt-2 max-w-3xl text-2xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {{ title }}
          </h1>

          <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
            {{ subtitle }}
          </p>

          <router-link v-if="transfer" :to="{ path: '/travel-' + transfer.to.toLowerCase() + '-' + transfer.from.toLowerCase() + '/', query: $route.query }" class="mt-3 inline-block text-sm font-bold text-brand-800 underline underline-offset-4">
            {{ t('Arah sebaliknya', 'Return trip') }} &middot; {{ transfer.to }} &rarr; {{ transfer.from }}
          </router-link>
          <div class="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <!-- Desktop primary WA CTA -->
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="cta-glow hidden min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:inline-flex"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
              {{ t('Cek Kursi via WhatsApp', 'Check Seats on WhatsApp') }}
            </a>
            <!-- Mobile quick scroll action (avoids duplicate WA button alongside bottom sticky bar) -->
            <a
              href="#cek-harga"
              class="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:hidden"
            >
              {{ t('Cek Jadwal & Kursi', 'Check Schedule & Seats') }}
            </a>
            <a
              href="#harga-travel"
              class="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-900 transition hover:bg-slate-50"
            >
              {{ t('Lihat Pilihan Tarif', 'View Rates & Charter') }}
            </a>
          </div>

          <div class="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faTicket" />
                <span class="truncate">{{ t('Transparan', 'Clear Rates') }}</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ t('Tanpa biaya tersembunyi sesuai titik jemput.', 'Clear fare matched to your pickup zone.') }}
              </p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faVanShuttle" />
                <span class="truncate">{{ t('Nyaman', 'Comfortable') }}</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ t('Unit bersih & terawat (Avanza, Innova, Hiace).', 'Clean well-maintained MPV & Hiace fleet.') }}
              </p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faHeadset" />
                <span class="truncate">{{ transfer ? t('Bantuan', 'Help') : t('Respon Cepat', 'Fast Admin') }}</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ transfer ? t('Konfirmasi jam jemput lewat WhatsApp.', 'Confirm pickup time via WhatsApp.') : t('Admin standby 24 jam bantu jadwal penerbangan.', '24/7 WhatsApp support for flight schedules.') }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex items-center">
          <div v-if="showHeroImage" class="relative w-full overflow-hidden rounded-2xl shadow-soft">
            <img
              :src="$asset(heroImage)"
              :alt="transfer?.photo[1] || title"
              width="800"
              height="600"
              class="block h-[220px] w-full object-cover sm:h-[360px] lg:h-[420px]"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              @error="heroImageOk = false"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/15 to-transparent" />
            <div class="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
              <span class="inline-block rounded-xl bg-brand-500 px-3 py-1 text-xs font-extrabold text-ink-900">
                {{ t('Via Tol · Jemput Alamat', 'Via Toll Road · Direct Pickup') }}
              </span>
              <p class="mt-2 text-lg font-black leading-snug sm:text-2xl">{{ routeLabel }}</p>
              <p class="mt-0.5 text-xs text-slate-200 sm:text-sm">{{ transfer ? '' : t('Mulai', 'From') }} {{ priceFrom }}</p>
            </div>
          </div>

          <div v-else class="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-ink-900 p-6 text-white shadow-soft sm:p-8">
            <span class="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-3 py-1 text-xs font-extrabold text-ink-900">
              <font-awesome-icon :icon="faVanShuttle" />
              {{ t('Travel Antar Jemput Alamat', 'Direct Shuttle Transfer') }}
            </span>
            <h2 class="mt-4 text-xl font-black leading-snug sm:text-3xl">{{ routeLabel }}</h2>
            <p class="mt-2.5 text-sm leading-6 text-slate-300">
              {{ t('Jemput langsung dari Malang, Batu, & Singosari via jalan tol.', 'Direct pickup across Malang, Batu & Singosari via expressway.') }}
            </p>
            <div class="mt-6 grid grid-cols-2 gap-3">
              <div class="rounded-xl border border-white/15 bg-white/5 p-3.5">
                <p class="text-[11px] font-extrabold uppercase tracking-wide text-brand-200">{{ t('Tarif Mulai', 'Starting From') }}</p>
                <p class="mt-1 text-sm font-black text-white">{{ priceFrom }}</p>
              </div>
              <div class="rounded-xl border border-white/15 bg-white/5 p-3.5">
                <p class="text-[11px] font-extrabold uppercase tracking-wide text-brand-200">{{ t('Operasional', 'Hours') }}</p>
                <p class="mt-1 text-sm font-black text-white">24 Hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <QuickBookingSection :default-service="bookingService" :default-destination="defaultBookingDestination" @submit="sendBooking" />

    <!-- Answer-First Quick Facts (AIO / GEO Extractable Summary) -->
    <section aria-labelledby="ringkasan-cepat" class="pt-8 lg:pt-12">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-brand-200/80 bg-brand-50/45 p-5 sm:p-6">
          <p id="ringkasan-cepat" class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-800">
            {{ t(`Ringkasan Cepat ${routeLabel}`, `Quick Facts: ${routeLabel}`) }}
          </p>
          <dl class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div class="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <dt class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {{ t('Tarif Mulai', 'Starting Rate') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                {{ priceFrom }} {{ t('(reguler per kursi)', '(shared seat)') }}
              </dd>
            </div>
            <div class="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <dt class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {{ t('Estimasi Tempuh', 'Est. Duration') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                {{ schedule[0]?.eta || t('2 - 3 jam via tol', '2 - 3 hrs via toll') }}
              </dd>
            </div>
            <div class="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <dt class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {{ t('Jam Layanan', 'Operating Hours') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                {{ t('24 Jam by reservation', '24/7 by reservation') }}
              </dd>
            </div>
            <div class="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <dt class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {{ t('Cakupan Jemput', 'Pickup Coverage') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                {{ pickupAreas.slice(0, 3).join(', ') }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Harga & Pilihan Layanan -->
    <section id="harga-travel" class="py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
              {{ t('Tarif Travel', 'Shuttle & Charter Rates') }}
            </p>
            <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {{ t(`Pilihan Tarif ${routeLabel}`, `Rate Options: ${routeLabel}`) }}
            </h2>
          </div>
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white sm:w-auto"
          >
            <font-awesome-icon :icon="faWhatsapp" />
            {{ t('Tanya Tarif Pasti via WA', 'Get Exact Quote on WA') }}
          </a>
        </div>

        <div class="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
          <div
            v-for="opt in resolvedPricingOptions"
            :key="opt.name"
            class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
          >
            <div>
              <span class="inline-block rounded-xl bg-brand-50 px-3 py-1 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200">
                {{ opt.tag }}
              </span>
              <h3 class="mt-3 text-lg font-black text-slate-950 sm:text-xl">{{ opt.name }}</h3>
              <p class="mt-1.5 text-xl font-black text-brand-800 sm:text-2xl">{{ opt.price }}</p>
              <p class="mt-2 text-sm leading-6 text-slate-600">{{ opt.desc }}</p>
              <ul v-if="opt.features?.length" class="mt-4 space-y-2 border-t border-slate-100 pt-4">
                <li v-for="feat in opt.features" :key="feat" class="flex items-start gap-2 text-sm text-slate-700">
                  <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>
            <a
              :href="waOption(opt.name)"
              target="_blank"
              rel="noopener"
              class="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-500 hover:text-ink-900"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-base" />
              {{ t(`Pesan ${opt.tag}`, `Book ${opt.tag}`) }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Area Jemput, Drop & Jadwal -->
    <section class="border-y border-slate-200/70 bg-white py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-8">
          <div>
            <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
              {{ t('Cakupan Area & Jadwal', 'Coverage & Departure Slots') }}
            </p>
            <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {{ transfer ? routeLabel : t('Penjemputan Malang, Batu & Singosari dengan jadwal fleksibel', 'Door-to-door pickup in Malang, Batu & Singosari') }}
            </h2>
            <p class="mt-2.5 text-sm leading-6 text-slate-600 sm:text-base">
              {{
                transfer ? notes[0] : t(
                  'Kami menyesuaikan jam berangkat Anda, terutama untuk penerbangan pagi di Bandara Juanda atau kedatangan malam.',
                  'Schedules align with your flight or train timing, including early-morning Juanda departures and late arrivals.',
                )
              }}
            </p>
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="cta-glow mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white sm:w-auto"
            >
              <font-awesome-icon :icon="faWhatsapp" />
              {{ t('Konfirmasi Titik Jemput via WA', 'Confirm Pickup on WhatsApp') }}
            </a>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-base text-brand-700 ring-1 ring-slate-200">
                <font-awesome-icon :icon="faLocationDot" />
              </div>
              <h3 class="font-black text-slate-950">{{ t('Area Penjemputan', 'Pickup Areas') }}</h3>
              <div class="mt-3 flex flex-wrap gap-1.5">
                <span v-for="a in pickupAreas" :key="a" class="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-800 ring-1 ring-slate-200">
                  {{ a }}
                </span>
              </div>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-base text-brand-700 ring-1 ring-slate-200">
                <font-awesome-icon :icon="faBus" />
              </div>
              <h3 class="font-black text-slate-950">{{ t('Area Pengantaran', 'Drop-off Areas') }}</h3>
              <div class="mt-3 flex flex-wrap gap-1.5">
                <span v-for="a in dropAreas" :key="a" class="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-800 ring-1 ring-slate-200">
                  {{ a }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div class="hidden grid-cols-3 bg-slate-50 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wide text-slate-700 sm:grid">
            <p>{{ t('Jadwal Keberangkatan', 'Departure Window') }}</p>
            <p>{{ t('Estimasi Tempuh', 'Est. Travel Time') }}</p>
            <p>{{ t('Keterangan', 'Notes') }}</p>
          </div>
          <div
            v-for="row in schedule"
            :key="row.time"
            class="flex flex-col gap-1 border-t border-slate-100 px-4 py-3.5 text-sm first:border-t-0 transition hover:bg-slate-50/70 sm:grid sm:grid-cols-3 sm:gap-2 sm:px-5 sm:first:border-t"
          >
            <p class="font-extrabold text-slate-950">{{ row.time }}</p>
            <p class="font-bold text-brand-800">{{ row.eta }}</p>
            <p class="text-xs leading-5 text-slate-600 sm:text-sm">{{ row.note }}</p>
          </div>
        </div>

        <div v-if="notes && notes.length" class="mt-6 rounded-2xl border border-slate-200 bg-[#fffdf7] p-5 sm:p-6">
          <div class="mb-3 flex items-center gap-2 text-sm font-black text-slate-950">
            <font-awesome-icon class="text-brand-700" :icon="faUserGroup" />
            {{ t('Catatan Penting Perjalanan', 'Helpful Travel Tips') }}
          </div>
          <ul class="grid gap-2.5 text-sm leading-6 text-slate-600 md:grid-cols-2">
            <li v-for="n in notes" :key="n" class="flex items-start gap-2">
              <font-awesome-icon class="mt-1 shrink-0 text-xs text-brand-700" :icon="faClock" />
              <span>{{ n }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Fleet Showcase -->
    <FleetSection :fleets="fleets" />

    <!-- Photo Gallery -->
    <section v-if="resolvedGallery.length" class="border-t border-slate-200/70 bg-white py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
              {{ t('Galeri Armada', 'Fleet Gallery') }}
            </p>
            <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {{ t('Armada bersih & siap mengantar perjalanan Anda', 'Clean vehicles ready for your transfer') }}
            </h2>
          </div>
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-900 transition hover:bg-slate-50 sm:w-auto"
          >
            <font-awesome-icon :icon="faWhatsapp" />
            {{ t('Cek Unit Tersedia', 'Check Available Cars') }}
          </a>
        </div>

        <div class="-mx-4 mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          <figure
            v-for="img in resolvedGallery"
            :key="img.src"
            class="w-[80vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 md:w-auto md:max-w-none md:shrink"
          >
            <img
              :src="$asset(img.src)"
              :alt="img.alt"
              width="480"
              height="320"
              loading="lazy"
              decoding="async"
              class="h-44 w-full object-cover sm:h-52"
            />
            <figcaption class="bg-white px-4 py-3 text-xs font-bold text-slate-700">
              {{ img.caption }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Kantor & Peta Google Maps -->
    <OfficePoolMapSection :wa-href="waHref" />

    <!-- Route-Specific Practical Operational Guide (Topical Authority + SEO/AIO) -->
    <section v-if="guideSections.length || relatedGuides.length" class="border-t border-slate-200/70 bg-white py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Panduan Perjalanan Rute Ini', 'Practical Route Guide') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ t(`Info Penting Sebelum Pesan ${bookingService}`, `Essential Info Before Booking ${bookingService}`) }}
          </h2>
        </div>

        <div v-if="guideSections.length" class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="sec in guideSections"
            :key="sec.heading"
            class="flex flex-col rounded-2xl border border-slate-200 bg-[#fffdf7] p-5 sm:p-6"
          >
            <h3 class="text-base font-black leading-snug text-slate-950 sm:text-lg">
              {{ sec.heading }}
            </h3>
            <p v-if="sec.text" class="mt-2.5 text-sm leading-6 text-slate-600">
              {{ sec.text }}
            </p>
            <ul v-if="sec.points?.length" class="mt-3 space-y-2 border-t border-slate-200/60 pt-3">
              <li v-for="pt in sec.points" :key="pt" class="flex items-start gap-2 text-xs leading-5 text-slate-700 sm:text-sm">
                <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
                <span>{{ pt }}</span>
              </li>
            </ul>
          </article>
        </div>

        <div v-if="relatedGuides.length" class="mt-6 rounded-2xl border border-brand-200/70 bg-brand-50/45 p-5 sm:p-6">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-800">
            {{ t('Panduan Lengkap Penumpang Bandara', 'Passenger Guides & Tips') }}
          </p>
          <div class="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <router-link
              v-for="item in relatedGuides"
              :key="item.to"
              :to="item.to"
              class="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-900 transition hover:border-brand-400 hover:text-brand-800 sm:text-sm"
            >
              <span>{{ item.label }}</span>
              <span aria-hidden="true" class="text-brand-700">→</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Internal Cross-Linking -->
    <section class="py-8 lg:py-10">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Rute Travel & Paket Wisata Lainnya', 'Other Routes & Tour Packages') }}
          </p>
          <div class="mt-3.5 flex flex-wrap gap-2">
            <router-link to="/travel-malang-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">
              Travel Malang Juanda
            </router-link>
            <router-link to="/travel-malang-surabaya/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">
              Travel Malang Surabaya
            </router-link>
            <router-link to="/travel-juanda-malang/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">
              Travel Juanda Malang
            </router-link>
            <router-link to="/travel-batu-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">
              Travel Batu Juanda
            </router-link>
            <router-link to="/sewa-mobil-malang/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
              {{ t('Sewa Mobil Malang', 'Malang Car Rental') }}
            </router-link>
            <router-link to="/paket-wisata/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
              {{ t('Semua Paket Wisata', 'All Tour Packages') }}
            </router-link>
            <router-link to="/paket-wisata-bromo/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
              {{ t('Paket Wisata Bromo', 'Bromo Sunrise Tour') }}
            </router-link>
            <router-link to="/paket-wisata-tumpak-sewu/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
              Tumpak Sewu
            </router-link>
          </div>
        </div>
        <div v-if="showSurabayaHub || route.path === '/travel-malang-surabaya/'" class="mt-4 rounded-2xl border border-brand-200/80 bg-brand-50/45 p-5 sm:p-7">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-800">
            {{ t('Titik Tujuan Populer di Surabaya', 'Popular Drop-off Hubs in Surabaya') }}
          </p>
          <p class="mt-1 text-sm text-slate-600">
            {{
              t(
                'Pilih area atau hub tujuan di Surabaya untuk melihat rute tol, estimasi waktu, dan titik antar terdekat.',
                'Choose a specific Surabaya hub to see the toll exit, estimated travel time, and drop-off points.',
              )
            }}
          </p>
          <div class="mt-3.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <router-link
              v-for="area in SURABAYA_AREAS"
              :key="area.path"
              :to="area.path"
              class="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition"
              :class="route.path === area.path || `${route.path}/` === area.path
                ? 'border-brand-600 bg-brand-500 text-ink-900'
                : 'border-slate-200 bg-white text-slate-900 hover:border-brand-400 hover:text-brand-800'"
            >
              <span>{{ area.shortName }}</span>
              <span aria-hidden="true" class="opacity-70">→</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <StepsSection />

    <!-- FAQ -->
    <section class="bg-white py-10 lg:py-16">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">FAQ</p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ t(`Pertanyaan Umum: ${routeLabel}`, `FAQ: ${routeLabel}`) }}
          </h2>
        </div>
        <div class="mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <details v-for="faq in faqs" :key="faq.q" class="group p-4 open:bg-slate-50/80 sm:p-6">
            <summary class="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-slate-950 sm:text-base">
              <span>{{ faq.q }}</span>
              <span class="shrink-0 text-lg font-black text-brand-800 transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="mt-2.5 text-sm leading-6 text-slate-600 sm:leading-7">{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- CTA Penutup -->
    <section class="pb-12 pt-4 lg:pb-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 p-6 text-ink-900 shadow-soft sm:p-10">
          <div class="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 class="text-xl font-black tracking-tight sm:text-3xl">
                {{ t(`Siap booking ${routeLabel}?`, `Ready to book ${routeLabel}?`) }}
              </h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-ink-900/90 sm:text-base">
                {{
                  t(
                    'Kirim tanggal, jam jemput, dan titik lokasi Anda. Admin bantu cek kursi yang masih tersedia sekarang juga.',
                    'Share your date, preferred pickup time, and location. Our admin checks live seat or car availability immediately.',
                  )
                }}
              </p>
            </div>
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 py-3 text-sm font-black text-white transition hover:bg-white hover:text-ink-900"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
              {{ t('Chat WhatsApp Sekarang', 'Chat via WhatsApp') }}
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faCamera,
  faChevronLeft,
  faChevronRight,
  faCircleCheck,
  faGlobe,
  faHeadset,
  faMapLocationDot,
  faMountainSun,
  faShieldHalved,
  faTicket,
  faUsers,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import { tourCrossLinks, toursData } from '../data/tours'
import { useLang } from '../composables/useLang'
import OfficePoolMapSection from '../sections/OfficePoolMapSection.vue'
import QuickBookingSection from '../sections/QuickBookingSection.vue'
import StepsSection from '../sections/StepsSection.vue'

const { isEn, t } = useLang()

const props = defineProps({
  tourKey: { type: String, default: '' },
})

const tour = computed(() => toursData[props.tourKey]?.props || {})
const title = computed(() => tour.value.title || '')
const subtitle = computed(() => tour.value.subtitle || '')
const heroImage = computed(() => tour.value.heroImage || '')
const badge = computed(() => tour.value.badge || t('Wisata Jawa Timur', 'East Java Tour'))
const highlightMeta = computed(() => tour.value.highlightMeta || null)
const gallery = computed(() => tour.value.gallery || [])
const packages = computed(() => tour.value.packages || [])
const destinations = computed(() => tour.value.destinations || [])
const itinerary = computed(() => tour.value.itinerary || [])
const includes = computed(() => tour.value.includes || [])
const notes = computed(() => tour.value.notes || [])
const seoParagraphs = computed(() => tour.value.seoParagraphs || [])
const englishInfo = computed(() => tour.value.englishInfo || null)
const faqs = computed(() => tour.value.faqs || [])

const tourGuideMap = {
  bromo: { label: 'Bromo via Tumpang Malang vs Probolinggo', to: '/blog/ke-bromo-lewat-tumpang-malang-vs-probolinggo-mana-lebih-nyaman/' },
  funTrailSavanaBromo: { label: 'Rute Bromo via Tumpang & Savana Jemplang', to: '/blog/ke-bromo-lewat-tumpang-malang-vs-probolinggo-mana-lebih-nyaman/' },
  b29: { label: 'Beda Sunrise B29 Lumajang vs Bromo', to: '/blog/beda-sunrise-puncak-b29-lumajang-dan-penanjakan-bromo/' },
  ranuRegulo: { label: 'Panduan B29, Ranu Regulo & Bromo', to: '/blog/beda-sunrise-puncak-b29-lumajang-dan-penanjakan-bromo/' },
  tumpakSewu: { label: 'Panduan Trekking Tumpak Sewu dari Malang', to: '/blog/panduan-wisata-tumpak-sewu-dari-malang-rute-persiapan/' },
  eastJavaOverland: { label: 'East Java Overland Guide: Bromo, Tumpak Sewu & Ijen', to: '/blog/east-java-overland-guide-bromo-tumpak-sewu-ijen-to-bali/' },
  kawahIjen: { label: 'Panduan Overland Bromo – Tumpak Sewu – Ijen', to: '/blog/east-java-overland-guide-bromo-tumpak-sewu-ijen-to-bali/' },
  pantaiSelatan: { label: 'Rute 3 Pantai Selatan Malang 1 Hari via JLS', to: '/blog/rekomendasi-pantai-selatan-malang-jalur-jls-satu-hari/' },
  tanjungPenyu: { label: 'Panduan Lengkap ke Pantai Tanjung Penyu (Rute & Tiket)', to: '/blog/panduan-travel-ke-pantai-tanjung-penyu-malang-rute-tiket-tips/' },
  cityTourMalangBatu: { label: 'Itinerary Wisata Malang Batu 1 Hari Tanpa Menginap', to: '/blog/itinerary-wisata-malang-1-hari-tanpa-menginap-kayutangan-jodipan-batu/' },
  wisataReligi: { label: 'Panduan Pilih Hiace & Elf Long untuk Ziarah', to: '/blog/tips-memilih-armada-sewa-mobil-hiace-elf-malang-untuk-rombongan/' },
}

const relatedBlogGuide = computed(() => tourGuideMap[props.tourKey] || null)

const phone = '6281805093192'
const heroImageOk = ref(true)
const brokenGallery = ref({})
const lightboxIndex = ref(null)

const visibleGallery = computed(() =>
  gallery.value.filter((img, idx) => img?.src && !brokenGallery.value[idx]),
)

function openLightbox(idx) {
  lightboxIndex.value = idx
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  lightboxIndex.value = null
  document.body.style.overflow = ''
}

function prevLightbox() {
  const len = visibleGallery.value.length
  if (!len || lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value - 1 + len) % len
}

function nextLightbox() {
  const len = visibleGallery.value.length
  if (!len || lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value + 1) % len
}

function onKeydown(e) {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowLeft') prevLightbox()
  else if (e.key === 'ArrowRight') nextLightbox()
}

watch(heroImage, () => {
  heroImageOk.value = true
  brokenGallery.value = {}
  closeLightbox()
})

const waHref = computed(() => {
  const text = isEn.value
    ? `Hello Gunz Travel, I would like to inquire about ${englishInfo.value?.title || title.value}.`
    : `Halo Gunz Travel, saya ingin tanya tentang ${title.value}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

const waEnHref = computed(() => {
  const text = `Hello Gunz Travel, I would like to inquire about ${englishInfo.value?.title || title.value}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function waPackage(pkg) {
  const text = isEn.value
    ? `Hello Gunz Travel, I am interested in "${pkg.name}" (${englishInfo.value?.title || title.value}). Can you share rates and availability?`
    : `Halo Gunz Travel, saya tertarik dengan paket ${pkg.name}. Bisa info detail & ketersediaan?`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

function sendBooking(booking) {
  const flightTimeLine = booking.flightTime
    ? `${booking.flightTimeLabel || (isEn.value ? 'Flight / Departure Time' : 'Jam Keberangkatan / Pesawat')}: ${booking.flightTime} WIB`
    : null
  const message = isEn.value
    ? [
        `Hello Gunz Travel, I would like to check availability for ${englishInfo.value?.title || title.value}.`,
        `Service: ${booking.service}`,
        `Pickup: ${booking.pickup || '-'}`,
        `Destination: ${booking.destination || '-'}`,
        `Date: ${booking.date || '-'}`,
        flightTimeLine,
        `Passengers: ${booking.passengers || '-'} pax`,
      ]
        .filter(Boolean)
        .join('\n')
    : [
        `Halo Gunz Travel, saya ingin cek ketersediaan untuk ${title.value}.`,
        `Layanan: ${booking.service}`,
        `Jemput: ${booking.pickup || '-'}`,
        `Tujuan: ${booking.destination || '-'}`,
        `Tanggal: ${booking.date || '-'}`,
        flightTimeLine,
        `Penumpang: ${booking.passengers || '-'} orang`,
      ]
        .filter(Boolean)
        .join('\n')
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
}

const route = useRoute()
const baseUrl = 'https://gunztravel.com'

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

function updateJsonLd() {
  const cleanPath = route.path === '/' ? '/' : route.path.endsWith('/') ? route.path : `${route.path}/`
  const pageUrl = `${baseUrl}${cleanPath}`

  setJsonLd('ld-breadcrumb-tour', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl + '/' },
      { '@type': 'ListItem', position: 2, name: 'Paket Wisata', item: baseUrl + '/paket-wisata/' },
      { '@type': 'ListItem', position: 3, name: title.value, item: pageUrl },
    ],
  })

  const imageUrl = heroImage.value
    ? /^https?:\/\//i.test(heroImage.value)
      ? heroImage.value
      : `${baseUrl}${heroImage.value.startsWith('/') ? '' : '/'}${heroImage.value}`
    : undefined

  setJsonLd('ld-product-tour', {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: title.value,
    description: subtitle.value,
    ...(imageUrl ? { image: imageUrl } : {}),
    touristType: ['Domestic travelers', 'International travelers', 'Adventure & Sunrise Tour'],
    provider: { '@id': 'https://gunztravel.com/#organization' },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      isPartOf: { '@id': 'https://gunztravel.com/#website' },
    },
    ...(destinations.value.length
      ? {
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: destinations.value.length,
            itemListElement: destinations.value.map((d, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: d.name,
              description: d.desc,
            })),
          },
        }
      : {}),
    offers: packages.value.map((pkg) => ({
      '@type': 'Offer',
      name: pkg.name,
      ...(pkg.priceNum ? { price: pkg.priceNum, priceCurrency: 'IDR' } : {}),
      description: pkg.desc,
      availability: 'https://schema.org/InStock',
    })),
  })

  if (faqs.value.length) {
    setJsonLd('ld-faq-tour', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.value.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  } else {
    document.getElementById('ld-faq-tour')?.remove()
  }
}

onMounted(() => {
  updateJsonLd()
  window.addEventListener('keydown', onKeydown)
})
watch(() => route.path, updateJsonLd)

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
  document.getElementById('ld-breadcrumb-tour')?.remove()
  document.getElementById('ld-product-tour')?.remove()
  document.getElementById('ld-faq-tour')?.remove()
})
</script>

<template>
  <main id="home" class="overflow-x-hidden">
    <!-- Hero Section -->
    <section class="hero-grid border-b border-slate-200/70 bg-white">
      <div class="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-14">
        <nav class="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600" aria-label="Breadcrumb">
          <router-link to="/" class="hover:text-brand-800">Home</router-link>
          <span>/</span>
          <router-link to="/paket-wisata/" class="hover:text-brand-800">{{ t('Paket Wisata', 'Tours') }}</router-link>
          <span>/</span>
          <span class="truncate text-slate-900">{{ isEn && englishInfo?.title ? englishInfo.title : title }}</span>
        </nav>

        <div class="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
              {{ badge }}
            </p>

            <h1 class="mt-2 max-w-3xl text-2xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {{ isEn && englishInfo?.title ? englishInfo.title : title }}
            </h1>

            <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
              {{ isEn && englishInfo?.summary ? englishInfo.summary : subtitle }}
            </p>

            <div class="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <!-- Desktop primary WA CTA -->
              <a
                :href="waHref"
                target="_blank"
                rel="noopener"
                class="cta-glow hidden min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:inline-flex"
              >
                <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
                {{ t('Tanya & Booking via WhatsApp', 'Inquire & Book on WhatsApp') }}
              </a>
              <!-- Mobile focused scroll action -->
              <a
                href="#paket"
                class="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:hidden"
              >
                {{ t('Lihat Pilihan Paket & Harga', 'View Packages & Rates') }}
              </a>
              <a
                v-if="visibleGallery.length"
                href="#galeri-wisata"
                class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-900 transition hover:bg-slate-50"
              >
                <font-awesome-icon :icon="faCamera" class="text-xs text-brand-700" />
                {{ t('Lihat Galeri Foto', 'Photo Gallery') }}
              </a>
            </div>

            <div class="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
              <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
                <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                  <font-awesome-icon class="text-brand-700" :icon="faTicket" />
                  <span class="truncate">{{ t('Transparan', 'Clear Price') }}</span>
                </div>
                <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                  {{ t('Sesuai jumlah peserta & titik jemput.', 'Tailored to group size & pickup location.') }}
                </p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
                <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                  <font-awesome-icon class="text-brand-700" :icon="faShieldHalved" />
                  <span class="truncate">{{ t('Driver Lokal', 'Local Guide') }}</span>
                </div>
                <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                  {{ t('Berpengalaman rute pegunungan & wisata.', 'Experienced in East Java mountain routes.') }}
                </p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
                <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                  <font-awesome-icon class="text-brand-700" :icon="faHeadset" />
                  <span class="truncate">{{ t('Fleksibel', 'Custom Pace') }}</span>
                </div>
                <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                  {{ t('Jam berangkat & spot foto bisa disesuaikan.', 'Departure time & stops adjust to you.') }}
                </p>
              </div>
            </div>
          </div>

          <div class="flex items-center">
            <img
              v-if="heroImage && heroImageOk"
              :src="$asset(heroImage)"
              :alt="`${title} - Gunz Travel Malang`"
              class="h-[220px] w-full rounded-2xl object-cover shadow-soft sm:h-[360px] lg:h-[420px]"
              width="640"
              height="420"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              referrerpolicy="no-referrer"
              @error="heroImageOk = false"
            />
            <div
              v-else
              class="flex min-h-[280px] w-full flex-col justify-between rounded-2xl bg-ink-900 p-6 text-white shadow-soft sm:min-h-[360px] sm:p-8"
            >
              <div>
                <span class="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-3 py-1 text-xs font-extrabold text-ink-900">
                  <font-awesome-icon :icon="faMountainSun" />
                  {{ badge }}
                </span>
                <h2 class="mt-4 text-xl font-black leading-snug sm:text-3xl">
                  {{ isEn && englishInfo?.title ? englishInfo.title : title }}
                </h2>
                <p class="mt-2.5 text-sm leading-6 text-slate-300">
                  {{
                    t(
                      'Berangkat nyaman dari Malang, Batu, atau Surabaya dengan driver berpengalaman rute wisata Jawa Timur.',
                      'Comfortable private departure from Malang, Batu, or Surabaya with experienced East Java tour drivers.',
                    )
                  }}
                </p>
              </div>
              <div v-if="highlightMeta" class="mt-6 grid grid-cols-3 gap-2.5">
                <div class="rounded-xl border border-white/15 bg-white/5 p-3">
                  <p class="text-[10px] font-bold uppercase tracking-wider text-brand-200">{{ t('Durasi', 'Duration') }}</p>
                  <p class="mt-1 text-xs font-extrabold text-white sm:text-sm">{{ highlightMeta.duration }}</p>
                </div>
                <div class="rounded-xl border border-white/15 bg-white/5 p-3">
                  <p class="text-[10px] font-bold uppercase tracking-wider text-brand-200">{{ t('Jemput', 'Pickup') }}</p>
                  <p class="mt-1 text-xs font-extrabold text-white sm:text-sm">{{ highlightMeta.pickup }}</p>
                </div>
                <div class="rounded-xl border border-white/15 bg-white/5 p-3">
                  <p class="text-[10px] font-bold uppercase tracking-wider text-brand-200">{{ t('Tipe', 'Type') }}</p>
                  <p class="mt-1 text-xs font-extrabold text-white sm:text-sm">{{ highlightMeta.type }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <QuickBookingSection :default-service="title" :default-destination="title" @submit="sendBooking" />

    <!-- International / English Priority Block when EN active -->
    <section v-if="isEn && englishInfo" class="py-8 lg:py-12">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-brand-200 bg-brand-50/60 p-5 sm:p-8">
          <div class="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200">
            <font-awesome-icon :icon="faGlobe" />
            International Traveler Highlights
          </div>
          <h2 class="mt-3 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ englishInfo.title }}
          </h2>
          <p class="mt-2 text-sm leading-6 text-slate-700">
            {{ englishInfo.summary }}
          </p>
          <ul v-if="englishInfo.bullets?.length" class="mt-4 grid gap-2.5 sm:grid-cols-2">
            <li
              v-for="bullet in englishInfo.bullets"
              :key="bullet"
              class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-800"
            >
              <font-awesome-icon :icon="faCircleCheck" class="mt-0.5 shrink-0 text-brand-700" />
              <span>{{ bullet }}</span>
            </li>
          </ul>
          <div class="mt-5">
            <a
              :href="waEnHref"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-brand-500 hover:text-ink-900 sm:w-auto"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-base" />
              Inquire in English via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Packages -->
    <section v-if="packages.length" id="paket" class="py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Pilihan Paket', 'Tour Packages') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {{ t(`Pilihan ${title}`, `${englishInfo?.title || title} Options`) }}
          </h2>
          <p class="mt-2.5 text-sm leading-6 text-slate-600 sm:text-base">
            {{ t('Klik tombol di bawah masing-masing paket untuk konsultasi & booking cepat via WhatsApp.', 'Select a package below to check dates and rates directly on WhatsApp.') }}
          </p>
        </div>

        <div class="mt-6 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          <div
            v-for="(pkg, i) in packages"
            :key="pkg.name"
            class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft sm:p-6"
          >
            <div>
              <div class="inline-flex rounded-xl bg-brand-50 px-3 py-1 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200">
                {{ pkg.tag || t(`Paket ${i + 1}`, `Option ${i + 1}`) }}
              </div>
              <h3 class="mt-3 text-lg font-black text-slate-950 sm:text-xl">{{ pkg.name }}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-600">{{ pkg.desc }}</p>
              <p class="mt-3 text-xl font-black text-brand-800 sm:text-2xl">{{ pkg.price }}</p>
              <ul v-if="pkg.facilities" class="mt-4 space-y-2 border-t border-slate-100 pt-4">
                <li v-for="f in pkg.facilities" :key="f" class="flex items-start gap-2 text-sm text-slate-700">
                  <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
                  <span>{{ f }}</span>
                </li>
              </ul>
            </div>
            <a
              :href="waPackage(pkg)"
              target="_blank"
              rel="noopener"
              class="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-black text-ink-900 transition hover:bg-ink-900 hover:text-white"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-base" />
              {{ t(`Pesan ${pkg.tag || 'Paket Ini'}`, `Book ${pkg.tag || 'This Tour'}`) }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Itinerary Section -->
    <section v-if="itinerary.length" class="border-y border-slate-200/70 bg-white py-10 lg:py-16">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">Itinerary</p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {{ t('Estimasi Jadwal Perjalanan', 'Sample Trip Schedule') }}
          </h2>
          <p class="mt-2.5 text-sm leading-6 text-slate-600">
            {{ t('Jam bersifat fleksibel menyesuaikan kondisi cuaca, titik jemput, dan kebutuhan peserta.', 'Timings adjust flexibly for sunrise visibility, weather, and your pickup address.') }}
          </p>
        </div>

        <div class="mt-6 space-y-3">
          <div
            v-for="(item, i) in itinerary"
            :key="i"
            class="relative flex gap-3.5 pb-3 last:pb-0 sm:gap-4"
          >
            <div class="flex flex-col items-center">
              <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-black text-ink-900 sm:h-9 sm:w-9">
                {{ i + 1 }}
              </div>
              <div v-if="i < itinerary.length - 1" class="mt-2 h-full w-0.5 bg-brand-200"></div>
            </div>
            <div class="flex-1 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <p class="text-xs font-extrabold text-brand-800">{{ item.time }}</p>
              <h3 class="mt-1 text-base font-black text-slate-950">{{ item.title }}</h3>
              <p class="mt-1 text-sm leading-6 text-slate-600">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Photo Gallery with Mobile Swipe & Lightbox -->
    <section v-if="visibleGallery.length" id="galeri-wisata" class="border-t border-slate-200/70 bg-white py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
              {{ t('Galeri Destinasi', 'Photo Gallery') }}
            </p>
            <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {{ t('Spot & Suasana Perjalanan', 'Highlights & Trip Atmosphere') }}
            </h2>
          </div>
          <p class="text-xs font-semibold text-slate-500">
            {{ t('Klik foto untuk memperbesar · Gunakan panah keyboard untuk geser', 'Tap any photo to zoom · Use arrow keys to browse') }}
          </p>
        </div>

        <div class="-mx-4 mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          <button
            v-for="(img, idx) in visibleGallery"
            :key="img.src + idx"
            type="button"
            class="group relative w-[80vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-brand-700 md:w-auto md:max-w-none md:shrink"
            @click="openLightbox(idx)"
          >
            <img
              :src="$asset(img.src)"
              :alt="img.alt || title"
              class="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-56"
              width="480"
              height="320"
              loading="lazy"
              decoding="async"
              referrerpolicy="no-referrer"
              @error="brokenGallery[gallery.indexOf(img)] = true"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
            <div class="absolute inset-x-0 bottom-0 p-3.5 text-white">
              <p class="text-xs font-extrabold leading-snug sm:text-sm">{{ img.caption || img.alt }}</p>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div
      v-if="lightboxIndex !== null && visibleGallery[lightboxIndex]"
      class="fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      :aria-label="t('Galeri Foto Wisata', 'Tour Photo Lightbox')"
      @click.self="closeLightbox"
    >
      <button
        type="button"
        :aria-label="t('Tutup galeri', 'Close gallery')"
        class="fixed right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white hover:text-ink-900"
        @click="closeLightbox"
      >
        <font-awesome-icon :icon="faXmark" class="text-lg" />
      </button>

      <div class="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center">
        <img
          :src="$asset(visibleGallery[lightboxIndex].src)"
          :alt="visibleGallery[lightboxIndex].alt || title"
          class="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
          referrerpolicy="no-referrer"
        />
        <p v-if="visibleGallery[lightboxIndex].caption" class="mt-3 text-center text-sm font-bold text-white">
          {{ visibleGallery[lightboxIndex].caption }}
        </p>

        <div v-if="visibleGallery.length > 1" class="mt-4 flex items-center gap-4">
          <button
            type="button"
            :aria-label="t('Foto sebelumnya', 'Previous photo')"
            class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-brand-500 hover:text-ink-900"
            @click="prevLightbox"
          >
            <font-awesome-icon :icon="faChevronLeft" />
          </button>
          <span class="text-xs font-bold text-slate-200">{{ lightboxIndex + 1 }} / {{ visibleGallery.length }}</span>
          <button
            type="button"
            :aria-label="t('Foto berikutnya', 'Next photo')"
            class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-brand-500 hover:text-ink-900"
            @click="nextLightbox"
          >
            <font-awesome-icon :icon="faChevronRight" />
          </button>
        </div>
      </div>
    </div>

    <!-- Destinations -->
    <section v-if="destinations.length" class="py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Spot & Rute Wisata', 'Spots & Stops') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {{ t('Destinasi yang bisa Anda kunjungi', 'Key sights & stops included') }}
          </h2>
        </div>

        <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="dest in destinations"
            :key="dest.name"
            class="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-base text-brand-700 ring-1 ring-brand-200">
              <font-awesome-icon :icon="faMapLocationDot" />
            </div>
            <h3 class="text-base font-black text-slate-950">{{ dest.name }}</h3>
            <p class="mt-1.5 text-sm leading-6 text-slate-600">{{ dest.desc }}</p>
          </div>
        </div>
        <div class="mt-6 text-center">
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-extrabold text-slate-900 transition hover:border-brand-700 hover:bg-brand-50 hover:text-brand-800 sm:w-auto"
          >
            <font-awesome-icon :icon="faWhatsapp" class="text-base text-brand-700" />
            <span>{{ t('Konsultasi Rute & Custom Spot via WhatsApp', 'Request Custom Stops via WhatsApp') }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Includes & Notes -->
    <section v-if="includes.length || notes.length" class="border-y border-slate-200/70 bg-white py-10 lg:py-16">
      <div class="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div v-if="includes.length">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Fasilitas', 'Inclusions') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ t('Sudah termasuk dalam layanan', 'What is included') }}
          </h2>
          <div class="mt-4 grid gap-2.5">
            <div
              v-for="item in includes"
              :key="item"
              class="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#fffdf7] p-3.5"
            >
              <font-awesome-icon :icon="faCircleCheck" class="mt-0.5 shrink-0 text-brand-700" />
              <p class="text-sm font-bold text-slate-800">{{ item }}</p>
            </div>
          </div>
        </div>

        <div v-if="notes.length">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Informasi Penting', 'Travel Notes') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ t('Catatan sebelum berangkat', 'Good to know before departure') }}
          </h2>
          <div class="mt-4 grid gap-2.5">
            <div
              v-for="item in notes"
              :key="item"
              class="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <font-awesome-icon :icon="faUsers" class="mt-0.5 shrink-0 text-slate-700" />
              <p class="text-sm font-semibold text-slate-700">{{ item }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- English Info Box when ID is active (so international visitors browsing ID URLs still spot EN details) -->
    <section v-if="!isEn && englishInfo" class="pt-10 lg:pt-14">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-brand-200 bg-brand-50/60 p-5 sm:p-8">
          <div class="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200">
            <font-awesome-icon :icon="faGlobe" />
            For International Travelers (English Info)
          </div>
          <h2 class="mt-3 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ englishInfo.title }}
          </h2>
          <p class="mt-2.5 text-sm leading-6 text-slate-700">
            {{ englishInfo.summary }}
          </p>
          <ul v-if="englishInfo.bullets?.length" class="mt-4 grid gap-2.5 sm:grid-cols-2">
            <li
              v-for="bullet in englishInfo.bullets"
              :key="bullet"
              class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-800"
            >
              <font-awesome-icon :icon="faCircleCheck" class="mt-0.5 shrink-0 text-brand-700" />
              <span>{{ bullet }}</span>
            </li>
          </ul>
          <div class="mt-5">
            <a
              :href="waEnHref"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-brand-500 hover:text-ink-900 sm:w-auto"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-base" />
              Inquire in English via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Editorial Guide & CrossLinks -->
    <section class="py-10 lg:py-16">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <article class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <h2 class="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ t(`Panduan Lengkap ${title}`, `Overview: ${englishInfo?.title || title}`) }}
          </h2>
          <div class="mt-3 space-y-3 text-sm leading-7 text-slate-600">
            <template v-if="seoParagraphs.length && !isEn">
              <p v-for="(paragraph, idx) in seoParagraphs" :key="idx">{{ paragraph }}</p>
            </template>
            <template v-else>
              <p>
                <template v-if="!isEn">
                  Merencanakan liburan yang berkesan? <strong>Gunz Travel</strong> menyediakan paket wisata <strong>{{ title }}</strong> yang dirancang untuk kenyamanan dan keamanan perjalanan Anda bersama keluarga maupun rombongan.
                </template>
                <template v-else>
                  Gunz Travel provides flexible private and shared packages for <strong>{{ englishInfo?.title || title }}</strong> with experienced local drivers departing from Malang, Batu, or Surabaya.
                </template>
              </p>
              <p>
                {{
                  t(
                    'Dengan pilihan open trip yang hemat maupun private trip yang fleksibel, driver kami siap membantu dari penjemputan hingga kepulangan dengan jadwal yang tertata rapi.',
                    'Share your travel date, group size, and pickup hotel or airport terminal via WhatsApp — our admin will send a clear, no-surprise itinerary and quote.',
                  )
                }}
              </p>
            </template>
          </div>

          <div class="mt-6 border-t border-slate-100 pt-5">
            <p class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
              {{ t('Eksplor Layanan Lainnya', 'Explore Other Services') }}
            </p>
            <div class="mt-3 flex flex-wrap gap-2">
              <router-link to="/paket-wisata/" class="rounded-xl bg-ink-900 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-brand-600">
                {{ t('Katalog Paket Wisata', 'All Tour Packages') }}
              </router-link>
              <router-link to="/travel-malang-juanda/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
                Travel Malang Juanda
              </router-link>
              <router-link to="/travel-juanda-malang/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
                Travel Juanda Malang
              </router-link>
              <router-link to="/sewa-mobil-malang/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
                {{ t('Sewa Mobil Malang', 'Malang Car Rental') }}
              </router-link>
              <router-link
                v-if="relatedBlogGuide"
                :to="relatedBlogGuide.to"
                class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100"
              >
                {{ relatedBlogGuide.label }}
              </router-link>
              <router-link to="/blog/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
                {{ t('Artikel & Panduan Wisata', 'Travel Guides & Blog') }}
              </router-link>
              <router-link
                v-for="link in tourCrossLinks"
                :key="link.to"
                :to="link.to"
                class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100"
              >
                {{ link.label }}
              </router-link>
            </div>
          </div>
        </article>
      </div>
    </section>

    <OfficePoolMapSection :wa-href="waHref" />
    <StepsSection />

    <!-- FAQ -->
    <section v-if="faqs.length" class="bg-white py-10 lg:py-16">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">FAQ</p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ t('Pertanyaan yang sering ditanyakan', 'Frequently asked questions') }}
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

    <!-- Closing CTA -->
    <section class="pb-12 pt-4 lg:pb-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 p-6 text-ink-900 shadow-soft sm:p-10">
          <div class="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 class="text-xl font-black tracking-tight sm:text-3xl">
                {{ t(`Tertarik ${title}?`, `Ready for ${englishInfo?.title || title}?`) }}
              </h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-ink-900/90 sm:text-base">
                {{
                  t(
                    'Hubungi kami sekarang untuk cek ketersediaan tanggal, konsultasi rute, dan dapatkan penawaran terbaik.',
                    'Message our WhatsApp admin to confirm available dates, custom stops, and transparent rates.',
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

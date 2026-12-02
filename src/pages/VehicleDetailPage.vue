<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faBus,
  faCarSide,
  faChevronLeft,
  faChevronRight,
  faCircleCheck,
  faClock,
  faHeadset,
  faPhone,
  faShieldHalved,
  faStar,
  faTruckMonster,
  faVanShuttle,
} from '@fortawesome/free-solid-svg-icons'
import StepsSection from '../sections/StepsSection.vue'
import { fleets } from '../data/fleets'
import { tourCrossLinks } from '../data/tours'
import { vehicleGuides } from '../data/vehicleGuides'
import { useLang } from '../composables/useLang'

const { isEn, t } = useLang()

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  capacity: { type: String, required: true },
  highlights: { type: Array, required: true },
  images: { type: Array, default: () => [] },
  fallbackIcon: { type: String, default: 'car' },
  supportsSelfDrive: { type: Boolean, default: false },
  priceHint: { type: String, default: 'Hubungi via Call / WA' },
})

const phone = '6281805093192'
const carouselIdx = ref(0)
const brokenImages = ref({})
let autoplayTimer = null

function startAutoplay() {
  stopAutoplay()
  if (props.images.length > 1) {
    autoplayTimer = setInterval(() => {
      carouselIdx.value++
    }, 5000)
  }
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

const waHref = computed(() => {
  const text = isEn.value
    ? `Hello Gunz Travel, I would like to inquire about renting ${props.title}.`
    : `Halo Gunz Travel, saya ingin tanya ${props.title}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

const fallbackFaIcon = computed(() => {
  if (props.fallbackIcon === 'bus') return faBus
  if (props.fallbackIcon === 'van') return faVanShuttle
  if (props.fallbackIcon === 'truck') return faTruckMonster
  if (props.fallbackIcon === 'star') return faStar
  return faCarSide
})

const displayPriceHint = computed(() => {
  if (!isEn.value) return props.priceHint
  if (props.priceHint.toLowerCase().includes('300 ribuan')) return 'From IDR 300k range (Call / WA)'
  if (props.priceHint.toLowerCase().includes('hubungi')) return 'Inquire via Call / WA'
  return props.priceHint
})

const pricing = computed(() => {
  const list = []
  if (props.supportsSelfDrive) {
    list.push({
      name: t('Lepas Kunci (Self Drive)', 'Self-Drive Rental'),
      desc: t(
        'Bebas pakai harian di Malang dan Batu sesuai syarat & ketentuan verifikasi identitas.',
        'Daily self-drive hire in Malang & Batu (ID and active driving permit verification apply).',
      ),
      price: displayPriceHint.value,
      tag: t('Lepas Kunci', 'Self-Drive'),
    })
  }
  list.push(
    {
      name: t('Dalam Kota + Driver', 'Malang City + Chauffeur'),
      desc: t(
        'Antar jemput hotel, stasiun, dinas, dan keperluan harian dengan driver berpengalaman.',
        'Hotel, train station, corporate visits, or full-day city hire with experienced chauffeur.',
      ),
      price: t('Call / WA untuk tarif', 'Call / WA for quote'),
      tag: t('Dengan Driver', 'With Driver'),
    },
    {
      name: t('Airport Transfer / Luar Kota', 'Airport Transfer & Intercity'),
      desc: t(
        'Antar jemput Bandara Juanda, Surabaya, Bromo, Batu, Bali, dan Jogja.',
        'Private transfers to Surabaya Juanda Airport, Mount Bromo, Tumpak Sewu, Bali & Jogja.',
      ),
      price: t('Call / WA untuk tarif', 'Call / WA for quote'),
      tag: t('Luar Kota & Bandara', 'Intercity & Airport'),
    },
  )
  if (!props.supportsSelfDrive) {
    list.push({
      name: t('Full Day / Paket Wisata', 'Full Day / Custom Tour'),
      desc: t(
        'Cocok untuk acara kantor, keluarga, ziarah, maupun tour seharian.',
        'Ideal for family holidays, company outings, weddings, or custom East Java itineraries.',
      ),
      price: t('Call / WA untuk tarif', 'Call / WA for quote'),
      tag: t('Fleksibel', 'Flexible Tour'),
    })
  }
  return list
})

const hasImages = computed(() => props.images.length > 0 && !props.images.every((_, i) => brokenImages.value[i]))
const currentSlide = computed(() => {
  const total = props.images.length
  if (!total) return 0
  return ((carouselIdx.value % total) + total) % total
})

function prevSlide() {
  carouselIdx.value--
  startAutoplay()
}
function nextSlide() {
  carouselIdx.value++
  startAutoplay()
}

const route = useRoute()

const vehicleGuide = computed(() => {
  const cleanPath = route.path === '/' ? '/' : route.path.endsWith('/') ? route.path : `${route.path}/`
  return vehicleGuides[cleanPath] || null
})

const faqs = computed(() => {
  if (!isEn.value && vehicleGuide.value?.faqs?.length) {
    return vehicleGuide.value.faqs
  }
  return isEn.value
    ? [
        {
          q: `Is ${props.title} available self-drive or with driver?`,
          a: props.supportsSelfDrive
            ? `${props.title} is available both self-drive (subject to identity verification) and chauffeur-driven.`
            : `${props.title} is chartered exclusively with an experienced driver so your group or family travels effortlessly.`,
        },
        {
          q: `What is the rental rate for ${props.title}?`,
          a: `Rates for ${props.title}: ${displayPriceHint.value}. Final pricing adjusts to rental dates, duration, and route. Call or WhatsApp us for an immediate quote.`,
        },
        {
          q: `How do I book ${props.title}?`,
          a: 'Tap Chat WhatsApp or Call Admin, and share your pickup date, pickup point, and whether you prefer self-drive or with driver.',
        },
      ]
    : [
        {
          q: `Apakah ${props.title} bisa lepas kunci atau harus dengan driver?`,
          a: props.supportsSelfDrive
            ? `${props.title} tersedia untuk sewa lepas kunci (S&K verifikasi identitas berlaku) maupun dengan driver berpengalaman.`
            : `${props.title} tersedia lengkap dengan driver profesional sehingga perjalanan jauh, wisata, dan acara Anda lebih santai.`,
        },
        {
          q: `Berapa harga ${props.title}?`,
          a: `Untuk ${props.title} tarif ${props.priceHint}. Harga final menyesuaikan durasi sewa, lepas kunci atau dengan driver, serta rute tujuan. Silakan langsung Call atau WhatsApp admin.`,
        },
        {
          q: `Bagaimana cara booking ${props.title}?`,
          a: 'Klik tombol WhatsApp atau Call Admin lalu kirim tanggal sewa, lokasi penjemputan, tujuan, serta jumlah penumpang.',
        },
      ]
})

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
  const baseUrl = 'https://gunztravel.com'
  const cleanPath = route.path === '/' ? '/' : route.path.endsWith('/') ? route.path : `${route.path}/`
  const canonicalUrl = `${baseUrl}${cleanPath}`
  const rawImg = props.images.length ? props.images[0].src : '/logo-gunz-travel.webp'
  const productImage = /^https?:\/\//i.test(rawImg) ? rawImg : `${baseUrl}${rawImg.startsWith('/') ? '' : '/'}${rawImg}`

  setJsonLd('ld-breadcrumb-vehicle', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl + '/' },
      { '@type': 'ListItem', position: 2, name: 'Sewa Mobil Malang', item: baseUrl + '/sewa-mobil-malang/' },
      { '@type': 'ListItem', position: 3, name: props.title, item: canonicalUrl },
    ],
  })

  setJsonLd('ld-faq-vehicle', {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.value.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  })

  setJsonLd('ld-product-vehicle', {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: props.title,
    description: route.meta?.description || props.subtitle,
    image: productImage,
    brand: { '@type': 'Brand', name: 'Gunz Travel' },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      isPartOf: { '@id': 'https://gunztravel.com/#website' },
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IDR',
      availability: 'https://schema.org/InStock',
      url: canonicalUrl,
      seller: { '@id': 'https://gunztravel.com/#organization' },
    },
  })
}

onMounted(() => {
  startAutoplay()
  updateJsonLd()
})

watch(() => route.path, () => {
  carouselIdx.value = 0
  brokenImages.value = {}
  startAutoplay()
  updateJsonLd()
})

onUnmounted(() => {
  stopAutoplay()
  document.getElementById('ld-breadcrumb-vehicle')?.remove()
  document.getElementById('ld-faq-vehicle')?.remove()
  document.getElementById('ld-product-vehicle')?.remove()
})
</script>

<template>
  <main id="home" class="overflow-x-hidden">
    <!-- Hero Section -->
    <section class="hero-grid overflow-hidden border-b border-slate-200/70 bg-white">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-16">
        <div class="flex flex-col justify-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ supportsSelfDrive ? t('Lepas Kunci & Driver · ', 'Self-Drive & Chauffeur · ') : t('Dengan Driver Profesional · ', 'With Chauffeur · ') }}{{ capacity }} · {{ displayPriceHint }}
          </p>

          <h1 class="mt-2 max-w-3xl text-2xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {{ title }}
          </h1>

          <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
            {{ subtitle }}
          </p>

          <div class="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <!-- Desktop WA CTA -->
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="cta-glow hidden min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:inline-flex"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
              <span>{{ t('Cek Harga via WhatsApp', 'Check Rate on WhatsApp') }}</span>
            </a>
            <!-- Mobile scroll action -->
            <a
              href="#harga-detail"
              class="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:hidden"
            >
              {{ t('Lihat Paket & Tarif Sewa', 'View Rental Options & Rates') }}
            </a>
            <a
              href="tel:+6281805093192"
              class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-800 transition hover:bg-slate-50"
            >
              <font-awesome-icon :icon="faPhone" class="text-xs text-brand-700" />
              <span>{{ t('Call Admin', 'Call Admin') }}</span>
            </a>
          </div>

          <div class="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faShieldHalved" />
                <span class="truncate">{{ t('Terawat', 'Well-Kept') }}</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ t('Unit bersih, AC dingin, & siap jalan.', 'Clean interiors, cold AC & serviced.') }}
              </p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faStar" />
                <span class="truncate">{{ t('Multi-Guna', 'Versatile') }}</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ t('Cocok untuk tamu kantor, keluarga & wisata.', 'Great for airport, business or tours.') }}
              </p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faHeadset" />
                <span class="truncate">{{ t('Fleksibel', 'Flexible') }}</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ t('Jadwal dan lokasi jemput bisa disesuaikan.', 'Custom pickup point & schedule.') }}
              </p>
            </div>
          </div>
        </div>

        <!-- Right side visual carousel -->
        <div class="flex flex-col items-center justify-center rounded-2xl bg-slate-50/70 p-4 sm:p-6">
          <template v-if="hasImages">
            <div class="relative w-full max-w-lg">
              <img
                :key="currentSlide"
                :src="images[currentSlide]?.src ? $asset(images[currentSlide].src) : ''"
                :alt="images[currentSlide]?.alt || title"
                class="mx-auto h-56 w-full rounded-2xl object-contain sm:h-72 lg:h-80"
                width="640"
                height="400"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                @error="brokenImages[currentSlide] = true"
              />

              <template v-if="images.length > 1">
                <button
                  type="button"
                  class="absolute left-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-white/90 text-slate-700 shadow-md backdrop-blur transition hover:bg-brand-500 hover:text-ink-900"
                  :aria-label="t('Foto sebelumnya', 'Previous photo')"
                  @click="prevSlide"
                >
                  <font-awesome-icon :icon="faChevronLeft" class="text-sm" />
                </button>
                <button
                  type="button"
                  class="absolute right-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-white/90 text-slate-700 shadow-md backdrop-blur transition hover:bg-brand-500 hover:text-ink-900"
                  :aria-label="t('Foto berikutnya', 'Next photo')"
                  @click="nextSlide"
                >
                  <font-awesome-icon :icon="faChevronRight" class="text-sm" />
                </button>

                <div class="mt-3 flex justify-center gap-2">
                  <button
                    v-for="(_, i) in images"
                    :key="i"
                    type="button"
                    class="h-2 rounded-full transition-all"
                    :class="i === currentSlide ? 'w-6 bg-brand-600' : 'w-2 bg-slate-300 hover:bg-slate-400'"
                    :aria-label="`${t('Foto', 'Photo')} ${i + 1}`"
                    @click="carouselIdx = i; startAutoplay()"
                  ></button>
                </div>
              </template>
            </div>
          </template>

          <div v-else class="flex h-64 w-full items-center justify-center rounded-2xl bg-slate-100">
            <div class="text-center">
              <div class="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-700">
                <font-awesome-icon :icon="fallbackFaIcon" />
              </div>
              <p class="mt-3 text-sm font-extrabold text-slate-800">{{ title }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Highlights -->
    <section class="border-b border-slate-200/70 bg-white py-10 lg:py-14">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Keunggulan Armada', 'Vehicle Highlights') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ t(`Alasan memilih ${title}`, `Why choose ${title}`) }}
          </h2>
        </div>

        <div class="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          <div
            v-for="item in highlights"
            :key="item"
            class="rounded-2xl border border-slate-200 bg-[#fffdf7] p-4 sm:p-5"
          >
            <div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
              <font-awesome-icon :icon="faCircleCheck" />
            </div>
            <p class="text-sm font-black text-slate-950 sm:text-base">{{ item }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Options -->
    <section id="harga-detail" class="py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Opsi Layanan', 'Rental Options') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ t(`Pilihan Paket ${title}`, `${title} Rate Options`) }}
          </h2>
          <p class="mt-2.5 text-sm leading-6 text-slate-600">
            {{
              t(
                'Harga pasti menyesuaikan durasi pemakaian, rute tujuan, serta tanggal keberangkatan Anda.',
                'Final rates adjust by dates, duration, self-drive vs. driver option, and route destination.',
              )
            }}
          </p>
        </div>

        <div class="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
          <div
            v-for="plan in pricing"
            :key="plan.name"
            class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft sm:p-6"
          >
            <div>
              <div class="inline-flex rounded-xl bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-700">
                {{ plan.tag }}
              </div>
              <h3 class="mt-3 text-lg font-black text-slate-950 sm:text-xl">{{ plan.name }}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-600">{{ plan.desc }}</p>
              <p class="mt-4 text-xl font-black text-brand-800 sm:text-2xl">{{ plan.price }}</p>
            </div>
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-black text-ink-900 transition hover:bg-ink-900 hover:text-white"
            >
              <font-awesome-icon :icon="faWhatsapp" />
              {{ t('Cek Harga & Jadwal', 'Check Rate & Availability') }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <StepsSection />

    <!-- SEO & Cross Links -->
    <section class="py-10 lg:py-14">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <article class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <h2 class="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ t(`${title} – Layanan Aman & Terpercaya di Malang`, `${title} – Reliable Malang Car Rental`) }}
          </h2>
          <div class="mt-3 space-y-3 text-sm leading-7 text-slate-600">
            <p v-if="!isEn">
              Gunz Travel menyediakan <strong>{{ title }}</strong> berkapasitas <strong>{{ capacity }}</strong> yang bersih, terawat, dan siap antar jemput di Kota Malang, Batu, Surabaya, Bandara Juanda, hingga rute wisata Bromo, Tumpak Sewu, Bali &amp; Jogja.
            </p>
            <p v-else>
              Gunz Travel provides well-maintained <strong>{{ title }}</strong> ({{ capacity }}) ready for Malang City, Batu, Surabaya, Juanda Airport transfers, or multi-day East Java &amp; Bali road trips.
            </p>
          </div>

          <div v-if="vehicleGuide && !isEn" class="mt-6 space-y-6">
            <div v-if="vehicleGuide.specs?.length" class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="spec in vehicleGuide.specs"
                :key="spec.label"
                class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-brand-800">{{ spec.label }}</p>
                <p class="mt-1 text-sm font-bold text-slate-900">{{ spec.value }}</p>
              </div>
            </div>

            <div v-if="vehicleGuide.bestFor?.length" class="rounded-xl border border-brand-100 bg-brand-50/40 p-4 sm:p-5">
              <h3 class="text-base font-black text-slate-950">Cocok untuk Kebutuhan Perjalanan</h3>
              <ul class="mt-2.5 space-y-2">
                <li
                  v-for="item in vehicleGuide.bestFor"
                  :key="item"
                  class="flex items-start gap-2 text-sm leading-6 text-slate-700"
                >
                  <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div
              v-for="section in vehicleGuide.guideSections || []"
              :key="section.heading"
              class="space-y-2.5 border-t border-slate-100 pt-5"
            >
              <h3 class="text-base font-black tracking-tight text-slate-950 sm:text-lg">{{ section.heading }}</h3>
              <p
                v-for="(para, pIdx) in section.paragraphs || []"
                :key="pIdx"
                class="text-sm leading-7 text-slate-600"
              >
                {{ para }}
              </p>
              <ul v-if="section.bullets?.length" class="mt-2 space-y-2">
                <li
                  v-for="bullet in section.bullets"
                  :key="bullet"
                  class="flex items-start gap-2 text-sm leading-6 text-slate-700"
                >
                  <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
                  <span>{{ bullet }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="mt-6 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
            <div>
              <p class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
                {{ t('Armada Rental Lainnya', 'Other Rental Vehicles') }}
              </p>
              <div class="mt-2.5 flex flex-wrap gap-1.5">
                <router-link
                  v-for="car in fleets"
                  :key="car.url"
                  :to="car.url"
                  class="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100"
                >
                  {{ car.name }}
                </router-link>
              </div>
            </div>
            <div>
              <p class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
                {{ t('Travel & Paket Wisata', 'Travel & Tour Packages') }}
              </p>
              <div class="mt-2.5 flex flex-wrap gap-1.5">
                <router-link to="/travel-malang-juanda/" class="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">Travel Malang Juanda</router-link>
                <router-link to="/travel-juanda-malang/" class="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">Travel Juanda Malang</router-link>
                <router-link to="/travel-batu-juanda/" class="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">Travel Batu Juanda</router-link>
                <router-link to="/travel-malang-surabaya/" class="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">Travel Malang Surabaya</router-link>
                <router-link to="/blog/tips-memilih-armada-sewa-mobil-hiace-elf-malang-untuk-rombongan/" class="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">{{ t('Tips Pilih Armada Rombongan', 'Group Fleet Selection Guide') }}</router-link>
                <router-link to="/blog/aturan-bagasi-travel-malang-juanda-koper-banyak/" class="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">{{ t('Kapasitas Bagasi & Koper', 'Luggage & Boot Guide') }}</router-link>
                <router-link to="/blog/" class="rounded-xl bg-ink-900 px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-brand-600">{{ t('Blog & Panduan', 'Travel Guides') }}</router-link>
                <router-link
                  v-for="link in tourCrossLinks"
                  :key="link.to"
                  :to="link.to"
                  class="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200"
                >
                  {{ link.label }}
                </router-link>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- FAQ -->
    <section class="bg-white py-10 lg:py-16">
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
                {{ t(`Butuh ${title}?`, `Need ${title}?`) }}
              </h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-ink-900/90 sm:text-base">
                {{
                  t(
                    'Hubungi admin untuk cek ketersediaan unit, tarif pasti, dan titik penjemputan Anda hari ini.',
                    'Message our admin on WhatsApp to confirm availability and final quote for your dates.',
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

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faCamera,
  faChevronRight,
  faCircleCheck,
  faGlobe,
  faHeadset,
  faMapLocationDot,
  faMountainSun,
  faShieldHalved,
  faTicket,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import { tourCrossLinks } from '../data/tours'
import StepsSection from '../sections/StepsSection.vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  heroImage: { type: String, default: '' },
  badge: { type: String, default: 'Wisata Jawa Timur' },
  highlightMeta: { type: Object, default: null },
  packages: { type: Array, required: true },
  destinations: { type: Array, default: () => [] },
  itinerary: { type: Array, default: () => [] },
  includes: { type: Array, default: () => [] },
  notes: { type: Array, default: () => [] },
  seoParagraphs: { type: Array, default: () => [] },
  englishInfo: { type: Object, default: null },
  faqs: { type: Array, default: () => [] },
})

const phone = '6281805093192'
const heroImageOk = ref(true)

watch(() => props.heroImage, () => {
  heroImageOk.value = true
})

const waHref = computed(() => {
  const text = `Halo Gunz Travel, saya ingin tanya tentang ${props.title}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

const waEnHref = computed(() => {
  const text = `Hello Gunz Travel, I would like to inquire about ${props.englishInfo?.title || props.title}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function waPackage(pkg) {
  const text = `Halo Gunz Travel, saya tertarik dengan paket ${pkg.name}. Bisa info detail & ketersediaan?`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

/* ── SEO: JSON-LD structured data ── */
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
  setJsonLd('ld-breadcrumb-tour', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl + '/' },
      { '@type': 'ListItem', position: 2, name: props.title, item: baseUrl + route.path },
    ],
  })

  const imageUrl = props.heroImage
    ? /^https?:\/\//i.test(props.heroImage)
      ? props.heroImage
      : baseUrl + (props.heroImage.startsWith('/') ? props.heroImage : '/' + props.heroImage)
    : baseUrl + '/bromo.webp'

  setJsonLd('ld-product-tour', {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: props.title,
    description: route.meta?.description || props.subtitle,
    url: baseUrl + route.path,
    image: imageUrl,
    touristType: ['Domestic Tourist', 'International Tourist'],
    provider: {
      '@type': 'TravelAgency',
      name: 'Gunz Travel',
      url: baseUrl,
      telephone: '+6281805093192',
    },
    ...(props.destinations.length
      ? {
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: props.destinations.length,
            itemListElement: props.destinations.map((d, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'TouristAttraction',
                name: d.name,
                description: d.desc,
              },
            })),
          },
        }
      : {}),
    offers: props.packages.map((pkg) => ({
      '@type': 'Offer',
      name: pkg.name,
      ...(pkg.priceNum ? { price: pkg.priceNum, priceCurrency: 'IDR' } : {}),
      description: pkg.desc,
      availability: 'https://schema.org/InStock',
    })),
  })

  if (props.faqs.length) {
    setJsonLd('ld-faq-tour', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  } else {
    document.getElementById('ld-faq-tour')?.remove()
  }
}

onMounted(updateJsonLd)
watch(() => route.path, updateJsonLd)

onUnmounted(() => {
  document.getElementById('ld-breadcrumb-tour')?.remove()
  document.getElementById('ld-product-tour')?.remove()
  document.getElementById('ld-faq-tour')?.remove()
})
</script>

<template>
  <main class="pb-10">
    <!-- Hero Section -->
    <section class="border-b border-slate-200/70 bg-white">
      <div class="mx-auto max-w-7xl px-4 py-8 lg:px-6 lg:py-14">
        <nav class="mb-6 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600" aria-label="Breadcrumb">
          <router-link to="/" class="hover:text-brand-800 hover:underline">Beranda</router-link>
          <font-awesome-icon class="text-[10px] text-slate-400" :icon="faChevronRight" aria-hidden="true" />
          <router-link :to="{ path: '/', hash: '#wisata' }" class="hover:text-brand-800 hover:underline">Paket Wisata</router-link>
          <font-awesome-icon class="text-[10px] text-slate-400" :icon="faChevronRight" aria-hidden="true" />
          <span class="text-slate-900">{{ title }}</span>
        </nav>

        <div class="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div class="flex flex-col justify-center">
            <div class="mb-5 flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200">
                <font-awesome-icon :icon="faMountainSun" />
                {{ badge }}
              </span>
              <span class="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-extrabold text-slate-800">
                <font-awesome-icon :icon="faUsers" />
                Open &amp; Private Trip
              </span>
              <span class="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-extrabold text-slate-800">
                <font-awesome-icon :icon="faShieldHalved" />
                Driver berpengalaman
              </span>
            </div>

            <h1 class="max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
              {{ title }}
            </h1>

            <p class="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {{ subtitle }}
            </p>

            <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                :href="waHref"
                target="_blank"
                rel="noopener"
                class="cta-glow inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-base font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white"
              >
                <font-awesome-icon :icon="faWhatsapp" />
                Booking via WhatsApp
              </a>
              <a
                href="#paket"
                class="inline-flex min-h-[48px] items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-extrabold text-slate-800 transition hover:border-brand-700 hover:bg-brand-50 hover:text-brand-800"
              >
                Lihat paket &amp; harga
              </a>
            </div>

            <div class="mt-8 grid gap-3 sm:grid-cols-3">
              <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div class="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <font-awesome-icon class="text-brand-800" :icon="faTicket" />
                  Harga transparan
                </div>
                <p class="mt-1.5 text-xs leading-5 text-slate-600">Pilihan paket sesuai jumlah peserta dan rute.</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div class="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <font-awesome-icon class="text-brand-800" :icon="faCamera" />
                  Destinasi lengkap
                </div>
                <p class="mt-1.5 text-xs leading-5 text-slate-600">Kunjungi spot terbaik dalam satu alur perjalanan.</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <div class="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <font-awesome-icon class="text-brand-800" :icon="faHeadset" />
                  Dibantu admin
                </div>
                <p class="mt-1.5 text-xs leading-5 text-slate-600">Konsultasi jadwal, armada &amp; rute via WhatsApp.</p>
              </div>
            </div>
          </div>

          <div class="relative">
            <img
              v-if="heroImage && heroImageOk"
              :src="$asset(heroImage)"
              :alt="`${title} - Gunz Travel Malang`"
              class="h-[340px] w-full rounded-[1.75rem] object-cover shadow-soft sm:h-[420px]"
              width="640"
              height="420"
              loading="eager"
              decoding="async"
              referrerpolicy="no-referrer"
              @error="heroImageOk = false"
            />
            <div
              v-else
              class="flex min-h-[360px] w-full flex-col justify-between rounded-[1.75rem] bg-ink-900 p-7 text-white shadow-soft sm:p-8"
            >
              <div>
                <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-extrabold text-brand-200">
                  <font-awesome-icon :icon="faMountainSun" />
                  {{ badge }}
                </span>
                <h2 class="mt-5 text-2xl font-black leading-snug text-white sm:text-3xl">{{ title }}</h2>
                <p class="mt-3 text-sm leading-6 text-slate-200">
                  Layanan private trip, open trip, dan transportasi wisata ber-AC dengan driver berpengalaman dari Malang &amp; Surabaya.
                </p>
              </div>
              <div v-if="highlightMeta" class="mt-8 grid gap-3 sm:grid-cols-3">
                <div class="rounded-2xl border border-white/15 bg-white/5 p-3.5">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-brand-200">Durasi</p>
                  <p class="mt-1 text-sm font-extrabold text-white">{{ highlightMeta.duration }}</p>
                </div>
                <div class="rounded-2xl border border-white/15 bg-white/5 p-3.5">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-brand-200">Titik Jemput</p>
                  <p class="mt-1 text-sm font-extrabold text-white">{{ highlightMeta.pickup }}</p>
                </div>
                <div class="rounded-2xl border border-white/15 bg-white/5 p-3.5">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-brand-200">Tipe Trip</p>
                  <p class="mt-1 text-sm font-extrabold text-white">{{ highlightMeta.type }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Packages Section -->
    <section id="paket" class="px-4 py-14 lg:px-6 lg:py-20">
      <div class="mx-auto max-w-7xl">
        <div class="mx-auto max-w-3xl text-center">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Paket &amp; Harga</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Pilih paket sesuai kebutuhan perjalanan
          </h2>
          <p class="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Harga menyesuaikan jumlah peserta, musim liburan, titik penjemputan, dan fasilitas tambahan.
          </p>
        </div>

        <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="(pkg, i) in packages"
            :key="pkg.name"
            class="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
          >
            <div class="flex-1">
              <div class="inline-flex rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200">
                {{ pkg.tag || `Paket ${i + 1}` }}
              </div>
              <h3 class="mt-4 text-xl font-black text-slate-950">{{ pkg.name }}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-600">{{ pkg.desc }}</p>
              <p class="mt-4 text-2xl font-black text-brand-800">{{ pkg.price }}</p>
              <ul v-if="pkg.facilities" class="mt-4 space-y-2 border-t border-slate-100 pt-4">
                <li v-for="f in pkg.facilities" :key="f" class="flex items-start gap-2 text-sm text-slate-700">
                  <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-800" />
                  <span>{{ f }}</span>
                </li>
              </ul>
            </div>
            <a
              :href="waPackage(pkg)"
              target="_blank"
              rel="noopener"
              class="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl bg-brand-500 px-5 py-3.5 text-sm font-black text-ink-900 transition hover:bg-ink-900 hover:text-white"
            >
              Tanya paket ini
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Itinerary Section -->
    <section v-if="itinerary.length" class="border-y border-slate-200/70 bg-white px-4 py-14 lg:px-6 lg:py-20">
      <div class="mx-auto max-w-4xl">
        <div class="text-center">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Itinerary</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Estimasi Jadwal Perjalanan
          </h2>
        </div>
        <div class="mt-8 space-y-0">
          <div
            v-for="(item, i) in itinerary"
            :key="i"
            class="relative flex gap-4 pb-6 last:pb-0"
          >
            <div class="flex flex-col items-center">
              <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-black text-ink-900">
                {{ i + 1 }}
              </div>
              <div v-if="i < itinerary.length - 1" class="mt-2 h-full w-0.5 bg-brand-200"></div>
            </div>
            <div class="flex-1 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <p class="text-xs font-extrabold text-brand-800">{{ item.time }}</p>
              <p class="mt-1 text-sm font-extrabold text-slate-950 sm:text-base">{{ item.activity }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Destinations Section -->
    <section v-if="destinations.length" class="px-4 py-14 lg:px-6 lg:py-20">
      <div class="mx-auto max-w-7xl">
        <div class="mx-auto max-w-3xl text-center">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Destinasi</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Spot-spot yang dikunjungi
          </h2>
        </div>
        <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="dest in destinations"
            :key="dest.name"
            class="rounded-3xl border border-slate-200 bg-white p-6"
          >
            <div class="mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-lg text-brand-800 ring-1 ring-brand-200">
              <font-awesome-icon :icon="faMapLocationDot" />
            </div>
            <h3 class="text-base font-black text-slate-950">{{ dest.name }}</h3>
            <p class="mt-1.5 text-sm leading-6 text-slate-600">{{ dest.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Includes & Notes Section -->
    <section v-if="includes.length || notes.length" class="border-y border-slate-200/70 bg-white px-4 py-14 lg:px-6 lg:py-20">
      <div class="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div v-if="includes.length">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Fasilitas</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950">Sudah termasuk dalam layanan</h2>
          <div class="mt-6 grid gap-3">
            <div
              v-for="item in includes"
              :key="item"
              class="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <font-awesome-icon :icon="faCircleCheck" class="mt-0.5 shrink-0 text-brand-800" />
              <p class="text-sm font-bold text-slate-800">{{ item }}</p>
            </div>
          </div>
        </div>

        <div v-if="notes.length">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Persiapan</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950">Catatan penting perjalanan</h2>
          <div class="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-6">
            <ul class="space-y-3">
              <li v-for="n in notes" :key="n" class="flex items-start gap-2.5 text-sm leading-6 text-amber-950">
                <span class="font-black text-brand-800">•</span>
                <span>{{ n }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- International / English Visitor Section -->
    <section v-if="englishInfo" class="px-4 pt-14 lg:px-6 lg:pt-20">
      <div class="mx-auto max-w-5xl">
        <div class="rounded-3xl border border-brand-200 bg-brand-50/60 p-6 sm:p-8 lg:p-10">
          <div class="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200">
            <font-awesome-icon :icon="faGlobe" />
            For International Travelers (English Info)
          </div>
          <h2 class="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ englishInfo.title }}
          </h2>
          <p class="mt-3 text-sm leading-7 text-slate-700">
            {{ englishInfo.summary }}
          </p>
          <ul v-if="englishInfo.bullets?.length" class="mt-5 grid gap-2.5 sm:grid-cols-2">
            <li
              v-for="bullet in englishInfo.bullets"
              :key="bullet"
              class="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-800"
            >
              <font-awesome-icon :icon="faCircleCheck" class="mt-0.5 shrink-0 text-brand-800" />
              <span>{{ bullet }}</span>
            </li>
          </ul>
          <div class="mt-6">
            <a
              :href="waEnHref"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-brand-600"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
              Inquire in English via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Editorial SEO Info -->
    <section class="px-4 py-14 lg:px-6 lg:py-20">
      <div class="mx-auto max-w-5xl">
        <article class="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
          <h2 class="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ title }} bersama Gunz Travel
          </h2>
          <div class="mt-4 space-y-4 text-sm leading-7 text-slate-600">
            <template v-if="seoParagraphs.length">
              <p v-for="(paragraph, idx) in seoParagraphs" :key="idx">{{ paragraph }}</p>
            </template>
            <template v-else>
              <p>
                Merencanakan liburan yang berkesan? <strong>Gunz Travel</strong> menyediakan paket wisata <strong>{{ title }}</strong> yang dirancang untuk kenyamanan dan keamanan perjalanan Anda.
              </p>
            </template>
          </div>
        </article>

        <div class="mt-8">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Layanan Tour &amp; Travel Lainnya</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <router-link
              v-for="link in tourCrossLinks"
              :key="link.to"
              :to="link.to"
              class="rounded-full bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100"
            >
              {{ link.label }}
            </router-link>
            <router-link to="/travel-malang-juanda/" class="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
              Travel Malang Juanda
            </router-link>
            <router-link to="/travel-malang-surabaya/" class="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
              Travel Malang Surabaya
            </router-link>
            <router-link to="/sewa-mobil-malang/" class="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">
              Sewa Mobil Malang
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <StepsSection />

    <!-- FAQ Section -->
    <section v-if="faqs.length" class="bg-white px-4 py-14 lg:px-6 lg:py-20">
      <div class="mx-auto max-w-4xl">
        <div class="text-center">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">FAQ</p>
          <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Pertanyaan yang sering ditanyakan
          </h2>
          <p class="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Jika masih ada hal yang ingin ditanyakan, chat admin dan kami bantu cek jadwal terbaik.
          </p>
        </div>
        <div class="mt-8 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
          <details v-for="faq in faqs" :key="faq.q" class="group p-5 open:bg-slate-50/80 sm:p-6">
            <summary class="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base font-extrabold text-slate-950">
              <span>{{ faq.q }}</span>
              <span class="shrink-0 text-lg font-black text-brand-800 transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="mt-2.5 text-sm leading-6 text-slate-600 sm:leading-7">{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="px-4 py-14 lg:px-6 lg:py-20">
      <div class="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 p-7 text-ink-900 shadow-soft sm:p-10 lg:p-12">
        <div class="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 class="text-2xl font-black tracking-tight text-ink-900 sm:text-3xl lg:text-4xl">Siap booking {{ title }}?</h2>
            <p class="mt-3 max-w-2xl text-sm leading-6 text-ink-900/90 sm:text-base sm:leading-7">
              Kirim tanggal dan jumlah peserta via WhatsApp. Admin bantu pilih paket terbaik sesuai jadwal Anda.
            </p>
          </div>
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink-900 px-8 py-4 text-sm font-black text-white transition hover:bg-white hover:text-ink-900"
          >
            <font-awesome-icon :icon="faWhatsapp" class="text-xl" />
            Chat WhatsApp Sekarang
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

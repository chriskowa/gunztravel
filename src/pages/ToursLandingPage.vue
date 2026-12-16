<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight, faClock, faLocationDot, faSearch } from '@fortawesome/free-solid-svg-icons'
import { toursData } from '../data/tours'
import { useLang } from '../composables/useLang'
import QuickBookingSection from '../sections/QuickBookingSection.vue'
import OfficePoolMapSection from '../sections/OfficePoolMapSection.vue'

const { isEn, t } = useLang()
const phone = '6281805093192'

const waHref = computed(() => {
  const text = isEn.value
    ? 'Hello Gunz Travel, I would like to ask about East Java private tour packages.'
    : 'Halo Gunz Travel, saya ingin konsultasi dan tanya paket wisata Jawa Timur.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function waTour(tourTitle) {
  const text = isEn.value
    ? `Hello Gunz Travel, I would like to check availability & rates for ${tourTitle}.`
    : `Halo Gunz Travel, saya ingin cek ketersediaan & harga untuk ${tourTitle}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

function sendBooking(booking) {
  const flightTimeLine = booking.flightTime
    ? `${booking.flightTimeLabel || (isEn.value ? 'Flight / Departure Time' : 'Jam Keberangkatan / Pesawat')}: ${booking.flightTime} WIB`
    : null
  const message = isEn.value
    ? [
        'Hello Gunz Travel, I want to check tour package availability.',
        `Package: ${booking.service}`,
        `Pickup: ${booking.pickup || '-'}`,
        `Destination: ${booking.destination || '-'}`,
        `Date: ${booking.date || '-'}`,
        flightTimeLine,
        `Passengers: ${booking.passengers || '-'} pax`,
      ]
        .filter(Boolean)
        .join('\n')
    : [
        'Halo Gunz Travel, saya ingin cek ketersediaan paket wisata.',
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

const tourDirectoryMeta = {
  bromo: { category: 'Bromo & Savana', durationTag: '1 Hari / 2D1N', durationTagEn: '1 Day / 2D1N', priceLabel: 'Mulai Rp250.000/org', priceLabelEn: 'From IDR 250k/pax' },
  funTrailSavanaBromo: { category: 'Bromo & Savana', durationTag: 'Morning / 1 Hari', durationTagEn: 'Morning / 1 Day', priceLabel: 'Trail / Jeep 4WD', priceLabelEn: 'Trail Bike / 4WD' },
  b29: { category: 'Bromo & Savana', durationTag: '1 Hari / 2D1N', durationTagEn: '1 Day / 2D1N', priceLabel: 'Mulai Rp1.500.000/grup', priceLabelEn: 'From IDR 1.5M/group' },
  tumpakSewu: { category: 'Air Terjun & Alam', durationTag: '1 Hari (12 Jam)', durationTagEn: '1 Day (12 Hrs)', priceLabel: 'Mulai Rp850.000/grup', priceLabelEn: 'From IDR 850k/group' },
  ranuRegulo: { category: 'Air Terjun & Alam', durationTag: '1 Hari / Camping', durationTagEn: '1 Day / Camping', priceLabel: 'Day Trip / 2D1N', priceLabelEn: 'Day Trip / 2D1N' },
  eastJavaOverland: { category: 'Overland & Bule', durationTag: '3D2N / 4D3N', durationTagEn: '3D2N / 4D3N', priceLabel: 'Finish Bali / Surabaya', priceLabelEn: 'Finish Bali / SBY' },
  kawahIjen: { category: 'Overland & Bule', durationTag: '2D1N / Drop Bali', durationTagEn: '2D1N / Bali Drop', priceLabel: 'Private & Overland', priceLabelEn: 'Private / Overland' },
  pantaiSelatan: { category: 'Pantai & Keluarga', durationTag: '1 Hari (12 Jam)', durationTagEn: '1 Day (12 Hrs)', priceLabel: 'Mulai Rp650.000/mobil', priceLabelEn: 'From IDR 650k/car' },
  tanjungPenyu: { category: 'Pantai & Keluarga', durationTag: '1 Hari (PP) / Drop', durationTagEn: '1 Day / Drop', priceLabel: 'Mulai Rp650.000/mobil', priceLabelEn: 'From IDR 650k/car' },
  cityTourMalangBatu: { category: 'Pantai & Keluarga', durationTag: '1 Hari (12 Jam)', durationTagEn: '1 Day (12 Hrs)', priceLabel: 'Mulai Rp500.000/mobil', priceLabelEn: 'From IDR 500k/car' },
  wisataReligi: { category: 'Pantai & Keluarga', durationTag: '1 Hari / Multi-Day', durationTagEn: '1 Day / Multi-Day', priceLabel: 'Mulai Rp500.000/mobil', priceLabelEn: 'From IDR 500k/car' },
}

const categoryLabelsEn = {
  Semua: 'All Tours',
  'Bromo & Savana': 'Bromo & Savana',
  'Air Terjun & Alam': 'Waterfalls & Nature',
  'Overland & Bule': 'Overland & Bali',
  'Pantai & Keluarga': 'Beaches & Family',
}

const categories = ['Semua', 'Bromo & Savana', 'Air Terjun & Alam', 'Overland & Bule', 'Pantai & Keluarga']
const activeCategory = ref('Semua')
const activeDuration = ref('Semua')
const searchQuery = ref('')
const brokenImages = reactive({})

const allTours = computed(() =>
  Object.entries(toursData).map(([key, item]) => {
    const extra = tourDirectoryMeta[key] || {
      category: 'Lainnya',
      durationTag: 'Fleksibel',
      durationTagEn: 'Flexible',
      priceLabel: 'Hubungi admin',
      priceLabelEn: 'Inquire on WA',
    }
    const enTitle = item.props.englishInfo?.title
    const enSub = item.props.englishInfo?.summary
    return {
      key,
      path: item.path,
      title: isEn.value && enTitle ? enTitle : item.props.title,
      subtitle: isEn.value && enSub ? enSub : item.props.subtitle,
      heroImage: item.props.heroImage,
      badge: item.props.badge,
      pickup: item.props.highlightMeta?.pickup || 'Malang & Surabaya',
      tripType: item.props.highlightMeta?.type || (isEn.value ? 'Open & Private' : 'Open & Private Trip'),
      category: extra.category,
      categoryLabel: isEn.value ? (categoryLabelsEn[extra.category] || extra.category) : extra.category,
      durationTag: isEn.value ? extra.durationTagEn : extra.durationTag,
      rawDurationTag: extra.durationTag,
      priceLabel: isEn.value ? extra.priceLabelEn : extra.priceLabel,
    }
  }),
)

const filteredTours = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  return allTours.value.filter((tour) => {
    if (activeCategory.value !== 'Semua' && tour.category !== activeCategory.value) return false
    if (activeDuration.value === '1 Hari' && !/1 Hari|Morning/i.test(tour.rawDurationTag)) return false
    if (activeDuration.value === 'Multi-Day (2D1N+)' && !/2D1N|3D2N|Multi-Day|Camping/i.test(tour.rawDurationTag)) return false
    if (!q) return true
    return (
      tour.title.toLowerCase().includes(q) ||
      tour.subtitle.toLowerCase().includes(q) ||
      tour.category.toLowerCase().includes(q) ||
      tour.categoryLabel.toLowerCase().includes(q) ||
      tour.pickup.toLowerCase().includes(q)
    )
  })
})

function resetFilters() {
  activeCategory.value = 'Semua'
  activeDuration.value = 'Semua'
  searchQuery.value = ''
}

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

onMounted(() => {
  const baseUrl = 'https://gunztravel.com'
  setJsonLd('ld-breadcrumb-tours', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl + '/' },
      { '@type': 'ListItem', position: 2, name: 'Paket Wisata', item: baseUrl + '/paket-wisata/' },
    ],
  })
  setJsonLd('ld-itemlist-tours', {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Katalog Paket Wisata Jawa Timur Gunz Travel',
    numberOfItems: allTours.value.length,
    itemListElement: allTours.value.map((tour, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: tour.title,
      url: baseUrl + tour.path,
    })),
  })
})

onUnmounted(() => {
  document.getElementById('ld-breadcrumb-tours')?.remove()
  document.getElementById('ld-itemlist-tours')?.remove()
})
</script>

<template>
  <main class="overflow-x-hidden">
    <section class="hero-grid border-b border-slate-200/70 bg-white py-8 sm:py-12 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Katalog Paket Wisata Jawa Timur', 'East Java Tour Directory') }}
          </p>
          <h1 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {{ t('Pilih Paket Wisata Malang, Bromo, Tumpak Sewu & Ijen', 'Mount Bromo, Tumpak Sewu, Ijen & Malang Tours') }}
          </h1>
          <p class="mt-3 text-sm leading-6 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
            {{
              t(
                'Filter sesuai minat liburan Anda: sunrise Gunung Bromo, Fun Trail Savana, air terjun Tumpak Sewu, hingga East Java Overland sampai Bali.',
                'Filter by interest: Mount Bromo Sunrise, Fun Trail Savana, Tumpak Sewu Waterfall, or multi-day East Java Overland to Bali.',
              )
            }}
          </p>
          <div class="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <a
              href="#katalog-wisata"
              class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white"
            >
              {{ t('Filter Paket Wisata', 'Filter Tour Packages') }}
            </a>
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="hidden min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-900 transition hover:bg-slate-50 md:inline-flex"
            >
              <font-awesome-icon :icon="faWhatsapp" />
              {{ t('Konsultasi Custom Trip', 'Request Custom Trip') }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <QuickBookingSection :default-service="t('Paket Wisata Bromo', 'Bromo Sunrise Tour')" @submit="sendBooking" />

    <!-- Filter & Grid -->
    <section id="katalog-wisata" class="py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
          <div class="grid gap-3.5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div class="flex flex-wrap gap-1.5 sm:gap-2">
              <button
                v-for="cat in categories"
                :key="cat"
                type="button"
                class="min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-extrabold transition"
                :class="activeCategory === cat ? 'bg-ink-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-brand-50 hover:text-brand-800'"
                @click="activeCategory = cat"
              >
                {{ isEn ? (categoryLabelsEn[cat] || cat) : cat }}
              </button>
            </div>

            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <select
                v-model="activeDuration"
                :aria-label="t('Filter durasi paket wisata', 'Filter tour duration')"
                class="h-11 rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-xs font-extrabold text-slate-800 outline-none focus:border-brand-700"
              >
                <option value="Semua">{{ t('Semua Durasi', 'All Durations') }}</option>
                <option value="1 Hari">{{ t('1 Hari / Morning', 'Day Trip / Morning') }}</option>
                <option value="Multi-Day (2D1N+)">{{ t('Multi-Day (2D1N / 3D2N)', 'Multi-Day (2D1N+)') }}</option>
              </select>

              <div class="flex items-center rounded-xl border border-slate-300 bg-slate-50 px-3.5 focus-within:border-brand-700 focus-within:bg-white">
                <font-awesome-icon :icon="faSearch" class="text-xs text-slate-500" />
                <input
                  v-model="searchQuery"
                  type="search"
                  :placeholder="t('Cari Bromo, Savana, Ijen...', 'Search Bromo, Ijen, Bali...')"
                  class="h-11 w-full bg-transparent pl-2.5 text-xs font-semibold text-slate-900 outline-none sm:w-44"
                />
              </div>
            </div>
          </div>
          <p class="mt-3 text-xs font-bold text-slate-500">
            {{ t(`Menampilkan ${filteredTours.length} dari ${allTours.length} paket wisata`, `Showing ${filteredTours.length} of ${allTours.length} tour packages`) }}
          </p>
        </div>

        <div v-if="filteredTours.length === 0" class="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p class="text-lg font-black text-slate-950">{{ t('Tidak ada paket yang cocok dengan filter', 'No tour packages matched your filter') }}</p>
          <p class="mt-1.5 text-sm text-slate-600">{{ t('Reset filter untuk melihat semua pilihan paket wisata Gunz Travel.', 'Reset filters to browse all Gunz Travel tours.') }}</p>
          <button
            type="button"
            class="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-extrabold text-ink-900 hover:bg-ink-900 hover:text-white"
            @click="resetFilters"
          >
            {{ t('Tampilkan Semua Paket', 'Show All Tours') }}
          </button>
        </div>

        <div v-else class="mt-6 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="tour in filteredTours"
            :key="tour.key"
            class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
          >
            <router-link :to="tour.path" class="relative block h-44 w-full overflow-hidden bg-slate-100 sm:h-48">
              <img
                v-if="tour.heroImage && !brokenImages[tour.key]"
                :src="$asset(tour.heroImage)"
                :alt="tour.title"
                width="640"
                height="400"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                @error="brokenImages[tour.key] = true"
              />
              <div v-else class="flex h-full w-full items-center justify-center bg-ink-900 p-6 text-center text-white">
                <span class="text-sm font-black text-brand-300">{{ tour.badge }}</span>
              </div>
              <span class="absolute left-3 top-3 rounded-xl bg-white/95 px-2.5 py-1 text-xs font-extrabold text-brand-800 shadow-sm">
                {{ tour.categoryLabel }}
              </span>
            </router-link>

            <div class="flex flex-1 flex-col p-4 sm:p-6">
              <div class="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500">
                <span class="inline-flex items-center gap-1.5">
                  <font-awesome-icon :icon="faClock" class="text-brand-700" />
                  {{ tour.durationTag }}
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <font-awesome-icon :icon="faLocationDot" class="text-brand-700" />
                  {{ tour.pickup }}
                </span>
              </div>

              <router-link :to="tour.path">
                <h2 class="mt-2.5 text-lg font-black leading-snug text-slate-950 transition group-hover:text-brand-800 sm:text-xl">
                  {{ tour.title }}
                </h2>
              </router-link>

              <p class="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
                {{ tour.subtitle }}
              </p>

              <div class="mt-4 border-t border-slate-100 pt-4">
                <div class="mb-3 flex items-center justify-between gap-2">
                  <span class="text-sm font-black text-brand-800">{{ tour.priceLabel }}</span>
                  <span class="text-xs font-bold text-slate-500">{{ tour.tripType }}</span>
                </div>

                <div class="grid grid-cols-2 gap-2">
                  <router-link
                    :to="tour.path"
                    class="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-extrabold text-slate-900 transition hover:border-brand-700 hover:bg-brand-50 hover:text-brand-800"
                  >
                    <span>{{ t('Detail Paket', 'View Details') }}</span>
                    <font-awesome-icon :icon="faArrowRight" class="text-[11px]" />
                  </router-link>
                  <a
                    :href="waTour(tour.title)"
                    target="_blank"
                    rel="noopener"
                    class="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-3 py-2 text-xs font-black text-ink-900 transition hover:bg-ink-900 hover:text-white"
                  >
                    <font-awesome-icon :icon="faWhatsapp" class="text-sm" />
                    <span>{{ t('Tanya WA', 'Ask WA') }}</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="py-8">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Layanan Transportasi & Panduan Wisata', 'Airport Transfers & Travel Guides') }}
          </p>
          <div class="mt-3.5 flex flex-wrap gap-2">
            <router-link to="/travel-juanda-malang/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              Travel Juanda Malang
            </router-link>
            <router-link to="/travel-malang-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              Travel Malang Juanda
            </router-link>
            <router-link to="/travel-batu-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              Travel Batu Juanda
            </router-link>
            <router-link to="/sewa-mobil-malang/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              {{ t('Sewa Mobil Malang', 'Malang Car Rental') }}
            </router-link>
            <router-link to="/blog/beda-sunrise-puncak-b29-lumajang-dan-penanjakan-bromo/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-200">
              Panduan Bromo vs Puncak B29
            </router-link>
            <router-link to="/blog/panduan-wisata-tumpak-sewu-dari-malang-rute-persiapan/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-200">
              Panduan Trekking Tumpak Sewu
            </router-link>
            <router-link to="/blog/east-java-overland-guide-bromo-tumpak-sewu-ijen-to-bali/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-200">
              East Java Overland Guide
            </router-link>
            <router-link to="/blog/rekomendasi-pantai-selatan-malang-jalur-jls-satu-hari/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-200">
              Rute Pantai Selatan via JLS
            </router-link>
            <router-link to="/blog/" class="rounded-xl bg-ink-900 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-brand-600">
              {{ t('Semua Panduan Blog', 'All Travel Guides') }}
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <OfficePoolMapSection :wa-href="waHref" />
  </main>
</template>

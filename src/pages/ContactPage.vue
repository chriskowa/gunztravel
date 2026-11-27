<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faArrowUpRightFromSquare, faMapMarkerAlt, faPhone } from '@fortawesome/free-solid-svg-icons'
import { tourCrossLinks } from '../data/tours'
import { useLang } from '../composables/useLang'

const { isEn, t } = useLang()
const phone = '6281805093192'
const mapsUrl = 'https://share.google/XVfAGbT1kTYnMESGD'

const waHref = computed(() => {
  const text = isEn.value
    ? 'Hello Gunz Travel, I would like to inquire about shuttle travel, car rental, or tour packages.'
    : 'Halo Gunz Travel, saya ingin bertanya tentang layanan travel, sewa mobil, atau paket wisata.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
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

function removeJsonLd(id) {
  document.getElementById(id)?.remove()
}

onMounted(() => {
  setJsonLd('ld-contact', {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': 'https://gunztravel.com/contact/#webpage',
    name: 'Kontak Gunz Travel Malang',
    url: 'https://gunztravel.com/contact/',
    isPartOf: { '@id': 'https://gunztravel.com/#website' },
    mainEntity: { '@id': 'https://gunztravel.com/#organization' },
  })

  setJsonLd('ld-breadcrumb-contact', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://gunztravel.com/' },
      { '@type': 'ListItem', position: 2, name: 'Kontak', item: 'https://gunztravel.com/contact/' },
    ],
  })
})

onUnmounted(() => {
  removeJsonLd('ld-contact')
  removeJsonLd('ld-breadcrumb-contact')
})
</script>

<template>
  <main class="overflow-x-hidden">
    <section class="hero-grid border-b border-slate-200/70 bg-white py-8 sm:py-12 lg:py-16">
      <div class="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
          {{ t('Kontak Resmi', 'Official Contact') }}
        </p>
        <h1 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          {{ t('Hubungi Gunz Travel Malang', 'Contact Gunz Travel Malang') }}
        </h1>
        <p class="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
          {{
            t(
              'Pusat pemesanan Travel Malang Juanda 24 Jam, Travel Malang Surabaya, sewa mobil lepas kunci & driver, serta paket wisata Bromo, B29, Tumpak Sewu & Ijen.',
              'Malang center for 24h Juanda Airport transfers, Malang–Surabaya shuttles, self-drive or chauffeur car rentals, and Bromo, Tumpak Sewu & Ijen Crater tours.',
            )
          }}
        </p>
      </div>
    </section>

    <section class="py-10 lg:py-16">
      <div class="mx-auto grid max-w-5xl gap-4 px-4 sm:grid-cols-2 sm:gap-5 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div class="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800 ring-1 ring-brand-200">
            <font-awesome-icon :icon="faPhone" class="text-lg" />
          </div>
          <h2 class="mt-4 text-lg font-black text-slate-950">{{ t('Telepon', 'Phone Call') }}</h2>
          <p class="mt-1 text-sm font-semibold text-slate-600">+62 818-0509-3192</p>
          <a
            href="tel:+6281805093192"
            class="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-300 px-5 py-2 text-sm font-bold text-slate-800 transition hover:border-brand-700 hover:bg-brand-50 hover:text-brand-800 sm:w-auto"
          >
            {{ t('Hubungi Telepon', 'Call Direct') }}
          </a>
        </div>

        <div class="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-ink-900">
            <font-awesome-icon :icon="faWhatsapp" class="text-xl" />
          </div>
          <h2 class="mt-4 text-lg font-black text-slate-950">{{ t('WhatsApp 24 Jam', '24/7 WhatsApp') }}</h2>
          <p class="mt-1 text-sm text-slate-600">{{ t('Respon cepat untuk cek jadwal & harga', 'Fast reply for schedules & rates') }}</p>
          <a
            :href="waHref"
            target="_blank"
            rel="noopener"
            class="cta-glow mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white sm:w-auto"
          >
            <font-awesome-icon :icon="faWhatsapp" class="text-base" />
            <span>Chat WhatsApp</span>
          </a>
        </div>

        <div class="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center sm:col-span-2 lg:col-span-1">
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-800 ring-1 ring-brand-200">
            <font-awesome-icon :icon="faMapMarkerAlt" class="text-lg" />
          </div>
          <h2 class="mt-4 text-lg font-black text-slate-950">{{ t('Lokasi Kantor', 'Office Address') }}</h2>
          <p class="mt-1 text-sm text-slate-600">Jl. Cokroaminoto No.43, Klojen, Kota Malang 65111</p>
          <a
            :href="mapsUrl"
            target="_blank"
            rel="noopener"
            class="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-5 py-2 text-sm font-bold text-slate-800 transition hover:border-brand-700 hover:bg-brand-50 hover:text-brand-800 sm:w-auto"
          >
            <span>{{ t('Buka di Google Maps', 'Open in Google Maps') }}</span>
            <font-awesome-icon :icon="faArrowUpRightFromSquare" class="text-xs" />
          </a>
        </div>
      </div>

      <!-- Google Map Embed -->
      <div class="mx-auto mt-8 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
          <iframe
            :title="t('Peta Kantor Gunz Travel Malang', 'Gunz Travel Malang Office Map')"
            src="https://maps.google.com/maps?q=Jl.+Cokroaminoto+No.43,+Klojen,+Kota+Malang&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="320"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="h-[260px] w-full border-0 sm:h-[360px]"
          ></iframe>
        </div>
      </div>

      <!-- Services Quick Links -->
      <div class="mx-auto mt-8 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 class="text-sm font-extrabold uppercase tracking-wider text-brand-700">
            {{ t('Layanan Utama Gunz Travel', 'Core Services & Packages') }}
          </h2>
          <div class="mt-3.5 flex flex-wrap gap-2">
            <router-link to="/travel-malang-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Malang Juanda</router-link>
            <router-link to="/travel-malang-surabaya/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Malang Surabaya</router-link>
            <router-link to="/sewa-mobil-malang/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">{{ t('Sewa Mobil Malang', 'Malang Car Rental') }}</router-link>
            <router-link
              v-for="link in tourCrossLinks"
              :key="link.to"
              :to="link.to"
              class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200"
            >
              {{ link.label }}
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { faCarSide, faCircleCheck, faClock, faHeadset, faKey, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import FleetSection from '../sections/FleetSection.vue'
import OfficePoolMapSection from '../sections/OfficePoolMapSection.vue'
import QuickBookingSection from '../sections/QuickBookingSection.vue'
import StepsSection from '../sections/StepsSection.vue'
import { fleets } from '../data/fleets'
import { tourCrossLinks } from '../data/tours'
import { useLang } from '../composables/useLang'

const { isEn, t } = useLang()
const phone = '6281805093192'

const waHref = computed(() => {
  const text = isEn.value
    ? 'Hello Gunz Travel, I would like to inquire about car rental in Malang (self-drive or with driver).'
    : 'Halo Gunz Travel, saya ingin tanya sewa mobil Malang (lepas kunci / dengan driver).'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function waPlan(planName) {
  const text = isEn.value
    ? `Hello Gunz Travel, I would like to check availability & rates for: ${planName}.`
    : `Halo Gunz Travel, saya ingin cek ketersediaan & harga paket ${planName}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

function sendBooking(booking) {
  const flightTimeLine = booking.flightTime
    ? `${booking.flightTimeLabel || (isEn.value ? 'Flight / Departure Time' : 'Jam Keberangkatan / Pesawat')}: ${booking.flightTime} WIB`
    : null
  const message = isEn.value
    ? [
        'Hello Gunz Travel, I want to check Malang car rental rates.',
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
        'Halo Gunz Travel, saya ingin cek harga sewa mobil Malang.',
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

const pricing = computed(() => [
  {
    name: t('Sewa Mobil Lepas Kunci (Brio / Ayla / Avanza)', 'Self-Drive City Car / MPV (Brio / Ayla / Avanza)'),
    desc: t(
      'Bebas atur rute dan waktu sendiri di Malang dan Batu. Unit bersih, hemat BBM, syarat verifikasi mudah.',
      'Drive at your own pace around Malang & Batu. Clean, fuel-efficient vehicles with straightforward ID verification.',
    ),
    price: t('Mulai 300 ribuan', 'From IDR 300k range'),
    note: t('Harga final & syarat langsung Call / WA', 'Exact rate & terms via Call / WA'),
    tag: t('Lepas Kunci', 'Self-Drive'),
  },
  {
    name: t('Sewa Mobil + Driver (Dalam Kota / Airport)', 'Car + Driver (Malang / Airport)'),
    desc: t(
      'Antar jemput hotel, stasiun, Bandara Juanda, meeting, dan keperluan harian tanpa repot menyetir.',
      'Door-to-door chauffeur for hotels, stations, Juanda Airport, corporate meetings, or daily errands.',
    ),
    price: t('Hubungi Call / WA', 'Call / WA for Quote'),
    note: t('Tersedia Avanza, Innova, Pajero, Alphard', 'Avanza, Innova, Pajero & Alphard available'),
    tag: t('Dengan Driver', 'With Driver'),
  },
  {
    name: t('Sewa Hiace & Elf Rombongan (10–18 Seat)', 'Group Van Charter: Hiace & Elf (10–18 Seat)'),
    desc: t(
      'Pilihan nyaman untuk liburan keluarga besar, kantor, Bromo, Tumpak Sewu, Bali, hingga Jogja.',
      'Spacious vans with professional drivers for family trips, corporate outings, Bromo, Ijen & Bali.',
    ),
    price: t('Hubungi Call / WA', 'Call / WA for Quote'),
    note: t('Include driver berpengalaman Jawa–Bali', 'Includes experienced Java–Bali driver'),
    tag: t('Rombongan', 'Group Van'),
  },
])

const faqs = computed(() =>
  isEn.value
    ? [
        {
          q: 'Do you offer self-drive car rental in Malang?',
          a: 'Yes! Honda Brio, Daihatsu Ayla, Avanza, Mobilio, and Innova Reborn are available self-drive (subject to identity & license verification) or with driver.',
        },
        {
          q: 'How much does car rental in Malang cost?',
          a: 'Self-drive city cars start from the IDR 300k range per day depending on vehicle class, travel dates, and duration. Call or WhatsApp us for an exact quote.',
        },
        {
          q: 'What documents are required for self-drive?',
          a: 'Valid passport/e-KTP, active International Driver Permit (or Indonesian SIM A), and booking/hotel proof for verification before handover.',
        },
        {
          q: 'Can I rent a car with an English-speaking driver for out-of-town trips?',
          a: 'Yes! We provide chauffeur-driven cars for Juanda Airport, Surabaya, Bromo, Tumpak Sewu, Ijen Crater, Bali, and Yogyakarta.',
        },
      ]
    : [
        {
          q: 'Apakah tersedia sewa mobil lepas kunci di Malang?',
          a: 'Ya. Gunz Travel melayani sewa mobil lepas kunci untuk unit city car dan MPV seperti Brio, Ayla, Agya, Avanza, Mobilio, hingga Innova (syarat & ketentuan verifikasi identitas berlaku).',
        },
        {
          q: 'Berapa harga sewa mobil Malang lepas kunci atau dengan driver?',
          a: 'Harga sewa mobil mulai 300 ribuan (tergantung tipe armada, lepas kunci atau dengan driver, durasi, dan tanggal pemakaian). Untuk cek tarif pasti dan ketersediaan unit, silakan langsung Call atau WhatsApp admin.',
        },
        {
          q: 'Apa saja syarat umum untuk sewa mobil lepas kunci?',
          a: 'Umumnya menyiapkan e-KTP asli, SIM A aktif, identitas pendukung/domisili atau bukti tiket/hotel (untuk tamu luar kota), serta verifikasi singkat sebelum serah terima unit.',
        },
        {
          q: 'Apakah bisa sewa mobil dengan driver untuk luar kota & wisata?',
          a: 'Bisa. Tersedia sewa mobil dengan driver profesional untuk rute Malang-Surabaya, Bandara Juanda, Bromo, B29, Tumpak Sewu, Bali, Jogja, dan kota lainnya.',
        },
        {
          q: 'Bagaimana cara booking paling cepat?',
          a: 'Klik tombol WhatsApp atau Telepon di halaman ini, kirim pilihan unit (misal Brio, Ayla, Avanza, Innova, atau Hiace), tanggal, opsi lepas kunci/driver, serta lokasi serah terima.',
        },
      ],
)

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

function removeJsonLd(id) {
  document.getElementById(id)?.remove()
}

onMounted(() => {
  setJsonLd('ld-service-sewa', {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Sewa Mobil Malang Lepas Kunci & Dengan Driver',
    name: 'Sewa Mobil Malang Mulai 300 Ribuan',
    description: 'Sewa mobil Malang lepas kunci dan dengan driver. Tersedia Brio, Ayla, Avanza, Mobilio, Innova Reborn, Pajero, Alphard, Hiace, dan Elf Long.',
    provider: { '@id': 'https://gunztravel.com/#organization' },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/sewa-mobil-malang/#webpage`,
      url: `${baseUrl}/sewa-mobil-malang/`,
      isPartOf: { '@id': 'https://gunztravel.com/#website' },
    },
    areaServed: ['Malang', 'Batu', 'Singosari', 'Surabaya', 'Bandara Juanda'],
  })

  setJsonLd('ld-faq-sewa', {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.value.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  })

  setJsonLd('ld-breadcrumb-sewa', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl + '/' },
      { '@type': 'ListItem', position: 2, name: 'Sewa Mobil Malang', item: baseUrl + '/sewa-mobil-malang/' },
    ],
  })
})

onUnmounted(() => {
  removeJsonLd('ld-service-sewa')
  removeJsonLd('ld-faq-sewa')
  removeJsonLd('ld-breadcrumb-sewa')
})
</script>

<template>
  <main id="home" class="overflow-x-hidden">
    <section class="hero-grid overflow-hidden bg-white">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
        <div class="flex flex-col justify-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Mulai 300 Ribuan · Lepas Kunci & Driver', 'From IDR 300k Range · Self-Drive & Chauffeur') }}
          </p>

          <h1 class="mt-2 max-w-3xl text-2xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {{ t('Sewa Mobil Malang Lepas Kunci & Dengan Driver', 'Malang Car Rental: Self-Drive & Chauffeur') }}
          </h1>

          <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
            {{
              t(
                'Pilihan unit lengkap mulai 300 ribuan: Brio, Ayla, Avanza, Mobilio, Innova Reborn, Pajero, Alphard, Hiace, hingga Elf Long untuk dalam/luar kota.',
                'Complete fleet from IDR 300k range: Honda Brio, Ayla, Avanza, Innova Reborn, Pajero, Alphard, Hiace, and Elf Long for city, airport, or overland trips.',
              )
            }}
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
              {{ t('Cek Harga & Unit via WA', 'Check Unit & Quote on WA') }}
            </a>
            <!-- Mobile focused CTA (avoids duplicating bottom sticky WA/Call bar) -->
            <a
              href="#armada"
              class="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:hidden"
            >
              {{ t('Lihat Daftar Armada', 'Browse Available Cars') }}
            </a>
            <a
              href="#cek-harga"
              class="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-900 transition hover:bg-slate-50"
            >
              {{ t('Isi Form Sewa Mobil', 'Quick Rental Form') }}
            </a>
          </div>

          <div class="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faKey" />
                <span class="truncate">{{ t('Lepas Kunci', 'Self-Drive') }}</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ t('Brio, Ayla, Avanza, Innova siap pakai (S&K).', 'Brio, Ayla, Avanza & Innova ready (T&C apply).') }}
              </p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faClock" />
                <span class="truncate">{{ t('Fleksibel', 'Flexible') }}</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ t('Harian, drop bandara/hotel, & carter luar kota.', 'Daily hire, airport drop, or multi-day tour.') }}
              </p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
              <div class="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                <font-awesome-icon class="text-brand-700" :icon="faHeadset" />
                <span class="truncate">Call / WA</span>
              </div>
              <p class="mt-1 hidden text-xs leading-5 text-slate-600 sm:block">
                {{ t('Unit terawat siap dikonfirmasi cepat oleh admin.', 'Fast admin confirmation of ready vehicles.') }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex items-center">
          <div class="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-ink-900 p-6 text-white shadow-soft sm:p-8">
            <span class="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-3 py-1 text-xs font-extrabold text-ink-900">
              <font-awesome-icon :icon="faCarSide" />
              {{ t('Mulai 300 Ribuan · Call / WA', 'From IDR 300k · Call / WA') }}
            </span>
            <h2 class="mt-4 text-xl font-black leading-snug sm:text-3xl">
              {{ t('Brio, Ayla, Avanza, Innova hingga Hiace & Elf Long', 'Brio, Ayla, Avanza, Innova up to Hiace & Elf') }}
            </h2>
            <p class="mt-2.5 text-sm leading-6 text-slate-300">
              {{
                t(
                  'Sewa mobil Malang lepas kunci untuk mobilitas fleksibel atau dengan driver profesional untuk keperluan kantor, keluarga, dan wisata.',
                  'Choose self-drive freedom around Malang & Batu, or pair with an experienced chauffeur for business and East Java tours.',
                )
              }}
            </p>
            <div class="mt-5 grid grid-cols-2 gap-3">
              <div class="rounded-xl border border-white/15 bg-white/5 p-3.5">
                <p class="text-[11px] font-extrabold uppercase tracking-wide text-brand-200">{{ t('Opsi Sewa', 'Options') }}</p>
                <p class="mt-1 text-sm font-black text-white">{{ t('Lepas Kunci / Driver', 'Self-Drive / Driver') }}</p>
              </div>
              <div class="rounded-xl border border-white/15 bg-white/5 p-3.5">
                <p class="text-[11px] font-extrabold uppercase tracking-wide text-brand-200">{{ t('Tarif Dasar', 'Starting Rate') }}</p>
                <p class="mt-1 text-sm font-black text-white">{{ t('Mulai 300 Ribuan', 'From IDR 300k') }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <QuickBookingSection :default-service="t('Sewa Mobil Lepas Kunci', 'Self-Drive Car Rental')" @submit="sendBooking" />

    <!-- Answer-First Quick Facts (AIO / GEO Extractable Summary) -->
    <section aria-labelledby="ringkasan-sewa" class="pt-8 lg:pt-12">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-brand-200/80 bg-brand-50/45 p-5 sm:p-6">
          <p id="ringkasan-sewa" class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-800">
            {{ t('Ringkasan Layanan Sewa Mobil Malang', 'Quick Facts: Malang Car Rental') }}
          </p>
          <dl class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div class="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <dt class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {{ t('Tarif Mulai', 'Starting Rate') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                {{ t('Mulai 300 ribuan (Call / WA)', 'From IDR 300k range (Call / WA)') }}
              </dd>
            </div>
            <div class="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <dt class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {{ t('Sistem Sewa', 'Rental Modes') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                {{ t('Lepas Kunci (S&K) & Driver', 'Self-Drive (T&C) & Chauffeur') }}
              </dd>
            </div>
            <div class="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <dt class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {{ t('Pilihan Armada', 'Available Fleet') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                {{ t('Brio, Ayla, Avanza, Innova, Hiace, Elf', 'Brio, Ayla, Avanza, Innova, Hiace, Elf') }}
              </dd>
            </div>
            <div class="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <dt class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {{ t('Lokasi Pool', 'Pool Address') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                Jl. Cokroaminoto No.43, Klojen, Malang
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <FleetSection :fleets="fleets" />

    <section class="border-y border-slate-200/70 bg-white py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Paket & Harga', 'Rental Options & Rates') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {{ t('Mulai 300 ribuan, detail harga langsung Call / WhatsApp', 'From IDR 300k range — inquire via Call or WhatsApp') }}
          </h2>
          <p class="mt-2.5 text-sm leading-6 text-slate-600 sm:text-base">
            {{
              t(
                'Tarif menyesuaikan jenis unit (Brio, Ayla, Avanza, Innova, Hiace, Elf), opsi lepas kunci/driver, dan durasi sewa.',
                'Pricing adapts to your chosen vehicle (Brio, Ayla, Avanza, Innova, Hiace, Elf), self-drive/chauffeur option, and rental duration.',
              )
            }}
          </p>
        </div>

        <div class="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
          <div
            v-for="plan in pricing"
            :key="plan.name"
            class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#fffdf7] p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft sm:p-6"
          >
            <div>
              <span class="inline-block rounded-xl bg-brand-100 px-3 py-1 text-xs font-extrabold text-brand-800">{{ plan.tag }}</span>
              <h3 class="mt-3 text-lg font-black text-slate-950">{{ plan.name }}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-600">{{ plan.desc }}</p>
              <div class="mt-4 border-t border-slate-200/70 pt-3.5">
                <p class="text-xs font-bold uppercase tracking-wide text-slate-500">{{ t('Estimasi Harga', 'Starting Rate') }}</p>
                <p class="mt-0.5 text-lg font-black text-brand-800">{{ plan.price }}</p>
                <p class="mt-0.5 text-xs text-slate-600">{{ plan.note }}</p>
              </div>
            </div>
            <div class="mt-5 grid grid-cols-2 gap-2">
              <a
                :href="waPlan(plan.name)"
                target="_blank"
                rel="noopener"
                class="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-3 py-2.5 text-xs font-black text-ink-900 transition hover:bg-ink-900 hover:text-white"
              >
                <font-awesome-icon :icon="faWhatsapp" />
                <span>Chat WA</span>
              </a>
              <a
                href="tel:+6281805093192"
                class="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-black text-slate-900 transition hover:bg-slate-100"
              >
                <font-awesome-icon :icon="faPhone" />
                <span>Call Admin</span>
              </a>
            </div>
          </div>
        </div>

        <div class="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <p class="text-sm font-black text-amber-950">
            {{ t('Catatan Sewa Mobil Lepas Kunci & Dengan Driver', 'Self-Drive & Chauffeur Rental Notes') }}
          </p>
          <p class="mt-2 text-sm leading-6 text-amber-900">
            <template v-if="!isEn">
              Layanan <strong>lepas kunci</strong> berlaku untuk unit tertentu (seperti Brio, Ayla, Agya, Avanza, Mobilio, Innova) dengan verifikasi dokumen (e-KTP, SIM A aktif, &amp; kelengkapan identitas lainnya). Untuk unit besar seperti Hiace, Elf, Pajero/Fortuner, dan Alphard disewakan lengkap dengan driver profesional. Hubungi admin via Call/WhatsApp untuk cek ketersediaan unit hari ini.
            </template>
            <template v-else>
              <strong>Self-drive</strong> rental applies to city cars &amp; MPVs (Brio, Ayla, Avanza, Mobilio, Innova) subject to passport/ID &amp; driving license verification. Larger VIP/group vehicles (Hiace, Elf, Pajero/Fortuner, Alphard) include a professional driver. Call or WhatsApp our admin to check live availability.
            </template>
          </p>
        </div>
      </div>
    </section>

    <OfficePoolMapSection :wa-href="waHref" />

    <StepsSection />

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

    <section class="py-8">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Rute Travel & Paket Wisata Populer', 'Popular Travel Routes & Tours') }}
          </p>
          <div class="mt-3.5 flex flex-wrap gap-2">
            <router-link to="/travel-malang-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              Travel Malang Juanda
            </router-link>
            <router-link to="/travel-juanda-malang/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              Travel Juanda Malang
            </router-link>
            <router-link to="/travel-batu-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              Travel Batu Juanda
            </router-link>
            <router-link to="/travel-malang-surabaya/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              Travel Malang Surabaya
            </router-link>
            <router-link to="/blog/tips-memilih-armada-sewa-mobil-hiace-elf-malang-untuk-rombongan/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              {{ t('Panduan Pilih Innova, Hiace & Elf', 'Fleet Guide: Innova, Hiace & Elf') }}
            </router-link>
            <router-link to="/blog/travel-reguler-vs-carter-drop-malang-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              {{ t('Travel Reguler vs Carter Drop', 'Regular Shuttle vs Private Charter') }}
            </router-link>
            <router-link to="/blog/panduan-transportasi-dari-stasiun-malang-kota-baru-ke-batu-bromo/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              {{ t('Dari Stasiun Malang ke Batu & Bromo', 'From Malang Station to Batu & Bromo') }}
            </router-link>
            <router-link to="/blog/syarat-sewa-mobil-lepas-kunci-malang-untuk-wisatawan-luar-kota/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              {{ t('Syarat Lepas Kunci Luar Kota', 'Self-Drive ID Requirements') }}
            </router-link>
            <router-link to="/blog/sewa-mobil-wisuda-lamaran-rombongan-di-malang-innova-hiace-alphard/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              {{ t('Sewa Mobil Wisuda & Lamaran', 'Graduation & Wedding Car Guide') }}
            </router-link>
            <router-link to="/blog/" class="rounded-xl bg-ink-900 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-brand-600">
              {{ t('Semua Panduan Blog', 'All Travel Guides') }}
            </router-link>
            <router-link to="/paket-wisata/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">
              {{ t('Semua Paket Wisata', 'All Tour Packages') }}
            </router-link>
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

    <section class="pb-12 pt-4 lg:pb-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 p-6 text-ink-900 shadow-soft sm:p-10">
          <div class="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 class="text-xl font-black tracking-tight sm:text-3xl">
                {{ t('Butuh sewa mobil di Malang hari ini?', 'Need a rental car in Malang today?') }}
              </h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-ink-900/90 sm:text-base">
                {{
                  t(
                    'Mulai 300 ribuan! Langsung Call atau WhatsApp admin untuk cek unit Brio, Ayla, Avanza, Innova, Hiace, maupun Elf yang ready.',
                    'Rates starting in the IDR 300k range! Call or WhatsApp us now to check available Brio, Ayla, Avanza, Innova, Hiace, or Elf units.',
                  )
                }}
              </p>
            </div>
            <div class="flex flex-col gap-2.5 sm:flex-row">
              <a
                :href="waHref"
                target="_blank"
                rel="noopener"
                class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 py-3 text-sm font-black text-white transition hover:bg-white hover:text-ink-900"
              >
                <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
                Chat WhatsApp
              </a>
              <a
                href="tel:+6281805093192"
                class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-ink-900/30 bg-white/85 px-6 py-3 text-sm font-black text-ink-900 transition hover:bg-white"
              >
                <font-awesome-icon :icon="faPhone" />
                {{ t('Telepon Admin', 'Call Admin') }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

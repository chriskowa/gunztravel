<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faCarSide,
  faCity,
  faCloudSun,
  faCompass,
  faFireFlameCurved,
  faMotorcycle,
  faMountain,
  faMosque,
  faPlaneDeparture,
  faTree,
  faUmbrellaBeach,
  faVanShuttle,
  faWater,
} from '@fortawesome/free-solid-svg-icons'
import { fleets } from '../data/fleets'
import { useLang } from '../composables/useLang'
import AreaSection from '../sections/AreaSection.vue'
import FaqSection from '../sections/FaqSection.vue'
import FinalCtaSection from '../sections/FinalCtaSection.vue'
import FleetSection from '../sections/FleetSection.vue'
import HeroSection from '../sections/HeroSection.vue'
import PriceSection from '../sections/PriceSection.vue'
import QuickBookingSection from '../sections/QuickBookingSection.vue'
import ServicesSection from '../sections/ServicesSection.vue'
import StepsSection from '../sections/StepsSection.vue'
import ToursSection from '../sections/ToursSection.vue'

const { isEn, t } = useLang()
const phone = '6281805093192'

const waHref = computed(() => {
  const text = isEn.value
    ? 'Hello Gunz Travel, I would like to ask about schedules, rates, and available cars/tours.'
    : 'Halo Gunz Travel, saya ingin menanyakan jadwal, tarif, dan ketersediaan armada.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function sendBooking(booking) {
  const carLine =
    booking.car && booking.car !== 'Belum memilih'
      ? isEn.value
        ? `- Vehicle: ${booking.car}`
        : `- Armada: ${booking.car}`
      : null
  const flightTimeLine = booking.flightTime
    ? `- ${booking.flightTimeLabel || (isEn.value ? 'Flight Departure Time' : 'Jam Keberangkatan Pesawat')}: ${booking.flightTime} WIB`
    : null
  const lines = isEn.value
    ? [
        'Hello Gunz Travel, I would like to book:',
        `- Service: ${booking.service}`,
        carLine,
        `- Pickup: ${booking.pickup || 'Not specified yet'}`,
        `- Destination: ${booking.destination || 'Not specified yet'}`,
        `- Date: ${booking.date || 'Flexible'}`,
        flightTimeLine,
        `- Passengers: ${booking.passengers || '-'} pax`,
      ].filter(Boolean)
    : [
        'Halo Gunz Travel, saya ingin booking:',
        `- Layanan: ${booking.service}`,
        carLine,
        `- Jemput: ${booking.pickup || 'Belum diisi'}`,
        `- Tujuan: ${booking.destination || 'Belum diisi'}`,
        `- Tanggal: ${booking.date || 'Belum diisi'}`,
        flightTimeLine,
        `- Penumpang: ${booking.passengers || '-'} orang`,
      ].filter(Boolean)
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`
  window.open(url, '_blank', 'noopener')
}

const services = computed(() => [
  {
    icon: faPlaneDeparture,
    tier: t('Bandara Juanda', 'Juanda Airport'),
    primary: true,
    title: t('Travel Malang Juanda 24 Jam', 'Malang – Juanda Airport 24h'),
    desc: t('Dijemput di rumah, hotel, atau stasiun via tol menyesuaikan jam takeoff dan landing pesawat Anda.', 'Direct airport shuttle via toll road synced to your flight schedule.'),
    cta: t('Cek jadwal bandara', 'Airport schedule'),
    url: '/travel-malang-juanda/',
  },
  {
    icon: faCity,
    tier: t('Antar Kota', 'Intercity'),
    primary: true,
    title: t('Travel Malang Surabaya', 'Malang – Surabaya Shuttle'),
    desc: t('Antar jemput pintu ke pintu via tol ke Surabaya Kota, Stasiun Gubeng, dan Pasar Turi mulai Rp150.000.', 'Daily intercity direct shuttle for work, train stations, or business.'),
    cta: t('Lihat rute Surabaya', 'Surabaya route'),
    url: '/travel-malang-surabaya/',
  },
  {
    icon: faCarSide,
    tier: t('Lepas Kunci / Driver', 'Self-Drive / Driver'),
    primary: false,
    title: t('Sewa Mobil Malang', 'Malang Car Rental'),
    desc: t('Brio dan Ayla mulai 300 ribuan (lepas kunci) hingga Avanza, Innova, dan Alphard dengan driver.', 'Brio & Ayla self-drive from IDR 300k range, plus Avanza, Innova & Alphard with driver.'),
    cta: t('Pilih armada', 'View fleet'),
    url: '/sewa-mobil-malang/',
  },
  {
    icon: faVanShuttle,
    tier: t('10–18 Kursi', '10–18 Seats'),
    primary: false,
    title: t('Hiace & Elf Rombongan', 'Hiace & Elf Group Vans'),
    desc: t('Hiace Commuter/Premio (10–14 kursi) dan Elf Long (14–18 kursi) lengkap dengan driver untuk rombongan.', '10–18 seat vans with experienced driver for family trips and company outings.'),
    cta: t('Lihat kapasitas', 'View capacity'),
    url: '/sewa-hiace-malang/',
  },
])

const featuredTours = computed(() => [
  {
    icon: faMountain,
    tag: t('Paling Banyak Dipesan', 'Most Booked'),
    title: t('Paket Wisata Bromo', 'Mount Bromo Sunrise Tour'),
    desc: t('Open trip dan private jeep Bromo dari Malang atau Surabaya. Penanjakan, Kawah, Pasir Berbisik, dan Savana.', 'Private or shared 4x4 Jeep tour from Malang/Surabaya: Sunrise viewpoint, Crater & Savana.'),
    priceFrom: t('Mulai Rp250.000/org', 'From IDR 250k/pax'),
    image: '/bromo.webp',
    url: '/paket-wisata-bromo/',
  },
  {
    icon: faCloudSun,
    tag: 'Sunrise View',
    title: t('Paket Wisata B29 Lumajang', 'B29 Peak Lumajang'),
    desc: t('Puncak B29 Argosari (2.900 mdpl) di atas hamparan awan, berangkat nyaman dari Malang lewat jalur Tumpang.', 'Breathtaking 2,900m ridge above the clouds overlooking Bromo caldera via Tumpang.'),
    priceFrom: t('Mulai Rp1.500.000/grup', 'From IDR 1.5M/group'),
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Argosari_negeri_di_atas_awan.jpg/1280px-Argosari_negeri_di_atas_awan.jpg',
    url: '/paket-wisata-b29-lumajang/',
  },
  {
    icon: faWater,
    tag: t('Air Terjun Ikonik', 'Iconic Waterfall'),
    title: t('Paket Wisata Tumpak Sewu', 'Tumpak Sewu Waterfall'),
    desc: t('Panorama Viewpoint, trekking dasar lembah air terjun, Telaga Biru, dan Goa Tetes dalam satu hari.', 'Panorama viewpoint, valley trek, Blue Lagoon & Tetes Cave guided day trip.'),
    priceFrom: t('Mulai Rp850.000/grup', 'From IDR 850k/group'),
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Tumpak_sewu_waterfall.jpg/1280px-Tumpak_sewu_waterfall.jpg',
    url: '/paket-wisata-tumpak-sewu/',
  },
])

const moreTours = computed(() => [
  {
    icon: faMotorcycle,
    title: t('Fun Trail Savana Bromo', 'Fun Trail Bromo Savana'),
    shortNote: t('Motor trail CRF/KLX · Savana & Jemplang', 'Trail bike adventure · Savana & Jemplang'),
    url: '/paket-fun-trail-savana-bromo/',
  },
  {
    icon: faFireFlameCurved,
    title: t('Paket Wisata Kawah Ijen', 'Ijen Crater Blue Fire'),
    shortNote: t('Blue Fire Midnight · Berangkat Malang/SBY', 'Midnight Blue Fire · From Malang/SBY'),
    url: '/paket-wisata-kawah-ijen/',
  },
  {
    icon: faCompass,
    title: t('Tour Bromo - Tumpak Sewu - Ijen', '3D2N East Java Combo'),
    shortNote: t('Paket 3H2M lengkap untuk lokal & mancanegara', 'Complete 3D2N for local & foreign guests'),
    url: '/paket-wisata-bromo-tumpak-sewu-ijen/',
  },
  {
    icon: faUmbrellaBeach,
    title: t('Wisata Pantai Selatan Malang', 'Malang South Beaches'),
    shortNote: t('Balekambang, Teluk Asmara & Goa Cina', 'Balekambang, Teluk Asmara & Goa Cina'),
    url: '/paket-wisata-pantai-selatan-malang/',
  },
  {
    icon: faUmbrellaBeach,
    title: t('Travel & Wisata Tanjung Penyu', 'Tanjung Penyu Beach'),
    shortNote: t('Pantai pasir putih Sitiarjo via JLS Malang Selatan', 'White-sand JLS beach in South Malang'),
    url: '/paket-wisata-tanjung-penyu/',
  },
  {
    icon: faTree,
    title: t('Paket Wisata Ranu Regulo', 'Ranu Regulo Lake'),
    shortNote: t('Kabut pagi & danau asri kaki Gunung Semeru', 'Misty alpine lake at Mount Semeru foot'),
    url: '/paket-wisata-ranu-regulo/',
  },
  {
    icon: faCity,
    title: t('City Tour Malang Batu', 'Malang & Batu City Tour'),
    shortNote: t('Jatim Park, Museum Angkut & Coban Rondo', 'Jatim Park, Museum Angkut & Coban Rondo'),
    url: '/city-tour-malang-batu/',
  },
  {
    icon: faMosque,
    title: t('Wisata Religi & Ziarah Wali', 'Wali Songo Pilgrimage'),
    shortNote: t('Rombongan Hiace & Elf · Ziarah Jawa Timur', 'Group Hiace & Elf · East Java pilgrimage'),
    url: '/wisata-religi-malang/',
  },
])

const prices = computed(() => [
  { name: t('Travel Malang Juanda', 'Malang – Juanda Airport'), price: t('Rp150.000/orang', 'IDR 150k / seat'), best: t('Penumpang bandara', 'Airport shuttle'), url: '/travel-malang-juanda/' },
  { name: t('Travel Malang Surabaya', 'Malang – Surabaya City'), price: t('Rp150.000/orang', 'IDR 150k / seat'), best: t('Perjalanan reguler', 'Daily door-to-door'), url: '/travel-malang-surabaya/' },
  { name: t('Sewa Mobil Lepas Kunci (Brio / Ayla)', 'Self-Drive City Car (Brio / Ayla)'), price: t('Mulai 300 ribuan', 'From IDR 300k range'), best: t('Call / WA untuk detail', 'Call / WA for quote'), url: '/sewa-brio-ayla-malang/' },
  { name: t('Sewa Innova / Hiace / Elf Long', 'Innova / Hiace / Elf Charter'), price: t('Hubungi Call / WA', 'Inquire via Call / WA'), best: t('Keluarga & rombongan', 'Family & group van'), url: '/sewa-mobil-malang/' },
  { name: t('Open Trip Bromo Sunrise', 'Open Trip Bromo Sunrise'), price: t('Mulai Rp250.000/orang', 'From IDR 250k / pax'), best: t('Wisata Bromo', 'Shared Jeep sunrise'), url: '/paket-wisata-bromo/' },
  { name: t('Private Trip Tumpak Sewu', 'Private Tumpak Sewu Tour'), price: t('Mulai Rp850.000/grup', 'From IDR 850k / group'), best: t('Air terjun & Goa Tetes', 'Waterfall & cave trek'), url: '/paket-wisata-tumpak-sewu/' },
  { name: t('Private Trip Puncak B29', 'Private B29 Peak Tour'), price: t('Mulai Rp1.500.000/grup', 'From IDR 1.5M / group'), best: t('Negeri di Atas Awan', '2,900m viewpoint'), url: '/paket-wisata-b29-lumajang/' },
])

const areas = computed(() =>
  isEn.value
    ? ['Malang City', 'Batu City', 'Juanda Airport', 'Surabaya City', 'Mount Bromo', 'B29 Peak', 'Tumpak Sewu', 'Ijen Crater', 'Bali Ferry Port', 'Yogyakarta']
    : ['Kota Malang', 'Kota Batu', 'Bandara Juanda', 'Surabaya', 'Gunung Bromo', 'Puncak B29', 'Tumpak Sewu', 'Kawah Ijen', 'Pelabuhan Ketapang', 'Yogyakarta'],
)

const faqs = computed(() =>
  isEn.value
    ? [
        { q: 'Does Gunz Travel offer 24-hour Malang – Juanda Airport transfers?', a: 'Yes. We adjust pickup timing to match your flight departure or arrival at Juanda Terminal 1 & 2, 24/7 by reservation.' },
        { q: 'Is self-drive car rental available in Malang?', a: 'Yes! City cars (Honda Brio, Daihatsu Ayla) and family MPVs (Avanza, Innova) are available self-drive (subject to verification) or with driver. Self-drive rates start in the IDR 300k range — call or WhatsApp us for the latest daily quote.' },
        { q: 'Can international travelers book private tours to Bromo, Tumpak Sewu, Ijen & Bali?', a: 'Yes. We provide private car + Jeep transfers with English-friendly drivers for couples, solo travelers, and groups starting from Surabaya Airport/Hotels, Malang, or drop-off to Bali ferry / Ketapang.' },
        { q: 'How do I book?', a: 'Use the Quick Booking form above or tap Chat WhatsApp. Share your travel date, pickup point, destination, and group size so our admin can reply with exact rates.' },
      ]
    : [
        { q: 'Apakah Gunz Travel melayani travel Malang Juanda 24 jam?', a: 'Ya. Penjemputan menyesuaikan jam penerbangan Anda, langsung dijemput dari rumah, hotel, atau stasiun 24 jam by reservation.' },
        { q: 'Apakah tersedia sewa mobil lepas kunci di Malang?', a: 'Ya, tersedia Honda Brio, Daihatsu Ayla, Avanza, dan Innova untuk sewa lepas kunci (S&K verifikasi KTP/SIM berlaku) maupun dengan driver. Tarif mulai 300 ribuan, silakan langsung Call atau WhatsApp untuk detail.' },
        { q: 'Apakah bisa pesan paket wisata Bromo, B29, Tumpak Sewu, dan Kawah Ijen sekaligus?', a: 'Bisa. Tersedia paket one-day maupun kombinasi 2H1M–3H2M dengan driver berpengalaman, pilihan antar-jemput Malang atau Surabaya, hingga drop Pelabuhan Ketapang / Bali.' },
        { q: 'Bagaimana cara pemesanan paling cepat?', a: 'Isi form cek ketersediaan di atas atau klik tombol WhatsApp. Kirim tanggal, titik jemput, tujuan, dan jumlah penumpang agar admin segera mengonfirmasi jadwal & tarif.' },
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

onMounted(() => {
  setJsonLd('ld-faq-home', {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.value.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  })

  setJsonLd('ld-breadcrumb-home', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${baseUrl}/#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl + '/' },
    ],
  })

  setJsonLd('ld-service-home', {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Travel, Rental Mobil & Paket Wisata Jawa Timur',
    provider: { '@id': 'https://gunztravel.com/#organization' },
    mainEntityOfPage: { '@id': 'https://gunztravel.com/#website' },
    areaServed: [
      { '@type': 'City', name: 'Malang' },
      { '@type': 'City', name: 'Surabaya' },
      { '@type': 'Place', name: 'Bandara Juanda' },
      { '@type': 'Place', name: 'Gunung Bromo' },
      { '@type': 'Place', name: 'Puncak B29 Lumajang' },
      { '@type': 'Place', name: 'Air Terjun Tumpak Sewu' },
      { '@type': 'Place', name: 'Kawah Ijen Banyuwangi' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Travel, Sewa Mobil & Paket Wisata Jawa Timur',
      itemListElement: [
        { '@type': 'OfferCatalog', name: 'Travel Malang Juanda 24 Jam', itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Travel Malang Juanda', description: 'Antar jemput langsung dari rumah, hotel, atau stasiun Malang ke Bandara Juanda 24 jam via tol' } }] },
        { '@type': 'OfferCatalog', name: 'Travel Malang Surabaya', itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Travel Malang Surabaya', description: 'Travel Malang Surabaya jemput langsung di alamat mulai Rp150.000 via tol' } }] },
        { '@type': 'OfferCatalog', name: 'Sewa Mobil Malang', itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sewa Mobil Malang', description: 'Rental mobil Malang lepas kunci & dengan driver: Brio, Ayla, Avanza, Innova, Alphard, Hiace, Elf' } }] },
        { '@type': 'OfferCatalog', name: 'Paket Wisata Bromo, B29, Tumpak Sewu & Kawah Ijen', itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'East Java Tour Package', description: 'Paket wisata Bromo, Puncak B29 Lumajang, Tumpak Sewu, Kawah Ijen Blue Fire, Pantai Selatan Malang, dan Ranu Regulo' } }] },
      ],
    },
  })
})

onUnmounted(() => {
  document.getElementById('ld-faq-home')?.remove()
  document.getElementById('ld-breadcrumb-home')?.remove()
  document.getElementById('ld-service-home')?.remove()
})
</script>

<template>
  <main id="home" class="overflow-x-hidden">
    <HeroSection :wa-href="waHref" />
    <QuickBookingSection @submit="sendBooking" />
    <ServicesSection :services="services" />
    <ToursSection :featured-tours="featuredTours" :more-tours="moreTours" />
    <FleetSection :fleets="fleets" />
    <PriceSection :prices="prices" :wa-href="waHref" />
    <AreaSection :areas="areas" />
    <StepsSection />

    <!-- Helpful Customer Decision Guide & Verified Google Maps Reviews -->
    <section class="py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-8 lg:p-10">
          <div class="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-8">
            <div>
              <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
                {{ t('Panduan Memilih Layanan', 'Which Service Fits Your Trip?') }}
              </p>
              <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
                {{ t('Pilih sesuai jumlah penumpang & jadwal Anda', 'Pick the best option for your group size & timing') }}
              </h2>
              <dl class="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <dt class="font-black text-slate-950">
                    {{ t('1. Berangkat 1–2 orang ke Bandara Juanda atau Surabaya?', '1. Traveling with 1–2 people to Juanda Airport or Surabaya?') }}
                  </dt>
                  <dd class="mt-1">
                    {{
                      t(
                        'Pilih Travel Reguler mulai Rp150.000/kursi. Dijemput langsung di rumah atau hotel tanpa perlu ganti kendaraan di terminal.',
                        'Book our Shared Shuttle from IDR 150k/seat with direct pickup from your hotel or home.',
                      )
                    }}
                    <span class="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold">
                      <router-link to="/travel-malang-juanda/" class="text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-ink-900">Malang → Juanda</router-link>
                      <router-link to="/travel-juanda-malang/" class="text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-ink-900">Juanda → Malang</router-link>
                      <router-link to="/travel-batu-juanda/" class="text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-ink-900">Batu → Juanda</router-link>
                    </span>
                  </dd>
                </div>
                <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <dt class="font-black text-slate-950">
                    {{ t('2. Rombongan 3–6 orang, banyak koper, atau jam terbang mepet?', '2. Group of 3–6, heavy luggage, or tight flight schedule?') }}
                  </dt>
                  <dd class="mt-1">
                    {{
                      t(
                        'Lebih efisien memakai Carter Drop Private (1 mobil khusus tanpa gabung penumpang lain) sehingga jam berangkat mengikuti jadwal Anda.',
                        'Private Car Charter gives you one dedicated vehicle with zero extra stops and departure timing set around your flight.',
                      )
                    }}
                    <span class="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold">
                      <router-link to="/blog/travel-reguler-vs-carter-drop-malang-juanda/" class="text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-ink-900">
                        {{ t('Bandingkan Reguler vs Carter', 'Compare Regular vs Private') }}
                      </router-link>
                      <router-link to="/blog/aturan-bagasi-travel-malang-juanda-koper-banyak/" class="text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-ink-900">
                        {{ t('Info Bagasi Koper', 'Luggage Rules') }}
                      </router-link>
                    </span>
                  </dd>
                </div>
                <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <dt class="font-black text-slate-950">
                    {{ t('3. Mobilitas harian di Malang–Batu atau wisata Jawa Timur?', '3. Flexible day trips in Malang–Batu or East Java tours?') }}
                  </dt>
                  <dd class="mt-1">
                    {{
                      t(
                        'Tersedia Sewa Mobil Lepas Kunci (Brio/Ayla/Avanza mulai 300 ribuan, S&K berlaku) atau sewa mobil plus driver untuk rute wisata.',
                        'Choose Self-Drive (Brio/Ayla/Avanza from IDR 300k range, T&C apply) or a chauffeur-driven car for Bromo, Tumpak Sewu & Ijen.',
                      )
                    }}
                    <span class="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold">
                      <router-link to="/sewa-mobil-malang/" class="text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-ink-900">
                        {{ t('Lihat Daftar Armada', 'View Fleet Options') }}
                      </router-link>
                      <router-link to="/blog/" class="text-brand-800 underline decoration-brand-300 underline-offset-2 hover:text-ink-900">
                        {{ t('Baca Panduan Perjalanan', 'Read Travel Guides') }}
                      </router-link>
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <div class="rounded-2xl border border-brand-100 bg-brand-50/45 p-5 sm:p-6">
              <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">
                {{ t('Lokasi Pool & Ulasan', 'Pool Location & Reviews') }}
              </p>
              <h3 class="mt-1.5 text-base font-black text-slate-950 sm:text-lg">
                {{ t('Ulasan Penumpang & Lokasi Pool di Google Maps', 'Guest Reviews & Office Pin on Google Maps') }}
              </h3>
              <p class="mt-2 text-sm leading-6 text-slate-600">
                {{
                  t(
                    'Lihat ulasan penumpang terdahulu, foto armada, serta titik pool kami di Jl. Cokroaminoto No.43, Klojen, Malang.',
                    'Check passenger reviews, fleet photos, and our Malang office location (Jl. Cokroaminoto No.43, Klojen) on Google Maps.',
                  )
                }}
              </p>

              <div class="mt-4 flex flex-col gap-2.5">
                <a
                  href="https://share.google/XVfAGbT1kTYnMESGD"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-900 transition hover:border-brand-700 hover:text-brand-800"
                >
                  {{ t('Buka Profil Google Maps', 'Open Google Maps Profile') }}
                </a>
                <router-link
                  to="/tentang-kami/"
                  class="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-xs font-extrabold text-slate-700 transition hover:border-brand-300 hover:text-brand-800"
                >
                  {{ t('Baca Profil Usaha, Kebijakan Booking & Privasi', 'About Gunz Travel, Booking & Privacy Policy') }}
                </router-link>
                <router-link
                  to="/contact/"
                  class="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-xs font-extrabold text-slate-700 transition hover:border-brand-300 hover:text-brand-800"
                >
                  {{ t('Kontak Resmi, Alamat Pool & Jam Layanan', 'Contact, Office Address & Operating Hours') }}
                </router-link>
                <a
                  :href="waHref"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white"
                >
                  <font-awesome-icon :icon="faWhatsapp" />
                  {{ t('Tanya Jadwal & Tarif via WhatsApp', 'Ask Schedule & Rates on WhatsApp') }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <FaqSection :faqs="faqs" />
    <FinalCtaSection :wa-href="waHref" />
  </main>
</template>

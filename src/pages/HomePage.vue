<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faCarSide,
  faCity,
  faCloudSun,
  faComments,
  faCompass,
  faFireFlameCurved,
  faLocationDot,
  faMountain,
  faMosque,
  faPlaneDeparture,
  faTree,
  faUmbrellaBeach,
  faUserTie,
  faVanShuttle,
  faWater,
} from '@fortawesome/free-solid-svg-icons'
import { fleets } from '../data/fleets'
import AreaSection from '../sections/AreaSection.vue'
import BenefitsSection from '../sections/BenefitsSection.vue'
import FaqSection from '../sections/FaqSection.vue'
import FinalCtaSection from '../sections/FinalCtaSection.vue'
import FleetSection from '../sections/FleetSection.vue'
import HeroSection from '../sections/HeroSection.vue'
import PriceSection from '../sections/PriceSection.vue'
import QuickBookingSection from '../sections/QuickBookingSection.vue'
import ServicesSection from '../sections/ServicesSection.vue'
import StepsSection from '../sections/StepsSection.vue'
import ToursSection from '../sections/ToursSection.vue'

const phone = '6281805093192'

const waHref = computed(() => {
  const text = 'Halo Gunz Travel, saya ingin bertanya tentang layanan travel, sewa mobil, atau paket wisata.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function sendBooking(booking) {
  const message = [
    'Halo Gunz Travel, saya ingin cek harga.',
    `Layanan: ${booking.service}`,
    `Armada: ${booking.car}`,
    `Tanggal: ${booking.date || '-'}`,
    `Jumlah penumpang: ${booking.passengers || '-'}`,
    `Tujuan: ${booking.destination || '-'}`,
    'Titik jemput: ',
    'Jam jemput: ',
  ].join('\n')

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
}

const services = [
  {
    icon: faPlaneDeparture,
    title: 'Travel Malang Juanda 24 Jam',
    desc: 'Antar jemput Malang, Batu, dan sekitar menuju Bandara Juanda Surabaya. Layanan 24 jam door to door.',
    url: '/travel-malang-juanda/',
  },
  {
    icon: faCity,
    title: 'Travel Malang Surabaya',
    desc: 'Travel Malang Surabaya door to door mulai Rp150.000/orang. Jemput rumah, hotel, atau stasiun.',
    url: '/travel-malang-surabaya/',
  },
  {
    icon: faCarSide,
    title: 'Sewa Mobil Malang',
    desc: 'Sewa mobil Malang dengan driver untuk dinas, keluarga, luar kota, hotel, dan stasiun.',
    url: '/sewa-mobil-malang/',
  },
  {
    icon: faVanShuttle,
    title: 'Hiace dan Elf Rombongan',
    desc: 'Sewa Hiace Commuter, Hiace Premio, dan Elf Long untuk rombongan 10 sampai 18 seat.',
    url: '/sewa-hiace-malang/',
  },
]

const featuredTours = [
  {
    icon: faMountain,
    tag: 'Favorit Bule & Lokal',
    title: 'Paket Wisata Bromo',
    desc: 'Open trip & private Mount Bromo Sunrise Tour dari Malang atau Surabaya. Jeep 4WD Penanjakan, Kawah, dan Savana.',
    priceFrom: 'Mulai Rp250.000/org',
    image: '/bromo.webp',
    url: '/paket-wisata-bromo/',
  },
  {
    icon: faCloudSun,
    tag: 'Negeri di Atas Awan',
    title: 'Paket Wisata B29 Lumajang',
    desc: 'Trip sunrise Puncak B29 Argosari (2.900 mdpl) dengan panorama lautan awan, Kaldera Bromo, dan puncak Semeru.',
    priceFrom: 'Mulai Rp1.500.000/grup',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Argosari_negeri_di_atas_awan.jpg/1280px-Argosari_negeri_di_atas_awan.jpg',
    url: '/paket-wisata-b29-lumajang/',
  },
  {
    icon: faWater,
    tag: 'Top Destinasi Bule',
    title: 'Paket Wisata Tumpak Sewu',
    desc: 'Tumpak Sewu Waterfall Tour dari Malang & Surabaya: Panorama Viewpoint, dasar lembah, Telaga Biru, dan Goa Tetes.',
    priceFrom: 'Mulai Rp850.000/grup',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Tumpak_sewu_waterfall.jpg/1280px-Tumpak_sewu_waterfall.jpg',
    url: '/paket-wisata-tumpak-sewu/',
  },
]

const moreTours = [
  {
    icon: faFireFlameCurved,
    title: 'Paket Wisata Kawah Ijen',
    shortNote: 'Blue Fire & drop Pelabuhan Ketapang (Bali)',
    url: '/paket-wisata-kawah-ijen/',
  },
  {
    icon: faCompass,
    title: 'Tour Bromo - Tumpak Sewu - Ijen',
    shortNote: 'East Java Overland 3D2N & 4D3N',
    url: '/paket-wisata-bromo-tumpak-sewu-ijen/',
  },
  {
    icon: faUmbrellaBeach,
    title: 'Wisata Pantai Selatan Malang',
    shortNote: 'Tiga Warna, Teluk Asmara, Balekambang',
    url: '/paket-wisata-pantai-selatan-malang/',
  },
  {
    icon: faTree,
    title: 'Paket Wisata Ranu Regulo',
    shortNote: 'Day trip & camping kaki Semeru TNBTS',
    url: '/paket-wisata-ranu-regulo/',
  },
  {
    icon: faCity,
    title: 'City Tour Malang Batu',
    shortNote: 'Jatim Park, Museum Angkut, Jodipan',
    url: '/city-tour-malang-batu/',
  },
  {
    icon: faMosque,
    title: 'Wisata Religi & Ziarah Wali',
    shortNote: 'Masjid Tiban, Gus Dur & Wali Songo',
    url: '/wisata-religi-malang/',
  },
]

const prices = [
  { name: 'Travel Malang Juanda', price: 'Rp150.000/orang', best: 'Penumpang bandara', url: '/travel-malang-juanda/' },
  { name: 'Travel Malang Surabaya', price: 'Rp150.000/orang', best: 'Perjalanan reguler', url: '/travel-malang-surabaya/' },
  { name: 'Sewa Avanza / Innova', price: 'Hubungi admin', best: 'Keluarga & dinas', url: '/sewa-mobil-malang/' },
  { name: 'Sewa Hiace / Elf Long', price: 'Hubungi admin', best: 'Rombongan 10-18 seat', url: '/sewa-hiace-malang/' },
  { name: 'Open Trip Bromo Sunrise', price: 'Mulai Rp250.000/orang', best: 'Wisata Bromo', url: '/paket-wisata-bromo/' },
  { name: 'Private Trip Tumpak Sewu', price: 'Mulai Rp850.000/grup', best: 'Air terjun & Goa Tetes', url: '/paket-wisata-tumpak-sewu/' },
  { name: 'Private Trip Puncak B29', price: 'Mulai Rp1.500.000/grup', best: 'Negeri di Atas Awan', url: '/paket-wisata-b29-lumajang/' },
]

const areas = [
  'Malang Kota',
  'Batu',
  'Juanda',
  'Surabaya',
  'Gunung Bromo',
  'Puncak B29',
  'Tumpak Sewu',
  'Kawah Ijen',
  'Ranu Regulo',
  'Pantai Selatan',
  'Banyuwangi',
  'Bali',
  'Jogja',
]

const benefits = [
  { icon: faLocationDot, title: 'Jemput Antar Fleksibel', desc: 'Penjemputan di rumah, hotel, stasiun, maupun Bandara Juanda Surabaya.' },
  { icon: faVanShuttle, title: 'Armada Lengkap', desc: 'Tersedia city car, MPV, SUV, unit premium, Hiace, dan Elf Long.' },
  { icon: faUserTie, title: 'Driver Berpengalaman', desc: 'Driver memahami rute Malang, Juanda, Bromo, B29, Tumpak Sewu, Ijen, dan Bali.' },
  { icon: faComments, title: 'Booking via WhatsApp', desc: 'Cukup kirim tanggal, tujuan, jumlah penumpang, dan titik jemput.' },
]

const faqs = [
  {
    q: 'Apakah travel Malang Juanda tersedia 24 jam?',
    a: 'Ya. Gunz Travel melayani travel Malang Juanda 24 jam, termasuk untuk penerbangan dini hari dan malam. Layanan by reservation, hubungi admin untuk konfirmasi jadwal.',
  },
  {
    q: 'Berapa harga travel Malang Surabaya?',
    a: 'Harga travel Malang Surabaya mulai dari Rp150.000 per orang dengan sistem door to door. Harga final menyesuaikan titik jemput dan tujuan akhir.',
  },
  {
    q: 'Apakah Gunz Travel melayani paket wisata Bromo, B29, Tumpak Sewu, dan Kawah Ijen?',
    a: 'Ya. Tersedia open trip dan private trip ke Gunung Bromo, Puncak B29 Lumajang, Air Terjun Tumpak Sewu, dan Kawah Ijen (termasuk paket kombinasi 3D2N dan opsi drop ke Pelabuhan Ketapang menuju Bali).',
  },
  {
    q: 'Apakah tersedia layanan untuk wisatawan mancanegara (bule)?',
    a: 'Ya. Kami melayani private tour untuk wisatawan asing dengan English-speaking driver, penjemputan dari Bandara Juanda Surabaya atau Malang, serta pengurusan Jeep Bromo dan local guide Tumpak Sewu atau Kawah Ijen.',
  },
  {
    q: 'Apakah Gunz Travel melayani jemput ke rumah atau hotel?',
    a: 'Ya. Penjemputan bisa dilakukan di rumah, hotel, stasiun, bandara, atau titik lain sesuai kesepakatan.',
  },
  {
    q: 'Apakah tersedia armada rombongan untuk wisata atau ziarah?',
    a: 'Ya. Tersedia sewa Hiace Commuter, Hiace Premio, dan Elf Long 14 sampai 18 seat untuk rombongan keluarga, kantor, outing, dan ziarah.',
  },
  {
    q: 'Bagaimana cara booking Gunz Travel?',
    a: 'Hubungi admin melalui WhatsApp dan kirim data perjalanan: tanggal, jam, titik jemput, tujuan, dan jumlah penumpang.',
  },
]

/* ── SEO: FAQ + BreadcrumbList + Service JSON-LD ── */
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
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  })

  setJsonLd('ld-breadcrumb-home', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl + '/' },
    ],
  })

  setJsonLd('ld-service-home', {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Travel, Rental Mobil & Paket Wisata Jawa Timur',
    provider: {
      '@type': 'TravelAgency',
      name: 'Gunz Travel',
      url: baseUrl,
    },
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
        { '@type': 'OfferCatalog', name: 'Travel Malang Juanda 24 Jam', itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Travel Malang Juanda', description: 'Antar jemput Malang ke Bandara Juanda 24 jam door to door' } }] },
        { '@type': 'OfferCatalog', name: 'Travel Malang Surabaya', itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Travel Malang Surabaya', description: 'Travel Malang Surabaya door to door mulai Rp150.000' } }] },
        { '@type': 'OfferCatalog', name: 'Sewa Mobil Malang', itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sewa Mobil Malang dengan Driver', description: 'Rental mobil Malang lengkap: Avanza, Innova, Alphard, Pajero, Hiace, Elf' } }] },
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
  <main id="home">
    <HeroSection :wa-href="waHref" />
    <QuickBookingSection @submit="sendBooking" />
    <ServicesSection :services="services" />
    <ToursSection :featured-tours="featuredTours" :more-tours="moreTours" />
    <FleetSection :fleets="fleets" />
    <PriceSection :prices="prices" :wa-href="waHref" />
    <AreaSection :areas="areas" />
    <BenefitsSection :benefits="benefits" />
    <StepsSection />

    <!-- SEO & Destination Overview Section -->
    <section class="px-4 py-14 lg:px-6 lg:py-20">
      <div class="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
        <div class="grid gap-8 lg:grid-cols-2">
          <div>
            <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Tentang Layanan</p>
            <h2 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              Travel Malang Juanda, Sewa Mobil &amp; Wisata Jawa Timur
            </h2>
            <p class="mt-4 text-sm leading-7 text-slate-600">
              <strong>Gunz Travel</strong> melayani <strong>travel Malang Juanda 24 jam</strong> dan <strong>travel Malang Surabaya</strong>
              dengan sistem door to door mulai Rp150.000/orang. Penjemputan fleksibel di rumah, hotel, stasiun, dan terminal di area Malang dan Batu,
              serta tersedia layanan <strong>sewa mobil Malang dengan driver</strong> (Avanza, Innova Reborn, Alphard, Pajero, Hiace, dan Elf Long).
            </p>
          </div>
          <div>
            <h3 class="text-lg font-black text-slate-950">Paket Wisata Populer untuk Wisatawan Lokal &amp; Mancanegara</h3>
            <p class="mt-3 text-sm leading-7 text-slate-600">
              Selain antar jemput bandara dan sewa kendaraan, kami melayani <strong>paket wisata Bromo</strong> (Mount Bromo Sunrise Tour),
              <strong>paket wisata B29 Lumajang</strong> (Negeri di Atas Awan Argosari), <strong>paket wisata Tumpak Sewu</strong> (Panorama &amp; Goa Tetes),
              <strong>Kawah Ijen Blue Fire</strong>, hingga rute <strong>East Java Overland Bromo - Tumpak Sewu - Ijen</strong> dengan opsi pengantaran ke Pelabuhan Ketapang menuju Bali,
              serta <strong>Pantai Selatan Malang</strong> dan <strong>Danau Ranu Regulo</strong>.
            </p>
            <div class="mt-5 flex flex-wrap gap-2">
              <router-link to="/travel-malang-juanda/" class="rounded-full bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">Travel Malang Juanda</router-link>
              <router-link to="/travel-malang-surabaya/" class="rounded-full bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">Travel Malang Surabaya</router-link>
              <router-link to="/paket-wisata-bromo/" class="rounded-full bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">Paket Wisata Bromo</router-link>
              <router-link to="/paket-wisata-b29-lumajang/" class="rounded-full bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">Paket Wisata B29</router-link>
              <router-link to="/paket-wisata-tumpak-sewu/" class="rounded-full bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">Paket Wisata Tumpak Sewu</router-link>
              <router-link to="/paket-wisata-kawah-ijen/" class="rounded-full bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-100">Paket Wisata Kawah Ijen</router-link>
              <router-link to="/paket-wisata-bromo-tumpak-sewu-ijen/" class="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">Bromo - Tumpak Sewu - Ijen</router-link>
              <router-link to="/paket-wisata-pantai-selatan-malang/" class="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">Pantai Selatan Malang</router-link>
              <router-link to="/paket-wisata-ranu-regulo/" class="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">Paket Wisata Ranu Regulo</router-link>
              <router-link to="/sewa-mobil-malang/" class="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200">Sewa Mobil Malang</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <FaqSection :faqs="faqs" />
    <FinalCtaSection :wa-href="waHref" />
  </main>
</template>

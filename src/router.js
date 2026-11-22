import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import SewaMobilLandingPage from './pages/SewaMobilLandingPage.vue'
import TravelLandingPage from './pages/TravelLandingPage.vue'
import VehicleDetailPage from './pages/VehicleDetailPage.vue'
import TourDetailPage from './pages/TourDetailPage.vue'
import BlogLanding from './pages/BlogLanding.vue'
import BlogPost from './pages/BlogPost.vue'
import NotFoundPage from './pages/NotFoundPage.vue'
import ContactPage from './pages/ContactPage.vue'
import { tourRoutes } from './data/tours'

const siteName = 'Gunz Travel'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { title: 'Travel Malang Juanda 24 Jam, Travel Malang Surabaya & Sewa Mobil Malang', description: 'Gunz Travel melayani travel Malang Juanda 24 jam, travel Malang Surabaya door to door mulai Rp150.000/orang. Sewa mobil Malang dengan driver untuk bandara, dinas, keluarga, dan rombongan. Booking mudah via WhatsApp.' },
  },
  {
    path: '/sewa-mobil-malang/',
    name: 'sewa-mobil',
    component: SewaMobilLandingPage,
    meta: { title: 'Sewa Mobil Malang dengan Driver - Harian & Luar Kota', description: 'Sewa mobil Malang dengan driver untuk dinas, keluarga, luar kota, dan bandara. Avanza, Innova, Alphard, Hiace, Elf. Booking via WhatsApp.' },
  },
  {
    path: '/travel-malang-surabaya/',
    name: 'travel-malang-surabaya',
    component: TravelLandingPage,
    meta: { title: 'Travel Malang Surabaya Door to Door - Mulai Rp150rb', description: 'Travel Malang Surabaya door to door mulai Rp150.000/orang. Jemput rumah, hotel, stasiun. Driver berpengalaman, jadwal fleksibel. Booking via WhatsApp.', ogImage: '/travel/malang-surabaya.webp' },
    props: {
      title: 'Travel Malang – Surabaya (Door to Door)',
      subtitle: 'Antar jemput Malang, Batu, dan sekitarnya menuju Surabaya. Cocok untuk dinas, keluarga, dan kebutuhan harian.',
      routeLabel: 'Malang ↔ Surabaya',
      priceFrom: 'Rp150.000/orang',
      pickupAreas: ['Malang Kota', 'Batu', 'Klojen', 'Lowokwaru', 'Sukun'],
      dropAreas: ['Surabaya Kota', 'Gubeng', 'Pasar Turi', 'Terminal Bungurasih', 'Area sesuai kesepakatan'],
      schedule: [
        { time: 'Pagi', eta: '2–3 jam', note: 'Estimasi tergantung titik jemput & kondisi jalan.' },
        { time: 'Siang', eta: '2–3 jam', note: 'Bisa menyesuaikan jadwal by reservation.' },
        { time: 'Malam', eta: '2–3 jam', note: 'Tersedia jika unit & driver tersedia.' },
      ],
      notes: ['Harga dan jadwal menyesuaikan tanggal, titik jemput, dan tujuan akhir.', 'Kirim detail lokasi jemput agar admin bisa estimasi lebih akurat.'],
      heroImage: '/malang-surabaya.jpeg',
      faqs: [
        { q: 'Berapa harga travel Malang Surabaya?', a: 'Harga travel Malang Surabaya mulai dari Rp150.000 per orang untuk layanan reguler. Untuk carter drop menyesuaikan jenis mobil.' },
        { q: 'Apakah travel Malang Surabaya melayani door to door?', a: 'Ya, Gunz Travel melayani antar jemput door to door dari alamat di Malang ke alamat tujuan di Surabaya.' },
        { q: 'Bagaimana jadwal keberangkatan travel Malang Surabaya?', a: 'Jadwal travel sangat fleksibel. Tersedia keberangkatan pagi, siang, dan malam menyesuaikan kebutuhan penumpang.' },
        { q: 'Mobil apa yang digunakan untuk travel Malang Surabaya?', a: 'Kami menggunakan armada terawat dan nyaman seperti Avanza, Innova Reborn, Hiace, dan unit lainnya sesuai dengan paket yang dipilih.' }
      ]
    },
  },
  {
    path: '/travel-malang-juanda/',
    name: 'travel-malang-juanda',
    component: TravelLandingPage,
    meta: { title: 'Travel Malang Juanda 24 Jam - Antar Jemput Bandara', description: 'Travel Malang Juanda 24 jam, antar jemput bandara mulai Rp150.000/orang. Jemput di rumah, hotel, stasiun. Booking cepat via WhatsApp.', ogImage: '/travel/malang-juanda.webp' },
    props: {
      title: 'Travel Malang – Bandara Juanda 24 Jam',
      subtitle: 'Antar jemput Malang/Batu menuju Bandara Juanda. Cocok untuk penerbangan pagi, siang, atau malam.',
      routeLabel: 'Malang → Juanda',
      priceFrom: 'Rp150.000/orang',
      pickupAreas: ['Malang Kota', 'Batu', 'Kepanjen', 'Hotel', 'Stasiun'],
      dropAreas: ['Bandara Juanda (T1/T2)', 'Area sekitar Juanda sesuai kesepakatan'],
      schedule: [
        { time: 'Pagi', eta: '2.5–3.5 jam', note: 'Berangkat lebih awal untuk menghindari macet.' },
        { time: 'Siang', eta: '2.5–3.5 jam', note: 'Waktu tempuh tergantung kondisi tol & kota.' },
        { time: 'Malam', eta: '2.5–3.5 jam', note: 'By reservation, cek ketersediaan.' },
      ],
      notes: ['Mohon kirim jam landing/takeoff agar admin bisa rekomendasikan jam jemput.', 'Bisa jemput hotel/rumah/stasiun sesuai kesepakatan.'],
      heroImage: '/malang-juanda.jpeg',
      faqs: [
        { q: 'Berapa tarif travel Malang Juanda?', a: 'Tarif travel Malang Juanda mulai dari Rp150.000 per orang. Kami memberikan harga terbaik dengan layanan antar jemput langsung ke bandara.' },
        { q: 'Apakah melayani travel Malang Juanda 24 jam?', a: 'Ya, Gunz Travel melayani rute travel Malang Juanda 24 jam dengan sistem by reservation (pemesanan sebelumnya).' },
        { q: 'Berapa lama perjalanan dari Malang ke Bandara Juanda?', a: 'Estimasi perjalanan dari Malang ke Bandara Juanda adalah sekitar 2.5 hingga 3.5 jam, menyesuaikan kondisi lalu lintas dan titik penjemputan.' },
        { q: 'Apakah bisa dijemput di Batu untuk ke Juanda?', a: 'Tentu bisa. Kami melayani penjemputan dari area Batu, Malang Kota, Kepanjen, dan sekitarnya langsung menuju Bandara Juanda.' }
      ]
    },
  },
  {
    path: '/travel-juanda-malang/',
    name: 'travel-juanda-malang',
    component: TravelLandingPage,
    meta: { title: 'Travel Juanda Malang Door to Door - Jemput Bandara', description: 'Travel Juanda Malang door to door. Jemput dari Bandara Juanda ke Malang/Batu mulai Rp150.000/orang. Booking mudah via WhatsApp.', ogImage: '/travel/juanda-malang.webp' },
    props: {
      title: 'Travel Bandara Juanda – Malang (Door to Door)',
      subtitle: 'Jemput dari Bandara Juanda menuju Malang/Batu. Cocok untuk pulang perjalanan dinas atau liburan.',
      routeLabel: 'Juanda → Malang',
      priceFrom: 'Rp150.000/orang',
      pickupAreas: ['Bandara Juanda (T1/T2)', 'Area sekitar Juanda sesuai kesepakatan'],
      dropAreas: ['Malang Kota', 'Batu', 'Hotel', 'Stasiun', 'Kepanjen'],
      schedule: [
        { time: 'Pagi', eta: '2.5–3.5 jam', note: 'Tergantung jam landing & kondisi jalan.' },
        { time: 'Siang', eta: '2.5–3.5 jam', note: 'Bisa menyesuaikan by reservation.' },
        { time: 'Malam', eta: '2.5–3.5 jam', note: 'By reservation, cek unit tersedia.' },
      ],
      notes: ['Kirim nomor penerbangan/jam landing untuk estimasi penjemputan.', 'Tersedia layanan jemput rombongan sesuai ketersediaan unit.'],
      heroImage: '/travel/juanda-malang.webp',
    },
  },
  {
    path: '/travel-batu-juanda/',
    name: 'travel-batu-juanda',
    component: TravelLandingPage,
    meta: { title: 'Travel Batu Juanda - Antar Jemput Bandara', description: 'Travel Batu ke Bandara Juanda mulai Rp150.000/orang. Jemput di hotel, Selecta, Songgoriti. Driver berpengalaman, booking via WhatsApp.', ogImage: '/travel/batu-juanda.webp' },
    props: {
      title: 'Travel Batu – Bandara Juanda',
      subtitle: 'Antar jemput dari Batu menuju Bandara Juanda. Cocok untuk wisata keluarga, rombongan, dan kebutuhan bandara.',
      routeLabel: 'Batu → Juanda',
      priceFrom: 'Rp150.000/orang',
      pickupAreas: ['Batu', 'Songgoriti', 'Selecta', 'Hotel Batu', 'Alun-alun Batu'],
      dropAreas: ['Bandara Juanda (T1/T2)', 'Area sekitar Juanda sesuai kesepakatan'],
      schedule: [
        { time: 'Pagi', eta: '3–4 jam', note: 'Perhitungkan macet Malang & akses tol.' },
        { time: 'Siang', eta: '3–4 jam', note: 'Cek jam penerbangan agar tidak mepet.' },
        { time: 'Malam', eta: '3–4 jam', note: 'By reservation, cek ketersediaan.' },
      ],
      notes: ['Kirim lokasi hotel/rumah di Batu untuk estimasi penjemputan.', 'Bisa request unit sesuai jumlah penumpang.'],
      heroImage: '/travel/batu-juanda.webp',
    },
  },
  {
    path: '/sewa-avanza-malang/',
    name: 'sewa-avanza',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Avanza Malang - Rental Mobil Avanza Murah dengan Driver', description: 'Sewa Avanza Malang dan Mobilio dengan driver berpengalaman. Cocok untuk keluarga kecil, shuttle bandara Juanda, perjalanan dalam kota Malang, dan luar kota. Harga terjangkau, booking via WhatsApp.', ogImage: '/armada/avanza.webp' },
    props: {
      title: 'Sewa Avanza / Mobilio Malang',
      subtitle: 'Hemat untuk keluarga kecil, shuttle, dan perjalanan dalam kota. Dengan driver.',
      capacity: '4–6 penumpang',
      highlights: ['Antar jemput fleksibel', 'Driver berpengalaman', 'Cocok untuk bandara & city tour', 'Proses booking cepat via WhatsApp'],
      images: [
        { src: '/avanza.webp', alt: 'Sewa Avanza Malang Gunz Travel' },
        { src: '/mobilio.webp', alt: 'Sewa Mobilio Malang Gunz Travel' },
      ],
      fallbackIcon: 'car',
    },
  },
  {
    path: '/sewa-innova-reborn-malang/',
    name: 'sewa-innova-reborn',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Innova Malang - Rental Innova Reborn dengan Driver Profesional', description: 'Sewa Innova Malang (Innova Reborn) dengan driver profesional. Nyaman untuk keluarga, tamu kantor, perjalanan luar kota, airport transfer Juanda, dan wisata Bromo. Booking cepat via WhatsApp.', ogImage: '/armada/innova-reborn.webp' },
    props: {
      title: 'Sewa Innova Reborn Malang',
      subtitle: 'Nyaman untuk keluarga, tamu kantor, perjalanan luar kota, dan airport transfer. Dengan driver.',
      capacity: '5–7 penumpang',
      highlights: ['Kabin lega & nyaman', 'Cocok perjalanan jauh', 'Driver paham rute', 'Bisa jemput hotel/stasiun/bandara'],
      images: [
        { src: '/innova.webp', alt: 'Sewa Innova Reborn Malang Gunz Travel' },
      ],
      fallbackIcon: 'car',
    },
  },
  {
    path: '/sewa-alphard-vellfire-malang/',
    name: 'sewa-alphard-vellfire',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Alphard Malang - Rental Alphard Vellfire Premium dengan Driver', description: 'Sewa Alphard Malang dan Vellfire dengan driver profesional. Unit premium untuk tamu VIP, wedding car, perjalanan bisnis, dan acara khusus di Malang. Booking mudah via WhatsApp.', ogImage: '/armada/alphard.webp' },
    props: {
      title: 'Sewa Alphard / Vellfire Malang',
      subtitle: 'Unit premium untuk tamu VIP, wedding, bisnis, dan acara khusus. Dengan driver.',
      capacity: '4–6 penumpang',
      highlights: ['Premium experience', 'Cocok untuk VIP & event', 'Driver profesional', 'Booking mudah via WhatsApp'],
      images: [
        { src: '/vellfire.webp', alt: 'Sewa Vellfire Malang Gunz Travel' },
      ],
      fallbackIcon: 'star',
    },
  },
  {
    path: '/sewa-pajero-fortuner-malang/',
    name: 'sewa-pajero-fortuner',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Pajero Malang - Rental Pajero Fortuner SUV dengan Driver', description: 'Sewa Pajero Malang dan Fortuner VRZ dengan driver berpengalaman. SUV premium untuk perjalanan jauh, wisata Bromo, kebutuhan eksekutif, dan luar kota. Booking via WhatsApp.', ogImage: '/armada/pajero-fortuner.webp' },
    props: {
      title: 'Sewa Pajero / Fortuner Malang',
      subtitle: 'SUV untuk perjalanan jauh, medan wisata, dan kebutuhan eksekutif. Dengan driver.',
      capacity: '5–7 penumpang',
      highlights: ['SUV nyaman & gagah', 'Cocok wisata & luar kota', 'Driver berpengalaman', 'Fleksibel titik jemput'],
      images: [
        { src: '/pajero.webp', alt: 'Sewa Pajero Malang Gunz Travel' },
        { src: '/fortuner.webp', alt: 'Sewa Fortuner Malang Gunz Travel' },
      ],
      fallbackIcon: 'truck',
    },
  },
  {
    path: '/sewa-hiace-malang/',
    name: 'sewa-hiace',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Hiace Malang - Rental Hiace Commuter & Premio untuk Rombongan', description: 'Sewa Hiace Malang (Commuter & Premio) dengan driver berpengalaman. Cocok untuk rombongan keluarga, outing kantor, wisata Bromo, Batu, Bali, dan Jogja. 10-14 seat, booking via WhatsApp.', ogImage: '/armada/hiace.webp' },
    props: {
      title: 'Sewa Hiace Malang (Commuter / Premio)',
      subtitle: 'Cocok untuk rombongan keluarga, kantor, wisata Bromo, Batu, Bali, dan Jogja. Dengan driver.',
      capacity: '10–14 penumpang',
      highlights: ['Nyaman untuk rombongan', 'Cocok trip wisata', 'Bagasi lebih lega', 'Booking cepat via WhatsApp'],
      images: [
        { src: '/hiace-commuter.webp', alt: 'Sewa Hiace Commuter Malang Gunz Travel' },
        { src: '/hiace-premio.webp', alt: 'Sewa Hiace Premio Malang Gunz Travel' },
      ],
      fallbackIcon: 'van',
    },
  },
  {
    path: '/sewa-elf-malang/',
    name: 'sewa-elf',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Elf Malang - Rental Elf Long 14-18 Seat dengan Driver', description: 'Sewa Elf Malang (Elf Long 14-18 seat) dengan driver profesional. Pilihan terbaik untuk ziarah, study tour, outing kantor, dan wisata luar kota dari Malang. Booking via WhatsApp.', ogImage: '/armada/elf.webp' },
    props: {
      title: 'Sewa Elf Long Malang',
      subtitle: 'Pilihan rombongan besar untuk ziarah, study tour, outing, dan wisata luar kota. Dengan driver.',
      capacity: '14–18 penumpang',
      highlights: ['Kapasitas besar', 'Cocok outing & ziarah', 'Driver paham rute', 'Harga & jadwal bisa disesuaikan'],
      images: [
        { src: '/elf-18-seat.webp', alt: 'Sewa Elf Long 18 Seat Malang Gunz Travel' },
        { src: '/elf-14-seat.webp', alt: 'Sewa Elf 14 Seat Malang Gunz Travel' },
      ],
      fallbackIcon: 'bus',
    },
  },
  ...tourRoutes.map((tourRoute) => ({
    ...tourRoute,
    component: TourDetailPage,
  })),
  {
    path: '/blog',
    name: 'blog-landing',
    component: BlogLanding,
    meta: {
      title: 'Blog & Tips Perjalanan',
      description: 'Temukan informasi rute travel, tips perjalanan sewa mobil, dan destinasi wisata terbaru dari Gunz Travel.'
    }
  },
  {
    path: '/blog/:slug',
    name: 'blog-post',
    component: BlogPost,
    meta: {
      title: 'Artikel',
      description: 'Baca selengkapnya di Blog Gunz Travel.'
    }
  },
  {
    path: '/contact/',
    name: 'contact',
    component: ContactPage,
    meta: {
      title: 'Hubungi Kami',
      description: 'Hubungi Gunz Travel untuk pemesanan travel, sewa mobil, dan paket wisata. Layanan pelanggan 24 jam via WhatsApp.'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage,
    meta: { title: '404 - Halaman Tidak Ditemukan', description: 'Maaf, halaman yang Anda cari tidak ditemukan di Gunz Travel.' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    if (to.path !== from.path) return { top: 0 }
    return undefined
  },
})

router.afterEach((to) => {
  const baseUrl = 'https://gunztravel.com'
  const rawTitle = typeof to.meta?.title === 'string' ? to.meta.title.trim() : ''
  const fullTitle = rawTitle ? `${rawTitle} | ${siteName}` : siteName
  const desc = typeof to.meta?.description === 'string' ? to.meta.description.trim() : ''
  const keywords = typeof to.meta?.keywords === 'string' ? to.meta.keywords.trim() : ''
  const ogImageRaw = to.meta?.ogImage || '/logo-gunz-travel.webp'
  const ogImageUrl = /^https?:\/\//i.test(ogImageRaw) ? ogImageRaw : baseUrl + ogImageRaw

  document.title = fullTitle

  function setMeta(attr, key, content) {
    let el = document.querySelector(`meta[${attr}="${key}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, key)
      document.head.appendChild(el)
    }
    el.setAttribute('content', content)
  }

  setMeta('name', 'description', desc)
  if (keywords) setMeta('name', 'keywords', keywords)
  setMeta('property', 'og:title', fullTitle)
  setMeta('property', 'og:description', desc)
  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:url', baseUrl + to.path)
  setMeta('property', 'og:image', ogImageUrl)
  setMeta('property', 'og:site_name', siteName)
  setMeta('property', 'og:locale', 'id_ID')
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:title', fullTitle)
  setMeta('name', 'twitter:description', desc)
  setMeta('name', 'twitter:image', ogImageUrl)

  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', baseUrl + to.path)

  // Track virtual pageview on SPA transitions
  if (typeof window.gtag === 'function') {
    window.gtag('config', 'AW-16762703567', {
      page_path: to.path,
      page_title: document.title,
    })
  }

  // Signal that prerendering can capture the page
  setTimeout(() => {
    document.dispatchEvent(new Event('x-app-rendered'))
  }, 150)
})

export default router

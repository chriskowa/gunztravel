import { nextTick } from 'vue'
import { cityTransfers } from './data/cityTransfers'
import { SURABAYA_AREAS } from './data/surabayaAreas'
import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import { tourRouteMetaList } from './data/tourRoutesMeta'
import { setRobotsMeta } from './composables/useSeoSchema'

const SewaMobilLandingPage = () => import('./pages/SewaMobilLandingPage.vue')
const TravelLandingPage = () => import('./pages/TravelLandingPage.vue')
const VehicleDetailPage = () => import('./pages/VehicleDetailPage.vue')
const TourDetailPage = () => import('./pages/TourDetailPage.vue')
const ToursLandingPage = () => import('./pages/ToursLandingPage.vue')
const BlogLanding = () => import('./pages/BlogLanding.vue')
const BlogPost = () => import('./pages/BlogPost.vue')
const NotFoundPage = () => import('./pages/NotFoundPage.vue')
const ContactPage = () => import('./pages/ContactPage.vue')
const AboutPolicyPage = () => import('./pages/AboutPolicyPage.vue')

const siteName = 'Gunz Travel'

const routes = [
  ...cityTransfers.map(trip => ({
    path: trip.path,
    name: trip.path.slice(1,-1),
    component: () => import('./pages/CityTransfer.vue'),
    props: { trip },
    meta: { title: 'Travel ' + trip.from + ' ke ' + trip.to, description: trip.id, ogImage: trip.image },
  })),
  ...SURABAYA_AREAS.map((area) => ({
    path: area.path,
    alias: area.path.slice(0, -1),
    name: area.slug,
    component: () => import('./pages/SurabayaAreaPage.vue'),
    props: { area },
    meta: {
      title: area.metaTitle,
      description: area.metaDescription,
      keywords: area.keywords,
      ogImage: area.heroImage,
    },
  })),
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { title: 'Travel Malang Juanda & Surabaya 24 Jam, dan Sewa Mobil Malang', description: 'Gunz Travel melayani travel Malang Juanda 24 jam & Malang Surabaya mulai Rp150.000/orang, jemput langsung dari rumah, hotel, atau stasiun via tol. Sewa mobil Malang lepas kunci mulai 300 ribuan & paket wisata Bromo.' },
  },
  {
    path: '/sewa-mobil-malang/',
    alias: '/sewa-mobil-malang',
    name: 'sewa-mobil',
    component: SewaMobilLandingPage,
    meta: { title: 'Sewa Mobil Malang Lepas Kunci & Driver - Mulai 300 Ribuan', description: 'Sewa mobil Malang lepas kunci dan dengan driver mulai 300 ribuan. Tersedia Brio, Ayla, Avanza, Mobilio, Innova Reborn, Alphard, Pajero, Hiace, Elf. Call / WhatsApp untuk cek unit & harga.' },
  },
  {
    path: '/paket-wisata/',
    alias: '/paket-wisata',
    name: 'paket-wisata',
    component: ToursLandingPage,
    meta: {
      title: 'Paket Wisata Jawa Timur - Bromo, Savana, B29, Tumpak Sewu & Kawah Ijen',
      description: 'Katalog lengkap paket wisata Jawa Timur dari Malang & Surabaya. Filter berdasarkan tujuan & durasi: Bromo Sunrise, Fun Trail Savana, B29 Lumajang, Tumpak Sewu, Kawah Ijen & Pantai Selatan.',
      keywords: 'paket wisata jawa timur, paket wisata bromo malang, paket wisata tumpak sewu, paket wisata b29 lumajang, paket wisata kawah ijen, east java tour',
      ogImage: '/bromo.webp',
    },
  },
  {
    path: '/travel-malang-surabaya/',
    alias: '/travel-malang-surabaya',
    name: 'travel-malang-surabaya',
    component: TravelLandingPage,
    meta: { title: 'Travel Malang Surabaya Via Tol - Antar Jemput Alamat Mulai Rp150rb', description: 'Travel Malang Surabaya mulai Rp150.000/orang via tol. Jemput langsung dari rumah, hotel, atau stasiun di Malang, Batu, dan Singosari. Booking mudah via WhatsApp.', ogImage: '/malang-surabaya.webp' },
    props: {
      title: 'Travel Malang – Surabaya (Antar Jemput Alamat)',
      subtitle: 'Jemput langsung dari rumah, hotel, atau stasiun di Malang, Batu, dan Singosari menuju Surabaya via tol. Nyaman untuk kerja, keluarga, dan perjalanan harian.',
      routeLabel: 'Malang ↔ Surabaya',
      bookingService: 'Travel Malang Surabaya',
      priceFrom: 'Rp150.000/orang',
      pickupAreas: ['Malang Kota', 'Batu', 'Singosari', 'Lawang', 'Karangploso', 'Klojen', 'Lowokwaru', 'Sukun'],
      dropAreas: ['Surabaya Kota', 'Stasiun Gubeng', 'Stasiun Pasar Turi', 'Terminal Bungurasih', 'Area Tanjung Perak / Hotel'],
      schedule: [
        { time: 'Pagi (05.00 - 09.00 WIB)', eta: '2 - 3 jam via tol', note: 'Berangkat pagi cocok untuk jadwal kerja, meeting, dan kereta.' },
        { time: 'Siang (10.00 - 15.00 WIB)', eta: '2 - 3 jam via tol', note: 'Jadwal fleksibel by reservation.' },
        { time: 'Sore - Malam (16.00 - 21.00 WIB)', eta: '2 - 3 jam via tol', note: 'Tersedia penjemputan reguler dan carter drop private.' },
      ],
      notes: ['Tarif reguler mulai Rp150.000/orang sudah termasuk antar jemput alamat (menyesuaikan titik jemput/antar).', 'Tersedia carter drop 1 mobil khusus (Avanza / Innova Reborn / Hiace) jika ingin jam berangkat sendiri.'],
      heroImage: '/malang-surabaya.webp',
      faqs: [
        { q: 'Berapa harga travel Malang Surabaya?', a: 'Harga travel Malang Surabaya mulai dari Rp150.000 per orang untuk layanan reguler jemput alamat. Untuk carter drop private menyesuaikan jenis mobil.' },
        { q: 'Apakah bisa jemput di Singosari, Batu, atau Lawang?', a: 'Bisa. Gunz Travel melayani penjemputan langsung dari alamat rumah, hotel, atau stasiun di Malang Kota, Batu, Singosari, Lawang, Karangploso, dan sekitarnya langsung ke tujuan di Surabaya.' },
        { q: 'Bagaimana jadwal keberangkatan travel Malang Surabaya?', a: 'Jadwal fleksibel tersedia pagi, siang, sore, dan malam menyesuaikan kebutuhan penumpang (by reservation).' },
        { q: 'Mobil apa yang digunakan untuk travel Malang Surabaya?', a: 'Kami menggunakan unit bersih ber-AC seperti Avanza, Innova Reborn, Hiace Commuter/Premio sesuai jumlah penumpang.' },
      ],
      guideSections: [
        {
          heading: 'Jalur Tol Malang – Surabaya & Titik Turun',
          text: 'Perjalanan melalui ruas Tol Malang–Pandaan–Waru sehingga relatif lebih stabil dibanding jalur arteri. Anda bisa turun langsung di alamat rumah, kantor, hotel, Stasiun Gubeng, Stasiun Pasar Turi, Terminal Bungurasih, maupun kawasan pelabuhan.',
          points: ['Antar langsung sampai alamat tujuan', 'Cocok untuk perjalanan kerja & keluarga', 'Bisa pesan pulang-pergi (PP) sekaligus'],
        },
        {
          heading: 'Pilihan Reguler vs Carter 1 Mobil',
          text: 'Untuk 1–2 penumpang, tiket reguler Rp150.000/kursi sangat ekonomis. Namun jika berangkat 3–6 orang bersama keluarga atau rekan kantor, carter private sering kali lebih hemat per orang dan bebas menentukan jam jemput.',
          points: ['Reguler per kursi via WA', 'Carter Avanza, Innova, atau Hiace', 'Fleksibel jam berangkat sendiri'],
        },
        {
          heading: 'Tips Sebelum Memesan Travel Malang–Surabaya',
          text: 'Kirimkan share location atau alamat lengkap penjemputan serta jam target tiba di Surabaya (misalnya jadwal kereta di Gubeng/Pasar Turi atau jam rapat kantor) agar admin mengalokasikan jam jemput aman.',
          points: ['Sertakan titik jemput Malang/Batu/Singosari', 'Informasikan bila membawa koper besar', 'Konfirmasi jadwal paling lambat H-1 atau beberapa jam sebelumnya'],
        },
      ],
      relatedGuides: [
        { label: 'Dari Stasiun Gubeng & Pasar Turi ke Malang', to: '/blog/cara-dari-stasiun-gubeng-surabaya-ke-malang-cepat-via-tol/' },
        { label: 'Travel Malang ke Pelabuhan Tanjung Perak', to: '/blog/travel-malang-ke-pelabuhan-tanjung-perak-surabaya-kapal-laut/' },
        { label: 'Panduan Travel Malang Juanda Anti Telat', to: '/blog/panduan-travel-malang-juanda-24-jam-anti-telat/' },
        { label: 'Travel Reguler vs Carter Drop: Mana Lebih Hemat?', to: '/blog/travel-reguler-vs-carter-drop-malang-juanda/' },
        { label: 'Innova, Hiace, atau Elf untuk Rombongan?', to: '/blog/tips-memilih-armada-sewa-mobil-hiace-elf-malang-untuk-rombongan/' },
      ],
    },
  },
  {
    path: '/travel-malang-juanda/',
    alias: '/travel-malang-juanda',
    name: 'travel-malang-juanda',
    component: TravelLandingPage,
    meta: { title: 'Travel Malang Juanda 24 Jam - Antar Jemput Bandara Mulai Rp150rb', description: 'Travel Malang Juanda 24 jam via tol mulai Rp150.000/orang. Jemput langsung dari rumah, hotel, atau stasiun di Malang, Batu, dan Singosari ke Terminal 1 & 2 Juanda. Cek kursi via WhatsApp.', ogImage: '/malang-juanda.webp' },
    props: {
      title: 'Travel Malang – Bandara Juanda 24 Jam',
      subtitle: 'Jemput langsung dari rumah, hotel, atau stasiun di Malang, Batu, dan Singosari menuju Terminal 1 & Terminal 2 Bandara Juanda via tol. Tersedia keberangkatan subuh, pagi, siang, dan malam.',
      routeLabel: 'Malang → Bandara Juanda',
      bookingService: 'Travel Malang Juanda',
      priceFrom: 'Rp150.000/orang',
      pickupAreas: ['Malang Kota', 'Batu', 'Singosari', 'Lawang', 'Karangploso', 'Kepanjen', 'Hotel & Stasiun Malang'],
      dropAreas: ['Bandara Juanda Terminal 1 (T1)', 'Bandara Juanda Terminal 2 (T2)', 'Area sekitar Juanda / Sidoarjo'],
      schedule: [
        { time: 'Subuh / Dini Hari (00.30 - 04.00 WIB)', eta: '1.5 - 2.5 jam via tol', note: 'Ideal untuk pesawat pagi (05.00 - 08.00 WIB) agar tidak telat check-in.' },
        { time: 'Pagi (05.00 - 09.00 WIB)', eta: '2 - 3 jam via tol', note: 'Berangkat lebih awal untuk antisipasi kepadatan Waru.' },
        { time: 'Siang (10.00 - 15.00 WIB)', eta: '2 - 3 jam via tol', note: 'Menyesuaikan jam takeoff penerbangan Anda.' },
        { time: 'Sore - Malam (16.00 - 22.00 WIB)', eta: '2 - 3 jam via tol', note: 'By reservation 24 jam, konfirmasi kursi ke admin.' },
      ],
      notes: ['Kirim jam takeoff/nomor penerbangan agar admin rekomendasikan jam jemput paling aman.', 'Jemput langsung di rumah, kos, hotel, atau Stasiun Malang/Singosari/Lawang.'],
      heroImage: '/malang-juanda.webp',
      faqs: [
        { q: 'Berapa tarif travel Malang Juanda 24 jam?', a: 'Tarif travel Malang Juanda reguler mulai dari Rp150.000 per orang (sudah jemput langsung di alamat). Tersedia juga opsi carter drop 1 mobil pribadi dengan jam jemput bebas.' },
        { q: 'Apakah melayani penjemputan subuh/dini hari dari Malang, Batu, dan Singosari?', a: 'Ya. Gunz Travel beroperasi 24 jam by reservation. Penjemputan subuh mulai pukul 00.30 WIB tersedia untuk area Malang Kota, Singosari, Karangploso, dan Batu.' },
        { q: 'Berapa lama perjalanan dari Malang ke Bandara Juanda via tol?', a: 'Waktu tempuh rata-rata via Tol Malang-Pandaan-Waru sekitar 1,5 hingga 2,5 jam tergantung titik jemput dan kepadatan lalu lintas.' },
        { q: 'Apakah diantar sampai Terminal 1 dan Terminal 2 Juanda?', a: 'Ya, driver kami mengantar langsung hingga area keberangkatan Terminal 1 (domestik) maupun Terminal 2 (internasional/Garuda/AirAsia).' },
      ],
      guideSections: [
        {
          heading: 'Cara Hitung Jam Jemput Agar Tidak Telat Check-In',
          text: 'Waktu tempuh rata-rata Malang ke Bandara Juanda via Tol Malang–Pandaan–Waru adalah 1,5 sampai 2,5 jam. Untuk penumpang reguler yang digabung jemput beberapa alamat di Malang/Batu, siapkan keberangkatan 4,5–5 jam sebelum jam takeoff pesawat.',
          points: ['Flight subuh (05.00–07.00): jemput kisaran 00.30–02.00 WIB', 'Flight siang–sore: berangkat lebih awal antisipasi padat Waru', 'Kirim kode/jam penerbangan ke admin WA untuk saran jam paling pas'],
        },
        {
          heading: 'Pengantaran Langsung ke Terminal 1 (T1) & Terminal 2 (T2)',
          text: 'Driver mengantar sampai area drop-off keberangkatan sesuai terminal maskapai Anda. Terminal 1 melayani mayoritas penerbangan domestik (Lion Air, Batik Air, Citilink, Super Air Jet, Sriwijaya, Pelita), sementara Terminal 2 melayani penerbangan internasional serta Garuda Indonesia dan AirAsia.',
          points: ['Informasikan maskapai & terminal tujuan saat booking', 'Untuk T2 internasional, tambahkan cadangan 1 jam imigrasi', 'Tersedia opsi carter 1 mobil khusus jika jadwal mepet'],
        },
        {
          heading: 'Ketentuan Bagasi & Penjemputan Alamat',
          text: 'Penumpang reguler nyaman membawa 1 koper standar + 1 tas kabin per kursi. Bila membawa koper jumbo, kardus oleh-oleh, atau rombongan keluarga, sampaikan di awal ke admin agar disiapkan ruang bagasi Innova atau Hiace.',
          points: ['Jemput rumah, kos, hotel, atau stasiun di Malang & Batu', 'Konfirmasi bila bawa >1 koper besar per orang', 'Bisa booking sekaligus untuk jadwal kepulangan (Juanda → Malang)'],
        },
      ],
      relatedGuides: [
        { label: 'Jadwal Travel Malang Juanda Subuh & Dini Hari', to: '/blog/jadwal-travel-malang-juanda-subuh-pesawat-pagi/' },
        { label: 'Travel Jemput Kampus & Kos Malang (UB/UM/UMM)', to: '/blog/travel-bandara-juanda-jemput-kampus-kos-malang-ub-umm-um/' },
        { label: 'Panduan Terminal 1 & 2 Juanda ke Malang', to: '/blog/titik-jemput-bandara-juanda-terminal-1-dan-2-ke-malang/' },
        { label: 'Travel Reguler vs Carter Drop ke Juanda', to: '/blog/travel-reguler-vs-carter-drop-malang-juanda/' },
        { label: 'Aturan Bagasi Koper Besar Travel Bandara', to: '/blog/aturan-bagasi-travel-malang-juanda-koper-banyak/' },
        { label: 'Antar Jemput Juanda dari Batu, Singosari & Kepanjen', to: '/blog/antar-jemput-juanda-dari-batu-singosari-kepanjen/' },
      ],
    },
  },
  {
    path: '/travel-juanda-malang/',
    alias: '/travel-juanda-malang',
    name: 'travel-juanda-malang',
    component: TravelLandingPage,
    meta: { title: 'Travel Juanda Malang 24 Jam - Jemput Bandara Langsung ke Alamat', description: 'Travel Juanda Malang mulai Rp150.000/orang. Jemput dari Bandara Juanda T1/T2 langsung antar ke rumah atau hotel di Malang, Batu, dan Singosari. Booking cepat via WhatsApp.', ogImage: '/images/hero/juanda-airport.webp' },
    props: {
      title: 'Travel Bandara Juanda – Malang (Antar Langsung ke Alamat)',
      subtitle: 'Jemput dari Bandara Juanda (Terminal 1 & 2) menuju Malang, Batu, dan Singosari. Nyaman untuk pulang perjalanan dinas, keluarga, atau liburan.',
      routeLabel: 'Juanda → Malang',
      bookingService: 'Travel Juanda Malang',
      priceFrom: 'Rp150.000/orang',
      pickupAreas: ['Bandara Juanda Terminal 1 (T1)', 'Bandara Juanda Terminal 2 (T2)', 'Area sekitar Juanda'],
      dropAreas: ['Malang Kota', 'Batu', 'Singosari', 'Hotel & Penginapan', 'Kepanjen'],
      schedule: [
        { time: 'Pagi', eta: '2 - 3 jam via tol', note: 'Menyesuaikan jam landing pesawat Anda.' },
        { time: 'Siang', eta: '2 - 3 jam via tol', note: 'Bisa langsung diantar ke hotel atau rumah.' },
        { time: 'Malam / Dini Hari', eta: '2 - 3 jam via tol', note: 'By reservation, cek unit tersedia.' },
      ],
      notes: ['Kirim nomor penerbangan/jam landing agar admin siapkan titik temu di bandara.', 'Tersedia layanan carter drop Innova/Hiace untuk rombongan keluarga.'],
      heroImage: '/images/hero/juanda-airport.webp',
      faqs: [
        { q: 'Bagaimana cara bertemu driver setelah landing di Bandara Juanda?', a: 'Setelah memesan via WhatsApp dan mengirim nomor penerbangan, driver akan mengonfirmasi posisi penjemputan di area kedatangan Terminal 1 (T1) maupun Terminal 2 (T2) begitu pesawat Anda mendarat.' },
        { q: 'Bagaimana jika pesawat mengalami delay saat menuju Juanda?', a: 'Segera kabari admin via WhatsApp jika ada perubahan jadwal penerbangan sebelum boarding atau sesudah mendarat agar penjemputan dikoordinasikan ulang sesuai jadwal armada yang tersedia.' },
        { q: 'Berapa tarif travel dari Bandara Juanda ke Malang & Batu?', a: 'Tarif reguler mulai Rp150.000 per orang langsung diantar ke alamat di Malang, Singosari, atau Batu. Untuk carter drop 1 mobil pribadi tersedia mulai Rp450.000 menyesuaikan unit.' },
        { q: 'Apakah bisa diantar langsung ke hotel atau villa di Kota Batu dan Bromo?', a: 'Bisa. Anda bisa turun di hotel Malang Kota, Kota Batu, Singosari, atau memesan lanjutan private tour ke Bromo dan Tumpak Sewu.' },
      ],
      guideSections: [
        {
          heading: 'Prosedur Penjemputan Terminal 1 & Terminal 2 Juanda',
          text: 'Saat booking travel dari Juanda ke Malang, kirimkan nomor penerbangan (flight number), terminal kedatangan (T1 atau T2), dan jam landing. Driver menunggu sesuai slot kedatangan dan berkoordinasi langsung via WhatsApp saat Anda mengambil bagasi.',
          points: ['T1 untuk mayoritas penerbangan domestik', 'T2 untuk penerbangan internasional, Garuda & AirAsia', 'Bisa langsung antar ke rumah, hotel Malang, atau villa Batu'],
        },
        {
          heading: 'Antisipasi Pesawat Delay & Kedatangan Malam',
          text: 'Jadwal penerbangan bisa bergeser karena cuaca atau operasional maskapai. Dengan mencatat nomor penerbangan saat pemesanan, admin dapat memantau estimasi pendaratan dan mengatur unit pengganti atau carter agar Anda tetap terlayani.',
          points: ['Penjemputan tersedia hingga malam/dini hari by reservation', 'Kabari admin jika jadwal maskapai dimajukan/diundur', 'Opsi carter private cocok bagi yang tidak ingin menunggu penumpang lain'],
        },
        {
          heading: 'Layanan Lanjutan ke Wisata Bromo atau Batu',
          text: 'Bagi wisatawan keluarga maupun tamu mancanegara yang baru mendarat di Juanda, kami juga menyediakan paket penjemputan langsung menuju penginapan di Kota Batu atau langsung berangkat menuju Bromo dan Tumpak Sewu.',
          points: ['Tersedia Avanza, Innova Reborn, Hiace & Alphard', 'Driver paham rute hotel Malang, Batu & Tumpang', 'Bisa langsung pesan paket wisata dalam satu WhatsApp'],
        },
      ],
      relatedGuides: [
        { label: 'Bus DAMRI Juanda vs Travel Door-to-Door ke Malang', to: '/blog/cara-dari-bandara-juanda-ke-malang-bus-damri-vs-travel/' },
        { label: 'Jakarta / Luar Pulau ke Malang via Juanda', to: '/blog/estimasi-biaya-jakarta-malang-lewat-bandara-juanda-dan-travel/' },
        { label: 'Panduan Jemput Bandara Juanda T1 & T2 ke Malang', to: '/blog/titik-jemput-bandara-juanda-terminal-1-dan-2-ke-malang/' },
        { label: 'Aturan Bagasi & Koper di Travel Bandara', to: '/blog/aturan-bagasi-travel-malang-juanda-koper-banyak/' },
        { label: 'Travel Reguler vs Carter Drop Juanda–Malang', to: '/blog/travel-reguler-vs-carter-drop-malang-juanda/' },
      ],
    },
  },
  {
    path: '/travel-batu-juanda/',
    alias: '/travel-batu-juanda',
    name: 'travel-batu-juanda',
    component: TravelLandingPage,
    meta: { title: 'Travel Batu Juanda 24 Jam - Antar Jemput Bandara', description: 'Travel Batu ke Bandara Juanda mulai Rp150.000/orang. Jemput di hotel Batu, Selecta, Songgoriti, dan Singosari. Driver berpengalaman, booking via WhatsApp.', ogImage: '/images/hero/malang-city.webp' },
    props: {
      title: 'Travel Batu – Bandara Juanda',
      subtitle: 'Antar jemput dari Kota Batu menuju Bandara Juanda (T1/T2). Cocok untuk wisatawan, keluarga, dan perjalanan dinas.',
      routeLabel: 'Batu → Juanda',
      bookingService: 'Travel Batu Juanda',
      priceFrom: 'Rp150.000/orang',
      pickupAreas: ['Kota Batu', 'Songgoriti', 'Selecta', 'Hotel & Villa Batu', 'Singosari / Karangploso'],
      dropAreas: ['Bandara Juanda Terminal 1 (T1)', 'Bandara Juanda Terminal 2 (T2)'],
      schedule: [
        { time: 'Subuh / Pagi', eta: '2.5 - 3.5 jam via tol', note: 'Berangkat lebih awal agar tidak terkejar jam boarding.' },
        { time: 'Siang', eta: '2.5 - 3.5 jam via tol', note: 'Cek jam penerbangan agar tidak mepet.' },
        { time: 'Malam', eta: '2.5 - 3.5 jam via tol', note: 'By reservation 24 jam, cek ketersediaan.' },
      ],
      notes: ['Kirim lokasi hotel/villa di Batu untuk estimasi jam jemput.', 'Tersedia carter Avanza, Innova, atau Hiace untuk rombongan.'],
      heroImage: '/images/hero/malang-city.webp',
      faqs: [
        { q: 'Apakah travel Batu Juanda menjemput langsung ke hotel atau villa di Batu?', a: 'Ya. Penjemputan melayani area pusat Kota Batu, Oro-Oro Ombo, Songgoriti, Selecta, Pendem, Junrejo, hingga Karangploso dan Singosari sebelum masuk pintu tol.' },
        { q: 'Berapa lama perjalanan dari Kota Batu ke Bandara Juanda?', a: 'Waktu tempuh rata-rata sekitar 2,5 hingga 3,5 jam via Tol Singosari/Karanglo, tergantung kondisi kepadatan jalur Batu–Pendem serta tol arah Waru.' },
        { q: 'Jam berapa sebaiknya dijemput dari Batu untuk penerbangan pagi?', a: 'Karena lokasi Batu lebih tinggi dan memerlukan waktu tambahan menuju gerbang tol Singosari, penjemputan dari Batu disarankan sekitar 30 menit lebih awal dibanding Malang Kota.' },
        { q: 'Apakah tersedia sewa mobil carter dari Batu ke Juanda untuk keluarga?', a: 'Tersedia carter private Avanza, Innova Reborn, atau Hiace khusus rombongan keluarga yang membawa banyak koper dan ingin langsung menuju bandara tanpa mampir.' },
      ],
      guideSections: [
        {
          heading: 'Cakupan Jemput Hotel, Villa & Homestay Batu',
          text: 'Setelah checkout atau pagi hari sebelum penerbangan, driver menjemput langsung ke lobi hotel maupun villa di wilayah Oro-Oro Ombo, Jalan Panglima Sudirman, Songgoriti, Junrejo, dan Selecta lalu melanjutkan perjalanan lewat jalur Karangploso–Tol Singosari.',
          points: ['Tidak perlu turun ke terminal atau Kota Malang dulu', 'Cocok setelah liburan keluarga di Jatim Park / Bromo', 'Bisa membawa bagasi koper & oleh-oleh (informasikan saat booking)'],
        },
        {
          heading: 'Estimasi Waktu & Pengaturan Jam Jemput dari Batu',
          text: 'Jalur keluar Kota Batu menuju gerbang tol Singosari membutuhkan tambahan 30–45 menit dibanding titik jemput pusat Kota Malang, terutama pada jam macet siang–sore di akhir pekan.',
          points: ['Disarankan berangkat 5 jam sebelum takeoff dari area Batu', 'Gunakan rute tol Singosari–Pandaan–Waru', 'Kirim share location hotel/villa via WhatsApp ke admin'],
        },
      ],
      relatedGuides: [
        { label: 'Antar Jemput Juanda dari Batu, Singosari & Kepanjen', to: '/blog/antar-jemput-juanda-dari-batu-singosari-kepanjen/' },
        { label: 'Jadwal Travel Subuh ke Bandara Juanda', to: '/blog/jadwal-travel-malang-juanda-subuh-pesawat-pagi/' },
        { label: 'Travel Reguler vs Carter Drop Bandara', to: '/blog/travel-reguler-vs-carter-drop-malang-juanda/' },
      ],
    },
  },
  {
    path: '/sewa-brio-ayla-malang/',
    alias: '/sewa-brio-ayla-malang',
    name: 'sewa-brio-ayla',
    component: VehicleDetailPage,
    meta: {
      title: 'Sewa Brio & Ayla Malang Lepas Kunci / Driver - Mulai 300 Ribuan',
      description: 'Sewa Honda Brio, Daihatsu Ayla, dan Agya di Malang lepas kunci maupun dengan driver mulai 300 ribuan. Lincah, hemat BBM, cocok untuk dalam kota Malang-Batu. Cek harga via Call / WhatsApp.',
      ogImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/2023_Honda_Brio_RS_%28Indonesia%29_front_view.jpg/1280px-2023_Honda_Brio_RS_%28Indonesia%29_front_view.jpg',
    },
    props: {
      title: 'Sewa Brio / Ayla / City Car Malang',
      subtitle: 'Lincah dan hemat BBM untuk mobilitas harian di Malang dan Batu. Tersedia lepas kunci (S&K berlaku) atau dengan driver.',
      capacity: '4–5 penumpang',
      supportsSelfDrive: true,
      priceHint: 'Mulai 300 ribuan (Call / WA)',
      highlights: ['Bisa lepas kunci (syarat mudah)', 'Tersedia opsi dengan driver', 'Hemat BBM & nyaman dalam kota', 'Booking cepat via Call / WhatsApp'],
      images: [
        {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/2023_Honda_Brio_RS_%28Indonesia%29_front_view.jpg/1280px-2023_Honda_Brio_RS_%28Indonesia%29_front_view.jpg',
          alt: 'Sewa Honda Brio Malang Lepas Kunci Gunz Travel',
        },
        {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/2014_Daihatsu_Ayla_1.0_X_B100RS_%2820190615%29.jpg/1280px-2014_Daihatsu_Ayla_1.0_X_B100RS_%2820190615%29.jpg',
          alt: 'Sewa Daihatsu Ayla Malang Lepas Kunci Gunz Travel',
        },
      ],
      fallbackIcon: 'car',
    },
  },
  {
    path: '/sewa-avanza-malang/',
    alias: '/sewa-avanza-malang',
    name: 'sewa-avanza',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Avanza Malang Lepas Kunci & Driver - Mulai 300 Ribuan', description: 'Sewa Avanza Malang dan Mobilio lepas kunci maupun dengan driver berpengalaman mulai 300 ribuan. Cocok untuk keluarga kecil, shuttle bandara Juanda, dalam kota Malang, dan luar kota. Call / WhatsApp admin.', ogImage: '/avanza.webp' },
    props: {
      title: 'Sewa Avanza / Mobilio Malang',
      subtitle: 'Hemat untuk keluarga kecil, shuttle, dan perjalanan dalam/luar kota. Bisa lepas kunci (S&K berlaku) atau dengan driver.',
      capacity: '4–6 penumpang',
      supportsSelfDrive: true,
      priceHint: 'Mulai 300 ribuan (Call / WA)',
      highlights: ['Bisa lepas kunci atau dengan driver', 'Antar jemput fleksibel', 'Cocok untuk bandara & city tour', 'Proses booking cepat via Call / WA'],
      images: [
        { src: '/avanza.webp', alt: 'Sewa Avanza Malang Gunz Travel' },
        { src: '/mobilio.webp', alt: 'Sewa Mobilio Malang Gunz Travel' },
      ],
      fallbackIcon: 'car',
    },
  },
  {
    path: '/sewa-innova-reborn-malang/',
    alias: '/sewa-innova-reborn-malang',
    name: 'sewa-innova-reborn',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Innova Malang - Rental Innova Reborn & Zenix Lepas Kunci & Driver', description: 'Sewa Innova Malang (Innova Reborn & Zenix) lepas kunci atau dengan driver profesional. Nyaman untuk keluarga, tamu kantor, luar kota, airport transfer Juanda, dan wisata Bromo. Call / WhatsApp.', ogImage: '/images/armada/innova-reborn-gunz.webp' },
    props: {
      title: 'Sewa Innova Reborn / Zenix Malang',
      subtitle: 'Nyaman untuk keluarga, tamu kantor, perjalanan luar kota, dan airport transfer. Bisa lepas kunci (S&K) atau dengan driver.',
      capacity: '5–7 penumpang',
      supportsSelfDrive: true,
      priceHint: 'Hubungi via Call / WA',
      highlights: ['Tersedia Innova Reborn & Innova Zenix', 'Tersedia opsi driver & lepas kunci', 'Driver paham rute Jawa Timur', 'Bisa jemput hotel/stasiun/bandara'],
      images: [
        { src: '/images/armada/innova-reborn-gunz.webp', alt: 'Armada Toyota Innova Reborn Gunz Travel Malang' },
        { src: '/images/armada/innova-zenix-gunz.webp', alt: 'Armada Toyota Innova Zenix Hybrid Gunz Travel Malang' },
        { src: '/images/armada/penjemputan-innova-gunz.webp', alt: 'Penjemputan Hotel dengan Armada Innova Gunz Travel' },
        { src: '/images/armada/armada-innova-gunz.webp', alt: 'Barisan Armada Innova Gunz Travel Malang' },
        { src: '/images/armada/dashboard-innova-zenix-gunz.webp', alt: 'Interior & Dashboard Innova Zenix Gunz Travel' },
      ],
      fallbackIcon: 'car',
    },
  },
  {
    path: '/sewa-alphard-vellfire-malang/',
    alias: '/sewa-alphard-vellfire-malang',
    name: 'sewa-alphard-vellfire',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Alphard Malang - Rental Alphard Vellfire Premium dengan Driver', description: 'Sewa Alphard Malang dan Vellfire dengan driver profesional. Unit premium untuk tamu VIP, wedding car, perjalanan bisnis, dan acara khusus di Malang. Booking mudah via WhatsApp.', ogImage: '/vellfire.webp' },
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
    alias: '/sewa-pajero-fortuner-malang',
    name: 'sewa-pajero-fortuner',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Pajero Malang - Rental Pajero Fortuner SUV dengan Driver', description: 'Sewa Pajero Malang dan Fortuner VRZ dengan driver berpengalaman. SUV premium untuk perjalanan jauh, wisata Bromo, kebutuhan eksekutif, dan luar kota. Booking via WhatsApp.', ogImage: '/pajero.webp' },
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
    alias: '/sewa-hiace-malang',
    name: 'sewa-hiace',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Hiace Malang - Rental Hiace Commuter & Premio untuk Rombongan', description: 'Sewa Hiace Malang (Commuter & Premio) dengan driver berpengalaman. Cocok untuk rombongan keluarga, outing kantor, wisata Bromo, Batu, Bali, dan Jogja. 10-14 seat, booking via WhatsApp.', ogImage: '/images/armada/hiace-commuter-gunz.webp' },
    props: {
      title: 'Sewa Hiace Malang (Commuter / Premio)',
      subtitle: 'Cocok untuk rombongan keluarga, kantor, wisata Bromo, Batu, Bali, dan Jogja. Dengan driver.',
      capacity: '10–14 penumpang',
      highlights: ['Nyaman untuk rombongan', 'Cocok trip wisata', 'Bagasi lebih lega', 'Booking cepat via WhatsApp'],
      images: [
        { src: '/images/armada/hiace-commuter-gunz.webp', alt: 'Armada Hiace Commuter Gunz Travel Malang' },
        { src: '/images/armada/hiace-premio-gunz.webp', alt: 'Armada Hiace Premio Gunz Travel Malang' },
        { src: '/images/armada/deretan-hiace-gunz.webp', alt: 'Deretan Armada Hiace Gunz Travel Siap Jalan' },
        { src: '/images/armada/penjemputan-hiace-premio-gunz.webp', alt: 'Penjemputan Rombongan Hiace Premio Gunz Travel' },
      ],
      fallbackIcon: 'van',
    },
  },
  {
    path: '/sewa-elf-malang/',
    alias: '/sewa-elf-malang',
    name: 'sewa-elf',
    component: VehicleDetailPage,
    meta: { title: 'Sewa Elf Malang - Rental Elf Long 14-18 Seat dengan Driver', description: 'Sewa Elf Malang (Elf Long 14-18 seat) dengan driver profesional. Pilihan terbaik untuk ziarah, study tour, outing kantor, dan wisata luar kota dari Malang. Booking via WhatsApp.', ogImage: '/images/armada/sewa-elf-gunz.webp' },
    props: {
      title: 'Sewa Elf Long Malang',
      subtitle: 'Pilihan rombongan besar untuk ziarah, study tour, outing, dan wisata luar kota. Dengan driver.',
      capacity: '14–18 penumpang',
      highlights: ['Kapasitas besar', 'Cocok outing & ziarah', 'Driver paham rute', 'Harga & jadwal bisa disesuaikan'],
      images: [
        { src: '/images/armada/sewa-elf-gunz.webp', alt: 'Armada Isuzu Elf Pariwisata Gunz Travel Malang' },
        { src: '/elf-18-seat.webp', alt: 'Sewa Elf Long 18 Seat Malang Gunz Travel' },
        { src: '/elf-14-seat.webp', alt: 'Sewa Elf 14 Seat Malang Gunz Travel' },
      ],
      fallbackIcon: 'bus',
    },
  },
  {
    path: '/sewa-bus-pariwisata-malang/',
    alias: '/sewa-bus-pariwisata-malang',
    name: 'sewa-bus-pariwisata',
    component: VehicleDetailPage,
    meta: {
      title: 'Sewa Bus Pariwisata Malang - Medium & Big Bus (30-59 Seat) Outing, Jogja & Bali',
      description: 'Sewa bus pariwisata Malang (Medium Bus 30-35 seat & Big Bus Jetbus 45-59 seat) lengkap driver & kru untuk outing kantor, study tour, ziarah, wisata Batu, Bromo, Jogja & Bali. Booking via WhatsApp.',
      ogImage: '/images/armada/sewa-bus-pariwisata-malang.webp',
    },
    props: {
      title: 'Sewa Bus Pariwisata Malang (Medium & Big Bus)',
      subtitle: 'Armada Medium Bus 30–35 seat dan Big Bus 45–59 seat untuk outing kantor, study tour, ziarah, serta wisata Batu, Bromo, Jogja & Bali. Lengkap driver & kru.',
      capacity: '30–59 penumpang',
      highlights: ['Tersedia Medium Bus & Big Bus Jetbus', 'Full AC, TV, audio karaoke & bagasi luas', 'Cocok outing Batu, Bromo, Jogja & Bali', 'Driver & kru pariwisata berpengalaman'],
      images: [
        { src: '/images/armada/sewa-bus-pariwisata-malang.webp', alt: 'Sewa Bus Pariwisata Malang Gunz Travel' },
        { src: '/images/armada/sewa-bus-jetbus-outing-malang.webp', alt: 'Sewa Big Bus Jetbus Outing Bromo Batu Jogja Bali Gunz Travel' },
      ],
      fallbackIcon: 'bus',
    },
  },
  ...tourRouteMetaList.map((t) => ({
    path: t.path,
    name: t.name,
    meta: t.meta,
    props: { tourKey: t.tourKey },
    component: TourDetailPage,
  })),
  {
    path: '/blog/',
    alias: '/blog',
    name: 'blog-landing',
    component: BlogLanding,
    meta: {
      title: 'Blog & Panduan Wisata Jawa Timur, Travel Malang Juanda & Sewa Mobil',
      description: 'Panduan lengkap travel Malang Juanda 24 jam, perbandingan Puncak B29 vs Bromo, tips trekking Tumpak Sewu, East Java Overland ke Bali, dan tips memilih armada rombongan.',
      keywords: 'blog gunz travel, panduan travel malang juanda, panduan wisata bromo tumpak sewu b29, east java overland guide',
    },
  },
  {
    path: '/blog/:slug/',
    alias: '/blog/:slug',
    name: 'blog-post',
    component: BlogPost,
    meta: {
      title: 'Artikel Panduan Perjalanan',
      description: 'Baca panduan lengkap wisata Jawa Timur, travel Malang Juanda, dan sewa mobil dari Gunz Travel.',
    },
  },
  {
    path: '/tentang-kami/',
    alias: '/tentang-kami',
    name: 'tentang-kami',
    component: AboutPolicyPage,
    meta: {
      title: 'Tentang Gunz Travel Malang, Kebijakan Pemesanan & Privasi',
      description: 'Profil resmi Gunz Travel Malang (Jl. Cokroaminoto No.43 Klojen), ketentuan booking travel Malang Juanda & sewa mobil lepas kunci, serta kebijakan privasi pelanggan.',
    },
  },
  {
    path: '/contact/',
    alias: '/contact',
    name: 'contact',
    component: ContactPage,
    meta: {
      title: 'Hubungi Gunz Travel Malang - Telepon, WhatsApp & Alamat Pool Resmi',
      description: 'Hubungi Gunz Travel Malang di 0818-0509-3192 atau WhatsApp 24 jam. Alamat kantor resmi di Jl. Cokroaminoto No.43, Klojen, Kota Malang dekat Stasiun Kota Baru.',
    },
  },
  {
    path: '/kontak/',
    alias: '/kontak',
    redirect: '/contact/',
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage,
    meta: {
      title: '404 - Halaman Tidak Ditemukan',
      description: 'Maaf, halaman yang Anda cari tidak ditemukan di Gunz Travel.',
      noindex: true,
    },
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

router.afterEach(async (to) => {
  if (typeof window !== 'undefined') {
    window.__GUNZ_PRERENDER_READY__ = false
  }

  const baseUrl = 'https://gunztravel.com'
  const rawTitle = typeof to.meta?.title === 'string' ? to.meta.title.trim() : ''
  const fullTitle = rawTitle ? `${rawTitle} | ${siteName}` : siteName
  const desc = typeof to.meta?.description === 'string' ? to.meta.description.trim() : ''
  const keywords = typeof to.meta?.keywords === 'string' ? to.meta.keywords.trim() : ''
  const ogImageRaw = to.meta?.ogImage || '/logo-gunz-travel.webp'
  const ogImageUrl = /^https?:\/\//i.test(ogImageRaw) ? ogImageRaw : baseUrl + ogImageRaw
  const normalizedPath = to.path === '/' ? '/' : to.path.endsWith('/') ? to.path : `${to.path}/`
  const isNoindex = Boolean(to.meta?.noindex) || to.name === 'not-found'

  document.title = fullTitle
  setRobotsMeta(isNoindex ? 'noindex, nofollow' : 'index, follow')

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
  setMeta('property', 'og:type', to.name === 'blog-post' ? 'article' : 'website')
  setMeta('property', 'og:url', baseUrl + normalizedPath)
  setMeta('property', 'og:image', ogImageUrl)
  setMeta('property', 'og:site_name', siteName)
  setMeta('property', 'og:locale', 'id_ID')
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:title', fullTitle)
  setMeta('name', 'twitter:description', desc)
  setMeta('name', 'twitter:image', ogImageUrl)

  let canonical = document.querySelector('link[rel="canonical"]')
  if (isNoindex) {
    canonical?.remove()
  } else {
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', baseUrl + normalizedPath)
  }

  // Track virtual pageview on SPA transitions (skip during headless prerender)
  if (typeof window !== 'undefined' && !window.__PRERENDER__ && typeof window.gtag === 'function') {
    window.gtag('config', 'AW-16762703567', {
      page_path: to.path,
      page_title: document.title,
    })
  }

  // Wait for component mount, DOM flush, and route-level schema hooks before marking prerender ready
  await nextTick()
  setTimeout(() => {
    if (typeof window !== 'undefined') {
      window.__GUNZ_PRERENDER_READY__ = true
    }
    document.dispatchEvent(new Event('x-app-rendered'))
  }, 200)
})

export default router

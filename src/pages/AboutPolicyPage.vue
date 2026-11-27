<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faArrowUpRightFromSquare,
  faCircleCheck,
  faClock,
  faLocationDot,
  faPhone,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons'
import { BUSINESS_ENTITY, buildWaUrl } from '../data/businessEntity'
import { tourCrossLinks } from '../data/tours'
import { useLang } from '../composables/useLang'
import { buildBreadcrumbSchema, buildWebPageSchema, removeJsonLd, setJsonLd } from '../composables/useSeoSchema'

const { isEn, t } = useLang()

const waHref = computed(() =>
  buildWaUrl(
    isEn.value
      ? 'Hello Gunz Travel, I would like to ask about booking terms, schedules, or available vehicles.'
      : 'Halo Gunz Travel, saya ingin bertanya tentang profil layanan, jadwal travel, atau ketentuan booking.',
  ),
)

const canonicalUrl = `${BUSINESS_ENTITY.baseUrl}/tentang-kami/`

onMounted(() => {
  const breadcrumbId = `${canonicalUrl}#breadcrumb`
  setJsonLd('ld-about-page', {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...buildWebPageSchema({
          url: canonicalUrl,
          name: 'Tentang Gunz Travel Malang, Kebijakan Pemesanan & Privasi',
          description:
            'Informasi resmi Gunz Travel Malang: profil layanan travel antar jemput Malang-Juanda, sewa mobil, kebijakan pemesanan & penjadwalan ulang, serta kebijakan privasi pelanggan.',
          breadcrumbId,
        }),
        '@type': 'AboutPage',
      },
      buildBreadcrumbSchema(
        [
          { name: 'Home', url: `${BUSINESS_ENTITY.baseUrl}/` },
          { name: 'Tentang Kami', url: canonicalUrl },
        ],
        breadcrumbId,
      ),
    ],
  })
})

onUnmounted(() => {
  removeJsonLd('ld-about-page')
})
</script>

<template>
  <main class="overflow-x-hidden">
    <section class="hero-grid border-b border-slate-200/70 bg-white py-8 sm:py-12 lg:py-16">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav class="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600" aria-label="Breadcrumb">
          <router-link to="/" class="hover:text-brand-800">Home</router-link>
          <span>/</span>
          <span class="text-slate-900">{{ t('Tentang Kami & Kebijakan', 'About Us & Policies') }}</span>
        </nav>

        <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
          {{ t('Profil Resmi & Transparansi Layanan', 'Official Profile & Service Standards') }}
        </p>
        <h1 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          {{ t('Tentang Gunz Travel Malang', 'About Gunz Travel Malang') }}
        </h1>
        <p class="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
          {{
            t(
              'Gunz Travel adalah penyedia jasa transportasi darat dari Kota Malang yang melayani travel antar jemput alamat Malang – Bandara Juanda & Surabaya, sewa mobil lepas kunci maupun dengan driver, serta perjalanan wisata Jawa Timur.',
              'Gunz Travel is a Malang-based ground transport operator providing 24/7 Malang – Juanda Airport & Surabaya shuttles, self-drive or chauffeur car rentals, and custom East Java tour transport.',
            )
          }}
        </p>
      </div>
    </section>

    <!-- Official Identity & NAP Card -->
    <section class="py-10 lg:py-14">
      <div class="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-8">
          <h2 class="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ t('Identitas Usaha & Kontak Resmi', 'Official Business Identity & Contact') }}
          </h2>
          <dl class="mt-4 grid gap-4 sm:grid-cols-2">
            <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <dt class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
                {{ t('Nama Usaha', 'Brand Name') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">Gunz Travel (Gunz Travel Malang)</dd>
            </div>
            <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <dt class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
                {{ t('Telepon & WhatsApp Resmi', 'Official Phone & WhatsApp') }}
              </dt>
              <dd class="mt-1 text-sm font-black text-slate-950">
                <a href="tel:+6281805093192" class="hover:text-brand-800 hover:underline">
                  {{ t('0818-0509-3192', '+62 818-0509-3192') }}
                </a>
              </dd>
            </div>
            <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <dt class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
                {{ t('Alamat Pool / Kantor', 'Office & Pool Location') }}
              </dt>
              <dd class="mt-1 text-sm font-semibold text-slate-800">
                <span class="inline-flex items-start gap-2">
                  <font-awesome-icon :icon="faLocationDot" class="mt-1 shrink-0 text-brand-700" />
                  <span>Jl. Cokroaminoto No.43, Klojen, Kota Malang, Jawa Timur 65111</span>
                </span>
              </dd>
            </div>
            <div class="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <dt class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
                {{ t('Jam Layanan Admin', 'Admin Operating Hours') }}
              </dt>
              <dd class="mt-1 text-sm font-semibold text-slate-800">
                <span class="inline-flex items-start gap-2">
                  <font-awesome-icon :icon="faClock" class="mt-1 shrink-0 text-brand-700" />
                  <span>{{ t('WhatsApp 24 jam by reservation', '24/7 WhatsApp support by reservation') }}</span>
                </span>
              </dd>
            </div>
          </dl>

          <div class="mt-5 flex flex-wrap gap-2.5">
            <a
              :href="BUSINESS_ENTITY.mapsUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-900 transition hover:border-brand-700 hover:text-brand-800"
            >
              <span>{{ t('Verifikasi Lokasi di Google Maps', 'Verify Location on Google Maps') }}</span>
              <font-awesome-icon :icon="faArrowUpRightFromSquare" class="text-xs" />
            </a>
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white"
            >
              <font-awesome-icon :icon="faWhatsapp" />
              <span>{{ t('Chat Admin Resmi', 'Chat Official Admin') }}</span>
            </a>
            <a
              href="tel:+6281805093192"
              class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-900 transition hover:bg-slate-50"
            >
              <font-awesome-icon :icon="faPhone" class="text-xs text-brand-700" />
              <span>0818-0509-3192</span>
            </a>
          </div>
        </div>

        <!-- Booking & Operational Policy -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <div class="inline-flex items-center gap-2 rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800">
            <font-awesome-icon :icon="faShieldHalved" />
            {{ t('Kebijakan Pemesanan & Operasional', 'Booking & Operational Policy') }}
          </div>
          <h2 class="mt-3 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ t('Ketentuan Layanan & Pemesanan Pelanggan', 'Service & Reservation Guidelines') }}
          </h2>
          <ul class="mt-4 space-y-3 text-sm leading-6 text-slate-700">
            <li class="flex items-start gap-2.5">
              <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
              <span>
                <strong>{{ t('Konfirmasi Tarif Sebelum Berangkat:', 'Pre-Departure Rate Confirmation:') }}</strong>
                {{
                  t(
                    'Seluruh tarif reguler, carter drop, sewa mobil, maupun paket wisata dikonfirmasi secara transparan melalui admin WhatsApp sebelum keberangkatan berdasarkan rute, titik jemput, dan jenis armada.',
                    'All shuttle, private charter, car rental, and tour rates are confirmed in writing via official WhatsApp prior to departure based on pickup area, date, and vehicle type.',
                  )
                }}
              </span>
            </li>
            <li class="flex items-start gap-2.5">
              <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
              <span>
                <strong>{{ t('Ketentuan Sewa Lepas Kunci:', 'Self-Drive Verification Terms:') }}</strong>
                {{
                  t(
                    'Sewa mobil lepas kunci untuk unit city car / MPV (seperti Brio, Ayla, Avanza, Innova) memerlukan verifikasi dokumen identitas asli (e-KTP, SIM A aktif, dan dokumen pendukung) sebelum serah terima unit.',
                    'Self-drive rentals for eligible city cars and MPVs require verification of original ID/passport, valid driving license, and booking confirmation before vehicle handover.',
                  )
                }}
              </span>
            </li>
            <li class="flex items-start gap-2.5">
              <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
              <span>
                <strong>{{ t('Penyesuaian Jadwal Penerbangan / Kereta:', 'Flight & Train Schedule Changes:') }}</strong>
                {{
                  t(
                    'Jika ada perubahan jam penerbangan atau keterlambatan kedatangan, pelanggan dapat segera menghubungi admin WhatsApp/telepon agar penjemputan dikoordinasikan ulang sesuai ketersediaan unit.',
                    'If your flight or train schedule changes, contact our 24/7 WhatsApp/phone team promptly so driver pickup timing can be adjusted where vehicle availability permits.',
                  )
                }}
              </span>
            </li>
          </ul>
        </div>

        <!-- Privacy Policy -->
        <div id="privasi" class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <h2 class="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            {{ t('Kebijakan Privasi Data Pemesanan', 'Customer Privacy Policy') }}
          </h2>
          <div class="mt-3 space-y-3 text-sm leading-7 text-slate-600">
            <p>
              {{
                t(
                  'Website gunztravel.com tidak menyimpan data kartu kredit maupun akun login pengguna di server aplikasi. Data perjalanan yang Anda isikan pada form cek cepat (layanan, tanggal, jumlah penumpang, dan titik jemput/tujuan) hanya diformat ke tautan pesan WhatsApp resmi (+62 818-0509-3192) saat Anda menekan tombol kirim.',
                  'gunztravel.com does not store payment card data or user accounts on the website. Trip details entered into quick booking forms are formatted strictly into your direct WhatsApp inquiry to our official number (+62 818-0509-3192).',
                )
              }}
            </p>
            <p>
              {{
                t(
                  'Informasi nama, nomor WhatsApp, alamat jemput, dan dokumen verifikasi (khusus sewa lepas kunci) digunakan semata-mata untuk koordinasi penjemputan, verifikasi serah terima armada, dan komunikasi layanan selama perjalanan berlangsung.',
                  'Contact details, pickup addresses, and verification documents (for self-drive rentals) are used exclusively for pickup coordination, rental verification, and trip support.',
                )
              }}
            </p>
            <p>
              {{
                t(
                  'Situs ini menggunakan Google Tag Manager / Google Ads conversion tag untuk mengukur efektivitas klik konsultasi WhatsApp dan telepon tanpa menjual data pribadi pengunjung ke pihak ketiga.',
                  'This site uses standard analytics and conversion measurement tags solely to evaluate WhatsApp and phone inquiry performance without selling visitor data to third parties.',
                )
              }}
            </p>
          </div>
        </div>

        <!-- Internal Links -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
            {{ t('Jelajahi Layanan Gunz Travel', 'Explore Gunz Travel Services') }}
          </p>
          <div class="mt-3.5 flex flex-wrap gap-2">
            <router-link to="/travel-malang-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Malang Juanda</router-link>
            <router-link to="/travel-malang-surabaya/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Malang Surabaya</router-link>
            <router-link to="/sewa-mobil-malang/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">{{ t('Sewa Mobil Malang', 'Malang Car Rental') }}</router-link>
            <router-link to="/paket-wisata/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">{{ t('Katalog Paket Wisata', 'All Tour Packages') }}</router-link>
            <router-link to="/blog/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-200">Blog</router-link>
            <router-link to="/contact/" class="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-200">{{ t('Hubungi Kami', 'Contact') }}</router-link>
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

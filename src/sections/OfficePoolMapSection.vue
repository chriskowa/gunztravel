<script setup>
import { computed } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faArrowUpRightFromSquare, faClock, faLocationDot, faStar } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'

const { t } = useLang()

const props = defineProps({
  waHref: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    default: '',
  },
})

const resolvedTitle = computed(
  () => props.title || t('Lokasi Pool & Kantor Gunz Travel Malang', 'Gunz Travel Malang Office & Pool'),
)
const resolvedSubtitle = computed(
  () =>
    props.subtitle ||
    t(
      'Berlokasi di pusat Kota Malang (Klojen), dekat Stasiun Malang Kota Baru. Siap jemput langsung ke rumah, hotel, atau stasiun di Malang, Batu, dan Singosari.',
      'Centrally located in Klojen, Malang near Malang Kota Baru Station. Direct hotel, station, and home pickup across Malang, Batu, and Singosari.',
    ),
)

const mapsUrl = 'https://share.google/XVfAGbT1kTYnMESGD'
</script>

<template>
  <section id="lokasi-kantor" class="border-t border-slate-100 bg-white py-10 lg:py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-8">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
            {{ t('Kantor Resmi & Google Maps', 'Official Office & Google Maps') }}
          </p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {{ resolvedTitle }}
          </h2>
          <p class="mt-2.5 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            {{ resolvedSubtitle }}
          </p>

          <div class="mt-5 space-y-2.5 rounded-2xl border border-slate-200 bg-[#fffdf7] p-4 text-sm sm:p-5">
            <div class="flex items-start gap-3">
              <font-awesome-icon :icon="faLocationDot" class="mt-1 shrink-0 text-brand-700" />
              <div>
                <p class="font-black text-slate-950">Jl. Cokroaminoto No.43, Klojen, Kota Malang 65111</p>
                <p class="mt-0.5 text-xs text-slate-600">
                  {{ t('Dekat Stasiun Malang Kota Baru & pusat hotel Malang', 'Near Malang Kota Baru Station & downtown hotels') }}
                </p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <font-awesome-icon :icon="faClock" class="mt-1 shrink-0 text-brand-700" />
              <p class="font-semibold text-slate-800">
                {{ t('Admin WhatsApp 24 Jam (Keberangkatan terjadwal mulai 01.00 - 21.00 WIB)', '24/7 WhatsApp Admin (Scheduled departures 01:00 - 21:00 WIB)') }}
              </p>
            </div>
            <div class="flex items-start gap-3">
              <font-awesome-icon :icon="faStar" class="mt-1 shrink-0 text-brand-700" />
              <div>
                <a :href="mapsUrl" target="_blank" rel="noopener" class="font-extrabold text-brand-800 hover:underline">
                  {{ t('Lihat Profil & Ulasan Google Maps', 'View Google Maps Profile & Reviews') }}
                  <font-awesome-icon :icon="faArrowUpRightFromSquare" class="ml-1 text-xs" />
                </a>
                <p class="mt-0.5 text-xs text-slate-600">
                  {{ t('Cek rute, foto pool, dan ulasan asli penumpang', 'Check directions, pool photos, and verified guest reviews') }}
                </p>
              </div>
            </div>
          </div>

          <div class="mt-5 flex flex-wrap gap-2.5">
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="cta-glow inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white sm:flex-initial"
            >
              <font-awesome-icon :icon="faWhatsapp" />
              {{ t('Chat WhatsApp Admin', 'Chat Admin on WhatsApp') }}
            </a>
            <a
              :href="mapsUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-900 transition hover:bg-slate-50 sm:flex-initial"
            >
              {{ t('Buka Rute Maps', 'Open Maps Directions') }}
              <font-awesome-icon :icon="faArrowUpRightFromSquare" class="text-xs" />
            </a>
          </div>
        </div>

        <div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-soft">
          <iframe
            :title="t('Peta Lokasi Kantor Gunz Travel Malang', 'Gunz Travel Malang Office Map')"
            src="https://maps.google.com/maps?q=Jl.+Cokroaminoto+No.43,+Klojen,+Kota+Malang&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="320"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="h-[260px] w-full border-0 sm:h-[360px]"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

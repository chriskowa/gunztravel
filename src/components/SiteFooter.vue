<script setup>
import { cityTransfers } from '../data/cityTransfers'
import { computed } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faPhone } from '@fortawesome/free-solid-svg-icons'
import { useLang } from '../composables/useLang'

const { isEn, t } = useLang()

const year = new Date().getFullYear()
const phone = '6281805093192'

const waHref = computed(() => {
  const text = isEn.value
    ? 'Hello Gunz Travel, I would like to inquire about airport transfer, car rental, or tour packages.'
    : 'Halo Gunz Travel, saya ingin bertanya tentang layanan travel, sewa mobil, atau paket wisata.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})
</script>

<template>
  <div>
    <footer class="border-t border-slate-200 bg-white px-4 py-10 lg:px-6 lg:py-12">
      <div class="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-5">
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white ring-2 ring-brand-300">
              <img
                :src="$asset('logo-gunz-travel-sm.webp')"
                alt="Logo Gunz Travel"
                class="h-full w-full object-contain p-1"
                width="40"
                height="40"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <p class="font-black text-slate-950">Gunz Travel</p>
              <p class="text-xs font-semibold text-slate-600">Travel · Rental · Tour</p>
            </div>
          </div>
          <p class="mt-4 max-w-md text-sm leading-6 text-slate-600">
            {{
              t(
                'Melayani travel Malang Juanda 24 jam, travel Malang Surabaya, sewa mobil Malang (lepas kunci & driver), serta paket wisata Bromo, B29 Lumajang, Tumpak Sewu, Kawah Ijen, Pantai Selatan Malang, dan Ranu Regulo.',
                'Providing 24/7 Malang-Juanda Airport transfer, Malang-Surabaya shuttle, Malang car rental, and East Java tours to Mount Bromo, Savana, B29 Peak, Tumpak Sewu Waterfall, and Mount Ijen.'
              )
            }}
          </p>
          <div class="mt-4 grid gap-1.5 text-sm text-slate-700">
            <p class="font-bold text-slate-950">{{ t('Kontak & Alamat', 'Contact & Pool Address') }}</p>
            <a class="font-semibold hover:text-brand-800 hover:underline" href="tel:+6281805093192">{{ t('Telepon: 0818-0509-3192', 'Phone: +62 818-0509-3192') }}</a>
            <a class="font-semibold hover:text-brand-800 hover:underline" :href="waHref" target="_blank" rel="noopener">{{ t('Chat WhatsApp Admin (24 Jam)', 'WhatsApp Admin (24/7)') }}</a>
            <a
              class="text-slate-600 hover:text-brand-800 hover:underline"
              href="https://share.google/XVfAGbT1kTYnMESGD"
              target="_blank"
              rel="noopener"
            >
              Jl. Cokroaminoto No.43, Klojen, Malang ({{ t('Lihat di Google Maps', 'Open Google Maps') }})
            </a>
          </div>
        </div>

        <div>
          <p class="font-black text-slate-950">{{ t('Layanan Travel', 'Shuttle Routes') }}</p>
          <nav class="mt-3 grid gap-2 text-sm text-slate-600" aria-label="Layanan Travel">
            <router-link class="hover:text-brand-800 hover:underline" to="/travel-malang-juanda/">Travel Malang Juanda</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/travel-malang-surabaya/">Travel Malang Surabaya</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/travel-juanda-malang/">Travel Juanda Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/travel-batu-juanda/">Travel Batu Juanda</router-link>
            <router-link v-for="trip in cityTransfers" :key="trip.path" :to="trip.path" class="hover:text-brand-800 hover:underline">Travel {{ trip.from }} ? {{ trip.to }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-mobil-malang/">{{ t('Sewa Mobil Malang', 'Malang Car Rental') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/blog/">{{ t('Blog & Panduan', 'Blog & Guides') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/tentang-kami/">{{ t('Tentang Kami & Kebijakan', 'About & Policies') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/contact/">{{ t('Hubungi Kami', 'Contact Us') }}</router-link>
          </nav>
        </div>

        <div>
          <p class="font-black text-slate-950">{{ t('Sewa Kendaraan', 'Car Rental Fleet') }}</p>
          <nav class="mt-3 grid gap-2 text-sm text-slate-600" aria-label="Sewa Kendaraan">
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-brio-ayla-malang/">Sewa Brio / Ayla Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-avanza-malang/">Sewa Avanza Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-innova-reborn-malang/">Sewa Innova Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-alphard-vellfire-malang/">Sewa Alphard Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-pajero-fortuner-malang/">Sewa Pajero Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-hiace-malang/">Sewa Hiace Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-elf-malang/">Sewa Elf Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-bus-pariwisata-malang/">Sewa Bus Pariwisata Malang</router-link>
          </nav>
        </div>

        <div>
          <p class="font-black text-slate-950">{{ t('Paket Wisata', 'Tour Packages') }}</p>
          <nav class="mt-3 grid gap-2 text-sm text-slate-600" aria-label="Paket Wisata">
            <router-link class="font-bold text-brand-800 hover:underline" to="/paket-wisata/">{{ t('Semua Paket Wisata (Filter)', 'All Tour Packages') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-bromo/">{{ t('Paket Wisata Bromo', 'Mount Bromo Tour') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-fun-trail-savana-bromo/">Fun Trail Savana Bromo</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-b29-lumajang/">{{ t('Paket Wisata B29 Lumajang', 'B29 Peak Lumajang') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-tumpak-sewu/">{{ t('Paket Wisata Tumpak Sewu', 'Tumpak Sewu Waterfall') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-kawah-ijen/">{{ t('Paket Wisata Kawah Ijen', 'Mount Ijen Blue Fire') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-bromo-tumpak-sewu-ijen/">Tour Bromo - Sewu - Ijen</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-pantai-selatan-malang/">{{ t('Wisata Pantai Selatan Malang', 'South Malang Beaches') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-tanjung-penyu/">{{ t('Travel & Wisata Tanjung Penyu', 'Tanjung Penyu Beach') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-ranu-regulo/">Ranu Regulo Semeru</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/city-tour-malang-batu/">{{ t('City Tour Malang Batu', 'Malang Batu City Tour') }}</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/wisata-religi-malang/">{{ t('Wisata Religi & Ziarah Wali', 'Religious & Pilgrimage Tour') }}</router-link>
          </nav>
        </div>
      </div>

      <div class="mx-auto mt-8 max-w-7xl border-t border-slate-200 pt-5 text-xs text-slate-600 sm:text-sm">
        <p>© <span>{{ year }}</span> Gunz Travel. All rights reserved.</p>
      </div>
    </footer>

    <!-- Mobile Floating Action Bar (WhatsApp Primary + Call Secondary) -->
    <div class="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-2xl backdrop-blur-sm md:hidden">
      <div class="mx-auto flex max-w-md items-center gap-2">
        <a
          :href="waHref"
          target="_blank"
          rel="noopener"
          class="cta-glow flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-black text-ink-900 transition hover:bg-ink-900 hover:text-white"
        >
          <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
          <span>{{ t('Chat WhatsApp', 'WhatsApp Us') }}</span>
        </a>
        <a
          href="tel:+6281805093192"
          class="flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-900 transition hover:bg-slate-100"
        >
          <font-awesome-icon :icon="faPhone" class="text-xs text-brand-800" />
          <span>{{ t('Telepon', 'Call') }}</span>
        </a>
      </div>
    </div>
  </div>
</template>

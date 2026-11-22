<script setup>
import { computed } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'

const year = new Date().getFullYear()
const phone = '6281805093192'

const waHref = computed(() => {
  const text = 'Halo Gunz Travel, saya ingin bertanya tentang layanan travel, sewa mobil, atau paket wisata.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})
</script>

<template>
  <div>
    <footer class="border-t border-slate-200 bg-white px-4 py-12 lg:px-6">
      <div class="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-5">
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3">
            <div
              class="logo-mark-shadow flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl bg-white ring-2 ring-brand-300"
            >
              <img
                :src="$asset('logo-gunz-travel.webp')"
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
          <p class="mt-4 max-w-md text-sm leading-7 text-slate-600">
            Melayani <strong>travel Malang Juanda 24 jam</strong>, <strong>travel Malang Surabaya</strong>, sewa mobil Malang dengan driver,
            serta paket wisata <strong>Bromo, Puncak B29 Lumajang, Tumpak Sewu, Kawah Ijen, Pantai Selatan Malang</strong>, dan <strong>Ranu Regulo</strong>.
          </p>
          <div class="mt-5 grid gap-1.5 text-sm text-slate-700">
            <p class="font-bold text-slate-950">Kontak &amp; Alamat</p>
            <a class="font-semibold hover:text-brand-800 hover:underline" href="tel:+6281805093192">Telepon: 0818-0509-3192</a>
            <a class="font-semibold hover:text-brand-800 hover:underline" :href="waHref" target="_blank" rel="noopener">Chat WhatsApp Admin (24 Jam)</a>
            <p class="text-slate-600">Jl. Cokroaminoto No.43, Klojen, Kota Malang</p>
          </div>
        </div>

        <div>
          <p class="font-black text-slate-950">Layanan Travel</p>
          <nav class="mt-3.5 grid gap-2 text-sm text-slate-600" aria-label="Layanan Travel">
            <router-link class="hover:text-brand-800 hover:underline" to="/travel-malang-juanda/">Travel Malang Juanda</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/travel-malang-surabaya/">Travel Malang Surabaya</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/travel-juanda-malang/">Travel Juanda Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/travel-batu-juanda/">Travel Batu Juanda</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-mobil-malang/">Sewa Mobil Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/blog">Blog &amp; Artikel</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/contact/">Hubungi Kami</router-link>
          </nav>
        </div>

        <div>
          <p class="font-black text-slate-950">Sewa Kendaraan</p>
          <nav class="mt-3.5 grid gap-2 text-sm text-slate-600" aria-label="Sewa Kendaraan">
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-avanza-malang/">Sewa Avanza Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-innova-reborn-malang/">Sewa Innova Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-alphard-vellfire-malang/">Sewa Alphard Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-pajero-fortuner-malang/">Sewa Pajero Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-hiace-malang/">Sewa Hiace Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/sewa-elf-malang/">Sewa Elf Malang</router-link>
          </nav>
        </div>

        <div>
          <p class="font-black text-slate-950">Paket Wisata</p>
          <nav class="mt-3.5 grid gap-2 text-sm text-slate-600" aria-label="Paket Wisata">
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-bromo/">Paket Wisata Bromo</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-b29-lumajang/">Paket Wisata B29 Lumajang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-tumpak-sewu/">Paket Wisata Tumpak Sewu</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-kawah-ijen/">Paket Wisata Kawah Ijen</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-bromo-tumpak-sewu-ijen/">Tour Bromo - Sewu - Ijen</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-pantai-selatan-malang/">Wisata Pantai Selatan Malang</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/paket-wisata-ranu-regulo/">Paket Wisata Ranu Regulo</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/city-tour-malang-batu/">City Tour Malang Batu</router-link>
            <router-link class="hover:text-brand-800 hover:underline" to="/wisata-religi-malang/">Wisata Religi Malang</router-link>
          </nav>
        </div>
      </div>

      <div class="mx-auto mt-10 max-w-7xl border-t border-slate-200 pt-6 text-sm text-slate-600">
        <p>© <span>{{ year }}</span> Gunz Travel. All rights reserved.</p>
      </div>
    </footer>

    <!-- Mobile Floating WhatsApp CTA Bar (Mandatory on Mobile) -->
    <div class="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-sm md:hidden">
      <a
        :href="waHref"
        target="_blank"
        rel="noopener"
        class="cta-glow flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-5 py-3.5 text-sm font-black text-ink-900 transition hover:bg-ink-900 hover:text-white"
      >
        <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
        <span>Pesan via WhatsApp</span>
      </a>
    </div>
  </div>
</template>

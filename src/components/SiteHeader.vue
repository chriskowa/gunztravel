<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useLang } from '../composables/useLang'

const { lang, isEn, setLang, t } = useLang()

const phone = '6281805093192'
const mobileMenu = ref(false)

const links = computed(() => [
  { label: t('Layanan', 'Services'), to: { path: '/', hash: '#layanan' } },
  { label: t('Paket Wisata', 'Tours'), to: '/paket-wisata/' },
  { label: t('Armada', 'Fleet'), to: { path: '/', hash: '#armada' } },
  { label: t('Harga', 'Rates'), to: { path: '/', hash: '#harga' } },
  { label: 'FAQ', to: { path: '/', hash: '#faq' } },
])

const waHref = computed(() => {
  const text = isEn.value
    ? 'Hello Gunz Travel, I would like to inquire about airport transfer, car rental, or tour packages.'
    : 'Halo Gunz Travel, saya ingin bertanya tentang layanan travel, sewa mobil, atau paket wisata.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function closeMobileMenu() {
  mobileMenu.value = false
}

function handleKeydown(e) {
  if (e.key === 'Escape' && mobileMenu.value) {
    closeMobileMenu()
  }
}

watch(mobileMenu, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div>
    <header class="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 glass">
      <div class="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
        <div class="hidden border-b border-slate-100 py-1.5 lg:block">
          <div class="flex items-center justify-between text-xs font-medium text-slate-600">
            <p class="truncate">Gunz Travel &amp; Tourism · Jl. Cokroaminoto No.43, Klojen, Malang</p>
            <div class="flex items-center gap-5">
              <a class="font-bold text-slate-800 hover:text-brand-800" href="tel:+6281805093192">0818-0509-3192</a>
              <span class="hidden xl:inline text-slate-500">{{ t('24 Jam by Reservation', '24/7 by Reservation') }}</span>
            </div>
          </div>
        </div>

        <nav class="flex items-center justify-between gap-2 py-2.5 lg:py-3" aria-label="Navigasi utama">
          <router-link to="/" class="flex items-center gap-2.5" aria-label="Gunz Travel beranda" @click="closeMobileMenu">
            <div class="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white ring-2 ring-brand-300 sm:h-10 sm:w-10">
              <img
                :src="$asset('logo-gunz-travel-sm.webp')"
                alt="Logo Gunz Travel"
                class="h-full w-full object-contain p-1"
                width="40"
                height="40"
                loading="eager"
                decoding="async"
              />
            </div>
            <div class="leading-tight">
              <p class="text-sm font-black tracking-tight text-slate-950 sm:text-base">Gunz Travel</p>
              <p class="text-[11px] font-semibold text-slate-600">Travel · Rental · Tour</p>
            </div>
          </router-link>

          <div class="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50/80 p-1 text-sm font-semibold text-slate-700 lg:flex">
            <router-link
              v-for="link in links"
              :key="link.label"
              class="rounded-lg px-3.5 py-2 transition hover:bg-white hover:text-brand-800"
              :to="link.to"
            >
              {{ link.label }}
            </router-link>
            <router-link class="rounded-lg px-3.5 py-2 transition hover:bg-white hover:text-brand-800" to="/blog/">Blog</router-link>
          </div>

          <div class="flex items-center gap-2">
            <!-- Language Switcher (Always visible on mobile & desktop) -->
            <div
              class="inline-flex h-10 items-center rounded-xl border border-slate-300 bg-slate-50 p-0.5 text-xs font-extrabold"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                class="flex h-full min-w-[36px] items-center justify-center rounded-lg px-2 transition"
                :class="lang === 'id' ? 'bg-ink-900 text-white' : 'text-slate-600 hover:text-slate-950'"
                @click="setLang('id')"
              >
                ID
              </button>
              <button
                type="button"
                class="flex h-full min-w-[36px] items-center justify-center rounded-lg px-2 transition"
                :class="lang === 'en' ? 'bg-ink-900 text-white' : 'text-slate-600 hover:text-slate-950'"
                @click="setLang('en')"
              >
                EN
              </button>
            </div>

            <a
              href="tel:+6281805093192"
              class="hidden h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 transition hover:border-brand-700 hover:bg-brand-50 hover:text-brand-800 lg:inline-flex"
            >
              {{ t('Telepon', 'Call') }}
            </a>
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="cta-glow hidden h-10 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:inline-flex"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span>{{ t('Chat WhatsApp', 'WhatsApp Us') }}</span>
            </a>
            <button
              class="inline-flex h-10 min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-800 lg:hidden"
              type="button"
              :aria-label="t('Buka menu navigasi', 'Open navigation menu')"
              :aria-expanded="mobileMenu"
              @click="mobileMenu = true"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span>Menu</span>
            </button>
          </div>
        </nav>
      </div>
    </header>

    <div v-show="mobileMenu" class="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu navigasi">
      <div class="absolute inset-0 bg-slate-950/50" @click="closeMobileMenu"></div>
      <div class="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl">
        <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div class="flex items-center gap-2.5">
            <div class="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white ring-2 ring-brand-300">
              <img
                :src="$asset('logo-gunz-travel-sm.webp')"
                alt="Logo Gunz Travel"
                class="h-full w-full object-contain p-1"
                width="36"
                height="36"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="leading-tight">
              <p class="text-sm font-black text-slate-950">Gunz Travel</p>
              <p class="text-xs font-semibold text-slate-600">Travel · Rental · Tour</p>
            </div>
          </div>
          <button
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800"
            type="button"
            :aria-label="t('Tutup menu', 'Close menu')"
            @click="closeMobileMenu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="flex-1 overflow-y-auto px-5 py-5">
          <div class="grid gap-2 text-sm font-bold text-slate-800">
            <router-link
              v-for="link in links"
              :key="link.label"
              :to="link.to"
              class="flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 hover:border-brand-300 hover:bg-brand-50"
              @click="closeMobileMenu"
            >
              {{ link.label }}
            </router-link>
            <router-link
              to="/blog/"
              class="flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 hover:border-brand-300 hover:bg-brand-50"
              @click="closeMobileMenu"
            >
              {{ t('Blog & Panduan', 'Blog & Guides') }}
            </router-link>
            <router-link
              to="/contact/"
              class="flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 hover:border-brand-300 hover:bg-brand-50"
              @click="closeMobileMenu"
            >
              {{ t('Kontak & Lokasi', 'Contact & Pool Map') }}
            </router-link>
          </div>

          <div class="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p class="text-xs font-extrabold uppercase tracking-wide text-brand-800">{{ t('Kontak cepat', 'Quick contact') }}</p>
            <p class="mt-1 text-sm font-semibold text-slate-700">
              {{ t('Respon cepat via WhatsApp, booking 24 jam by reservation.', 'Fast response via WhatsApp, 24/7 by reservation.') }}
            </p>
            <div class="mt-3.5 grid gap-2">
              <a
                :href="waHref"
                target="_blank"
                rel="noopener"
                class="cta-glow inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 text-sm font-black text-ink-900 hover:bg-ink-900 hover:text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                {{ t('Chat WhatsApp', 'WhatsApp Us') }}
              </a>
              <a
                href="tel:+6281805093192"
                class="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 hover:border-brand-700 hover:bg-brand-50"
              >
                {{ t('Telepon 0818-0509-3192', 'Call +62 818-0509-3192') }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

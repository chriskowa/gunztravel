<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCalendarDays,
  faChevronRight,
  faClock,
  faFolderOpen,
  faSearch,
} from '@fortawesome/free-solid-svg-icons'
import { formatIndonesianDate, getSortedBlogPosts } from '../data/blogPosts'
import { tourCrossLinks } from '../data/tours'
import { useLang } from '../composables/useLang'

const { t } = useLang()
const searchQuery = ref('')
const activeCategory = ref('Semua')
const brokenImages = reactive({})

const sortedPosts = computed(() => getSortedBlogPosts())

const categories = computed(() => {
  const unique = Array.from(new Set(sortedPosts.value.map((p) => p.category)))
  return ['Semua', ...unique]
})

const filteredPosts = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()
  return sortedPosts.value.filter((post) => {
    const matchCategory = activeCategory.value === 'Semua' || post.category === activeCategory.value
    if (!matchCategory) return false
    if (!query) return true
    return (
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query) ||
      (post.keywords || '').toLowerCase().includes(query)
    )
  })
})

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
  const baseUrl = 'https://gunztravel.com'
  setJsonLd('ld-blog-collection', {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${baseUrl}/blog/#webpage`,
    name: 'Blog & Panduan Wisata Jawa Timur Gunz Travel',
    url: `${baseUrl}/blog/`,
    isPartOf: { '@id': `${baseUrl}/#website` },
    about: { '@id': `${baseUrl}/#organization` },
    description: 'Kumpulan panduan travel Malang Juanda, sewa mobil Malang, wisata Bromo, Puncak B29 Lumajang, Tumpak Sewu, dan Kawah Ijen.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: sortedPosts.value.map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${baseUrl}/blog/${post.slug}/`,
        name: post.title,
      })),
    },
  })

  setJsonLd('ld-breadcrumb-blog', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog/` },
    ],
  })
})

onUnmounted(() => {
  document.getElementById('ld-blog-collection')?.remove()
  document.getElementById('ld-breadcrumb-blog')?.remove()
})
</script>

<template>
  <main class="overflow-x-hidden">
    <!-- Hero -->
    <section class="hero-grid border-b border-slate-200/70 bg-white py-8 sm:py-12 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-3xl">
            <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">
              {{ t('Jurnal & Panduan Wisata', 'Travel Journal & Guides') }}
            </p>
            <h1 class="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {{ t('Blog Gunz Travel Malang', 'Gunz Travel Guides & Tips') }}
            </h1>
            <p class="mt-3 text-sm leading-6 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
              {{
                t(
                  'Panduan praktis seputar Travel Malang Juanda 24 Jam, Puncak B29 Lumajang, Tumpak Sewu, Kawah Ijen, hingga tips sewa mobil di Malang.',
                  'Practical travel guides covering Juanda Airport shuttles, Mount Bromo, B29 Peak, Tumpak Sewu Waterfall, and Ijen Crater overland routes.',
                )
              }}
            </p>
          </div>

          <div class="w-full lg:max-w-xs">
            <div class="flex items-center rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-1 transition focus-within:border-brand-700 focus-within:bg-white">
              <font-awesome-icon :icon="faSearch" class="text-xs text-slate-500" />
              <input
                v-model="searchQuery"
                type="search"
                :placeholder="t('Cari panduan Bromo, Juanda...', 'Search Bromo, Juanda, Ijen...')"
                :aria-label="t('Cari artikel blog', 'Search articles')"
                class="h-10 w-full bg-transparent pl-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="min-h-[40px] rounded-xl px-4 py-2 text-xs font-extrabold transition"
            :class="
              activeCategory === cat
                ? 'bg-ink-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800'
            "
            @click="activeCategory = cat"
          >
            {{ cat === 'Semua' ? t('Semua', 'All') : cat }}
          </button>
        </div>
      </div>
    </section>

    <!-- Articles Grid -->
    <section class="py-10 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div v-if="filteredPosts.length === 0" class="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-800">
            <font-awesome-icon :icon="faSearch" />
          </div>
          <h2 class="mt-4 text-xl font-black text-slate-950">{{ t('Artikel Tidak Ditemukan', 'No Articles Found') }}</h2>
          <p class="mt-1.5 text-sm text-slate-600">
            {{ t('Coba kata kunci lain atau pilih kategori Semua untuk melihat seluruh panduan perjalanan.', 'Try another search keyword or reset category filters.') }}
          </p>
          <button
            type="button"
            class="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-800 transition hover:bg-brand-50 hover:text-brand-800"
            @click="searchQuery = ''; activeCategory = 'Semua'"
          >
            {{ t('Tampilkan Semua Artikel', 'Show All Articles') }}
          </button>
        </div>

        <div v-else class="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          <router-link
            v-for="post in filteredPosts"
            :key="post.slug"
            :to="`/blog/${post.slug}/`"
            class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
          >
            <div class="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <img
                v-if="post.image && !brokenImages[post.slug]"
                :src="$asset(post.image)"
                :alt="post.imageAlt || post.title"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                @error="brokenImages[post.slug] = true"
              />
              <div v-else class="flex h-full w-full items-center justify-center bg-ink-900 p-6 text-center text-white">
                <span class="text-sm font-black text-brand-300">{{ post.category }}</span>
              </div>
              <span class="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-2.5 py-1 text-xs font-extrabold text-ink-900 shadow-sm">
                <font-awesome-icon :icon="faFolderOpen" class="text-[10px]" />
                {{ post.category }}
              </span>
            </div>

            <div class="flex flex-1 flex-col p-4 sm:p-6">
              <div class="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-500">
                <span class="inline-flex items-center gap-1.5">
                  <font-awesome-icon :icon="faCalendarDays" />
                  {{ formatIndonesianDate(post.date) }}
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <font-awesome-icon :icon="faClock" />
                  {{ post.readMinutes }} {{ t('menit baca', 'min read') }}
                </span>
              </div>

              <h2 class="mt-2.5 text-lg font-black leading-snug text-slate-950 transition group-hover:text-brand-800 sm:text-xl">
                {{ post.title }}
              </h2>

              <p class="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
                {{ post.excerpt }}
              </p>

              <div class="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-sm font-extrabold text-brand-800">
                <span>{{ post.lang === 'en' ? 'Read Full Guide' : t('Baca Panduan', 'Read Guide') }}</span>
                <font-awesome-icon :icon="faChevronRight" class="h-3 w-3 transition group-hover:translate-x-0.5" />
              </div>
            </div>
          </router-link>
        </div>

        <!-- Service Crosslinks Directory -->
        <div class="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
            {{ t('Layanan Travel, Sewa Mobil & Paket Wisata', 'Travel, Car Rental & Tour Packages') }}
          </p>
          <div class="mt-3.5 flex flex-wrap gap-2">
            <router-link to="/travel-malang-juanda/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Malang Juanda</router-link>
            <router-link to="/travel-malang-surabaya/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Malang Surabaya</router-link>
            <router-link to="/sewa-mobil-malang/" class="rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">{{ t('Sewa Mobil Malang', 'Malang Car Rental') }}</router-link>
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

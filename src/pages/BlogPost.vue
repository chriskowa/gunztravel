<script setup>
import { computed, onUnmounted, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faArrowLeft,
  faCalendarDays,
  faChevronRight,
  faCircleCheck,
  faClock,
  faFolderOpen,
} from '@fortawesome/free-solid-svg-icons'
import { formatIndonesianDate, getPostBySlug, getSortedBlogPosts } from '../data/blogPosts'
import { tourCrossLinks } from '../data/tours'
import { useLang } from '../composables/useLang'
import { setRobotsMeta } from '../composables/useSeoSchema'

const { t } = useLang()
const route = useRoute()
const phone = '6281805093192'
const siteUrl = 'https://gunztravel.com'
const siteName = 'Gunz Travel'
const heroOk = ref(true)
const brokenGallery = ref({})

const post = computed(() => getPostBySlug(String(route.params.slug || '')))

const recentPosts = computed(() => {
  const orderedAll = getSortedBlogPosts()
  const idx = orderedAll.findIndex((p) => p.slug === post.value?.slug)
  if (idx === -1) return orderedAll.slice(0, 5)
  const ordered = [
    ...orderedAll.slice(idx + 1),
    ...orderedAll.slice(0, idx),
  ]
  const currentCat = post.value?.category
  const sameCat = ordered.filter((p) => p.category === currentCat)
  const otherCat = ordered.filter((p) => p.category !== currentCat)
  return [...sameCat.slice(0, 3), ...otherCat].slice(0, 5)
})

const waHref = computed(() => {
  if (!post.value) return `https://wa.me/${phone}`
  const text =
    post.value.lang === 'en'
      ? `Hello Gunz Travel, I just read "${post.value.title}" on your website and would like to inquire about booking.`
      : `Halo Gunz Travel, saya baru membaca panduan "${post.value.title}" dan ingin tanya jadwal serta harga.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function resolveImageUrl(img) {
  if (!img) return `${siteUrl}/logo-gunz-travel.webp`
  if (/^https?:\/\//i.test(img)) return img
  return `${siteUrl}${img.startsWith('/') ? img : '/' + img}`
}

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

function updateSeo(p) {
  if (!p) {
    document.title = 'Artikel Tidak Ditemukan | Gunz Travel'
    setRobotsMeta('noindex, nofollow')
    document.querySelector('link[rel="canonical"]')?.remove()
    return
  }
  setRobotsMeta('index, follow')
  const imageUrl = resolveImageUrl(p.image)
  const pageUrl = `${siteUrl}/blog/${p.slug}/`
  const fullTitle = `${p.metaTitle || p.title} | ${siteName}`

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

  setMeta('name', 'description', p.metaDescription || p.excerpt || '')
  setMeta('property', 'og:type', 'article')
  setMeta('property', 'og:title', fullTitle)
  setMeta('property', 'og:description', p.metaDescription || p.excerpt || '')
  setMeta('property', 'og:url', pageUrl)
  setMeta('property', 'og:image', imageUrl)
  setMeta('name', 'twitter:title', fullTitle)
  setMeta('name', 'twitter:description', p.metaDescription || p.excerpt || '')
  setMeta('name', 'twitter:image', imageUrl)

  let canonicalEl = document.querySelector('link[rel="canonical"]')
  if (!canonicalEl) {
    canonicalEl = document.createElement('link')
    canonicalEl.setAttribute('rel', 'canonical')
    document.head.appendChild(canonicalEl)
  }
  canonicalEl.setAttribute('href', pageUrl)

  setJsonLd('ld-blog-post-detail', {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.metaDescription,
    image: [imageUrl],
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: p.lang === 'en' ? 'en' : 'id',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    author: { '@id': `${siteUrl}/#organization` },
    publisher: { '@id': `${siteUrl}/#organization` },
  })

  setJsonLd('ld-breadcrumb-blog-post', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog/` },
      { '@type': 'ListItem', position: 3, name: p.title, item: pageUrl },
    ],
  })
}

watchEffect(() => {
  heroOk.value = true
  brokenGallery.value = {}
  updateSeo(post.value)
})

onUnmounted(() => {
  document.getElementById('ld-blog-post-detail')?.remove()
  document.getElementById('ld-breadcrumb-blog-post')?.remove()
})
</script>

<template>
  <main class="overflow-x-hidden py-8 lg:py-14">
    <!-- Not Found Fallback -->
    <section v-if="!post" class="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 lg:px-8">
      <div class="rounded-2xl border border-slate-200 bg-white p-8 shadow-soft">
        <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-700">404 · Blog</p>
        <h1 class="mt-3 text-2xl font-black text-slate-950">{{ t('Artikel Tidak Ditemukan', 'Article Not Found') }}</h1>
        <p class="mt-2 text-sm text-slate-600">
          {{ t('Maaf, panduan yang Anda cari tidak tersedia. Lihat daftar artikel terbaru dari Gunz Travel di halaman blog.', 'Sorry, this travel guide could not be found. Browse our latest articles on the blog.') }}
        </p>
        <router-link
          to="/blog/"
          class="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white"
        >
          <font-awesome-icon :icon="faArrowLeft" />
          {{ t('Kembali ke Daftar Blog', 'Back to Blog') }}
        </router-link>
      </div>
    </section>

    <!-- Article Content -->
    <div v-else class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav class="mb-5 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600" aria-label="Breadcrumb">
        <router-link to="/" class="hover:text-brand-800">Home</router-link>
        <span>/</span>
        <router-link to="/blog/" class="hover:text-brand-800">Blog</router-link>
        <span>/</span>
        <span class="truncate text-slate-900">{{ post.title }}</span>
      </nav>

      <div class="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
        <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-8 lg:p-10">
          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-flex items-center gap-1.5 rounded-xl bg-brand-100 px-3 py-1 text-xs font-extrabold text-brand-800">
              <font-awesome-icon :icon="faFolderOpen" class="text-[10px]" />
              {{ post.category }}
            </span>
            <span class="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
              <font-awesome-icon :icon="faClock" />
              {{ post.lang === 'en' ? `${post.readMinutes} min read` : `${post.readMinutes} menit baca` }}
            </span>
          </div>

          <h1 class="mt-3 text-2xl font-black leading-tight text-slate-950 sm:text-4xl">
            {{ post.title }}
          </h1>

          <div class="mt-4 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-4 text-xs font-bold text-slate-600 sm:text-sm">
            <span class="inline-flex items-center gap-2">
              <font-awesome-icon :icon="faCalendarDays" class="text-brand-700" />
              {{ formatIndonesianDate(post.date) }}
            </span>
          </div>

          <div v-if="post.image && heroOk" class="mt-6 overflow-hidden rounded-2xl bg-slate-100">
            <img
              :src="$asset(post.image)"
              :alt="post.imageAlt || post.title"
              class="max-h-[400px] w-full object-cover"
              loading="eager"
              decoding="async"
              referrerpolicy="no-referrer"
              @error="heroOk = false"
            />
          </div>

          <p class="mt-5 rounded-xl border-l-4 border-brand-500 bg-brand-50/50 p-4 text-sm font-semibold leading-6 text-slate-800 sm:text-base sm:leading-7">
            {{ post.excerpt }}
          </p>

          <div class="mt-7 space-y-7">
            <section v-for="(sec, idx) in post.sections" :key="idx">
              <h2 class="text-lg font-black leading-snug text-slate-950 sm:text-2xl">
                {{ sec.heading }}
              </h2>
              <p
                v-for="(para, pIdx) in sec.paragraphs || []"
                :key="pIdx"
                class="mt-2.5 text-sm leading-7 text-slate-700 sm:text-base"
              >
                {{ para }}
              </p>
              <ul v-if="sec.bullets?.length" class="mt-3.5 space-y-2">
                <li
                  v-for="(item, bIdx) in sec.bullets"
                  :key="bIdx"
                  class="flex items-start gap-2.5 text-sm leading-6 text-slate-700 sm:text-base"
                >
                  <font-awesome-icon :icon="faCircleCheck" class="mt-1 shrink-0 text-brand-700" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </section>
          </div>

          <div v-if="post.gallery?.length" class="mt-8 grid gap-3 sm:grid-cols-3">
            <figure
              v-for="(img, gIdx) in post.gallery"
              v-show="!brokenGallery[gIdx]"
              :key="img.src + gIdx"
              class="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
            >
              <img
                :src="$asset(img.src)"
                :alt="img.alt || post.title"
                class="h-40 w-full object-cover"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                @error="brokenGallery[gIdx] = true"
              />
              <figcaption v-if="img.caption" class="px-3 py-2 text-xs font-semibold text-slate-600">
                {{ img.caption }}
              </figcaption>
            </figure>
          </div>

          <div v-if="post.relatedLinks?.length" class="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p class="text-xs font-extrabold uppercase tracking-wider text-brand-700">
              {{ post.lang === 'en' ? 'Recommended Services & Tours' : t('Layanan & Paket Terkait', 'Related Services & Tours') }}
            </p>
            <div class="mt-3.5 grid gap-2.5 sm:grid-cols-2">
              <router-link
                v-for="item in post.relatedLinks"
                :key="item.to"
                :to="item.to"
                class="group flex min-h-[46px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-900 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800"
              >
                <span>{{ item.label }}</span>
                <font-awesome-icon :icon="faChevronRight" class="h-3 w-3 text-brand-700 transition group-hover:translate-x-0.5" />
              </router-link>
            </div>
          </div>
        </article>

        <!-- Sidebar -->
        <aside class="space-y-5 lg:sticky lg:top-24">
          <div class="rounded-2xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 p-6 text-ink-900 shadow-soft">
            <span class="inline-block rounded-xl bg-ink-900 px-3 py-1 text-xs font-extrabold text-white">
              Gunz Travel Malang
            </span>
            <h2 class="mt-3.5 text-xl font-black leading-tight text-ink-900">
              {{ post.lang === 'en' ? 'Need a Private Driver or Tour?' : t('Siap Berangkat atau Konsultasi Rute?', 'Ready to Book or Need Advice?') }}
            </h2>
            <p class="mt-2 text-xs leading-6 text-ink-900/90 sm:text-sm">
              {{
                post.lang === 'en'
                  ? 'Gunz Travel provides private Mount Bromo, Tumpak Sewu & Mount Ijen tours from Malang/Surabaya to Bali.'
                  : t('Gunz Travel melayani Travel Malang Juanda 24 Jam, Sewa Mobil Malang, serta paket Bromo, B29, Tumpak Sewu & Ijen.', 'Gunz Travel offers 24/7 Juanda Airport travel, Malang car rentals, and East Java private tours.')
              }}
            </p>
            <a
              :href="waHref"
              target="_blank"
              rel="noopener"
              class="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-black text-white transition hover:bg-white hover:text-ink-900"
            >
              <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
              <span>{{ post.lang === 'en' ? 'Chat on WhatsApp' : t('Hubungi Admin via WhatsApp', 'Chat on WhatsApp') }}</span>
            </a>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 class="border-b border-slate-100 pb-3 text-base font-black text-slate-950">
              {{ t('Panduan Lainnya', 'More Travel Guides') }}
            </h2>
            <div class="mt-3.5 divide-y divide-slate-100">
              <router-link
                v-for="recent in recentPosts"
                :key="recent.slug"
                :to="`/blog/${recent.slug}/`"
                class="group block py-3 first:pt-0 last:pb-0"
              >
                <p class="text-[11px] font-extrabold uppercase tracking-wide text-brand-700">{{ recent.category }}</p>
                <p class="mt-1 text-sm font-extrabold leading-snug text-slate-900 transition group-hover:text-brand-800">
                  {{ recent.title }}
                </p>
              </router-link>
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 class="border-b border-slate-100 pb-3 text-base font-black text-slate-950">
              {{ t('Layanan & Paket Wisata', 'Services & Tour Packages') }}
            </h2>
            <nav class="mt-3.5 flex flex-wrap gap-1.5" aria-label="Layanan dan Paket Wisata Gunz Travel">
              <router-link to="/travel-malang-juanda/" class="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Malang Juanda</router-link>
              <router-link to="/travel-juanda-malang/" class="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Juanda Malang</router-link>
              <router-link to="/travel-batu-juanda/" class="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Batu Juanda</router-link>
              <router-link to="/travel-malang-surabaya/" class="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">Travel Malang Surabaya</router-link>
              <router-link to="/sewa-mobil-malang/" class="rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-800 ring-1 ring-brand-200 hover:bg-brand-100">{{ t('Sewa Mobil Malang', 'Malang Car Rental') }}</router-link>
              <router-link to="/blog/" class="rounded-xl bg-ink-900 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-brand-600">{{ t('Semua Panduan Blog', 'All Travel Guides') }}</router-link>
              <router-link
                v-for="link in tourCrossLinks"
                :key="link.to"
                :to="link.to"
                class="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 hover:bg-slate-200"
              >
                {{ link.label }}
              </router-link>
            </nav>
          </div>
        </aside>
      </div>
    </div>
  </main>
</template>

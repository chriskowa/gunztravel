import { tourRouteMetaList } from './tourRoutesMeta.js'
import { blogPosts } from './blogPosts.js'
import { cityTransfers } from './cityTransfers.js'
import { SURABAYA_AREAS } from './surabayaAreas.js'

export const BASE_URL = 'https://gunztravel.com'

export const CORE_ROUTES = [
  ...cityTransfers.map(({ path }) => ({ path, priority: '0.8', changefreq: 'weekly' })),
  ...SURABAYA_AREAS.map(({ path }) => ({ path, priority: '0.8', changefreq: 'weekly' })),
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/travel-malang-juanda/', priority: '0.9', changefreq: 'weekly' },
  { path: '/travel-malang-surabaya/', priority: '0.9', changefreq: 'weekly' },
  { path: '/travel-juanda-malang/', priority: '0.8', changefreq: 'weekly' },
  { path: '/travel-batu-juanda/', priority: '0.8', changefreq: 'weekly' },
  { path: '/sewa-mobil-malang/', priority: '0.9', changefreq: 'weekly' },
  { path: '/sewa-brio-ayla-malang/', priority: '0.8', changefreq: 'weekly' },
  { path: '/sewa-avanza-malang/', priority: '0.7', changefreq: 'monthly' },
  { path: '/sewa-innova-reborn-malang/', priority: '0.7', changefreq: 'monthly' },
  { path: '/sewa-alphard-vellfire-malang/', priority: '0.7', changefreq: 'monthly' },
  { path: '/sewa-pajero-fortuner-malang/', priority: '0.7', changefreq: 'monthly' },
  { path: '/sewa-hiace-malang/', priority: '0.7', changefreq: 'monthly' },
  { path: '/sewa-elf-malang/', priority: '0.7', changefreq: 'monthly' },
  { path: '/sewa-bus-pariwisata-malang/', priority: '0.8', changefreq: 'weekly' },
  { path: '/paket-wisata/', priority: '0.9', changefreq: 'weekly' },
]

export const TOUR_ROUTES = tourRouteMetaList.map((t) => ({
  path: t.path,
  priority: t.tourKey === 'bromo' || t.tourKey === 'funTrailSavanaBromo' || t.tourKey === 'tumpakSewu' || t.tourKey === 'kawahIjen' || t.tourKey === 'eastJavaOverland' ? '0.9' : '0.8',
  changefreq: 'weekly',
}))

export const BLOG_ROUTES = [
  { path: '/blog/', priority: '0.8', changefreq: 'weekly' },
  ...blogPosts.map((p) => ({
    path: `/blog/${p.slug}/`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: p.date,
  })),
]

export const TRUST_ROUTES = [
  { path: '/tentang-kami/', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact/', priority: '0.7', changefreq: 'monthly' },
]

export const INDEXABLE_ROUTES = [
  ...CORE_ROUTES,
  ...TOUR_ROUTES,
  ...BLOG_ROUTES,
  ...TRUST_ROUTES,
]

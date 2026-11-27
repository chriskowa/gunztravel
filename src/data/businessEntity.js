export const BUSINESS_ENTITY = {
  brandName: 'Gunz Travel',
  legalAlternateNames: ['Gunz Travel Malang', 'Gunz Travel & Tour Malang'],
  baseUrl: 'https://gunztravel.com',
  phoneRaw: '6281805093192',
  phoneE164: '+6281805093192',
  phoneDisplayId: '0818-0509-3192',
  phoneDisplayIntl: '+62 818-0509-3192',
  mapsUrl: 'https://share.google/XVfAGbT1kTYnMESGD',
  logoUrl: 'https://gunztravel.com/logo-gunz-travel.webp',
  address: {
    streetAddress: 'Jl. Cokroaminoto No.43',
    addressLocality: 'Klojen, Kota Malang',
    addressRegion: 'Jawa Timur',
    postalCode: '65111',
    addressCountry: 'ID',
  },
  addressSingleLine: 'Jl. Cokroaminoto No.43, Klojen, Kota Malang 65111',
  geo: {
    latitude: '-7.9786',
    longitude: '112.6309',
  },
  sameAs: [
    'https://www.instagram.com/gunztravel/',
    'https://www.facebook.com/gunztravel/',
    'https://www.tiktok.com/@gunztravel',
  ],
  ids: {
    organization: 'https://gunztravel.com/#organization',
    website: 'https://gunztravel.com/#website',
  },
}

export function buildWaUrl(text = '') {
  if (!text) return `https://wa.me/${BUSINESS_ENTITY.phoneRaw}`
  return `https://wa.me/${BUSINESS_ENTITY.phoneRaw}?text=${encodeURIComponent(text)}`
}

export function resolveAbsoluteUrl(pathOrUrl = '') {
  const str = String(pathOrUrl || '').trim()
  if (!str) return BUSINESS_ENTITY.logoUrl
  if (/^https?:\/\//i.test(str)) return str
  return `${BUSINESS_ENTITY.baseUrl}${str.startsWith('/') ? '' : '/'}${str}`
}

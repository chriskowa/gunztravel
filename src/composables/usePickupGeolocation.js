import { ref } from 'vue'

/**
 * Fetch JSON with an abort timeout so slow geocoders never hang the booking form.
 * @param {string} url
 * @param {number} timeoutMs
 */
async function fetchJsonWithTimeout(url, timeoutMs = 6000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Join non-empty unique address segments into a concise pickup string.
 * @param {Array<string|undefined|null>} parts
 */
function formatUniqueAddress(parts) {
  const seen = new Set()
  const clean = []
  for (const raw of parts) {
    const val = String(raw || '').trim()
    if (!val) continue
    const key = val.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    clean.push(val)
  }
  return clean.join(', ')
}

/**
 * Resolve latitude/longitude into a readable Indonesian street/district address.
 * Falls back from OpenStreetMap Nominatim to BigDataCloud, then coordinates.
 * @param {number} lat
 * @param {number} lng
 */
export async function reverseGeocodeCoords(lat, lng) {
  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&zoom=18&addressdetails=1&accept-language=id`
    const data = await fetchJsonWithTimeout(nominatimUrl)
    const addr = data?.address || {}
    const street = [addr.road || addr.pedestrian || addr.residential, addr.house_number]
      .filter(Boolean)
      .join(' No. ')
    const area = addr.neighbourhood || addr.hamlet || addr.village || addr.suburb || addr.city_district
    const city = addr.city || addr.town || addr.municipality || addr.county || addr.state_district
    const concise = formatUniqueAddress([street, area, city])
    if (concise) return concise
    if (data?.display_name) {
      return data.display_name.split(',').slice(0, 4).map((s) => s.trim()).join(', ')
    }
  } catch {
    // Fall through to secondary reverse-geocoding provider.
  }

  try {
    const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lng)}&localityLanguage=id`
    const data = await fetchJsonWithTimeout(bdcUrl)
    const concise = formatUniqueAddress([data?.locality, data?.city, data?.principalSubdivision])
    if (concise) return concise
  } catch {
    // Fall back cleanly to GPS coordinates below.
  }

  return ''
}

/**
 * Composable for customer pickup address detection via browser Geolocation API.
 */
export function usePickupGeolocation(t) {
  const locating = ref(false)
  const locationError = ref('')
  const coords = ref(null)

  function clearCoords() {
    coords.value = null
  }

  function formatMapsUrl(point = coords.value) {
    if (!point) return ''
    return `https://maps.google.com/?q=${point.lat.toFixed(6)},${point.lng.toFixed(6)}`
  }

  function detectLocation(onDetected) {
    if (locating.value) return
    locationError.value = ''

    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      locationError.value = t(
        'Browser Anda tidak mendukung deteksi lokasi. Silakan ketik alamat jemput.',
        'Your browser does not support location detection. Please enter your pickup address.',
      )
      return
    }

    locating.value = true
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude
        const lng = pos.coords.longitude
        coords.value = { lat, lng }

        try {
          const resolved = await reverseGeocodeCoords(lat, lng)
          const label =
            resolved ||
            t(
              `Koordinat GPS (${lat.toFixed(5)}, ${lng.toFixed(5)})`,
              `GPS Coordinates (${lat.toFixed(5)}, ${lng.toFixed(5)})`,
            )
          onDetected?.(label, { lat, lng })
        } finally {
          locating.value = false
        }
      },
      (err) => {
        locating.value = false
        if (err?.code === 1) {
          locationError.value = t(
            'Izin lokasi ditolak di browser. Aktifkan izin lokasi atau ketik alamat jemput Anda.',
            'Location permission was denied. Enable location access or type your pickup address.',
          )
        } else if (err?.code === 2) {
          locationError.value = t(
            'Sinyal GPS/lokasi tidak tersedia saat ini. Silakan ketik alamat jemput Anda.',
            'Location signal is unavailable right now. Please type your pickup address.',
          )
        } else {
          locationError.value = t(
            'Waktu deteksi lokasi habis. Coba lagi atau ketik alamat jemput Anda.',
            'Location lookup timed out. Please try again or enter your pickup address.',
          )
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }

  return {
    locating,
    locationError,
    coords,
    clearCoords,
    formatMapsUrl,
    detectLocation,
  }
}

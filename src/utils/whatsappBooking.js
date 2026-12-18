export const GUNZ_WA_PHONE = '6281805093192'

/**
 * Format and open a WhatsApp booking inquiry from QuickBookingSection data.
 * Ensures vehicle choice, GPS pickup address, flight time, and popup-blocker fallback work consistently on every page.
 */
export function openWhatsAppBooking(booking, { isEn = false, introId = 'Halo Gunz Travel, saya ingin booking:', introEn = 'Hello Gunz Travel, I would like to book:' } = {}) {
  const carLine =
    booking.car && booking.car !== 'Belum memilih'
      ? isEn
        ? `- Vehicle: ${booking.car}`
        : `- Armada: ${booking.car}`
      : null

  const flightTimeLine = booking.flightTime
    ? `- ${booking.flightTimeLabel || (isEn ? 'Flight / Departure Time' : 'Jam Keberangkatan Pesawat')}: ${booking.flightTime} WIB`
    : null

  const paxClean = booking.passengers ? String(booking.passengers).trim() : ''
  const paxLine = isEn
    ? `- Passengers: ${paxClean ? `${paxClean} pax` : 'Not specified yet'}`
    : `- Penumpang: ${paxClean ? `${paxClean} orang` : 'Belum diisi'}`

  const lines = isEn
    ? [
        introEn,
        `- Service: ${booking.service || 'Travel Malang Juanda'}`,
        carLine,
        `- Pickup: ${booking.pickup || 'Not specified yet'}`,
        `- Destination: ${booking.destination || 'Not specified yet'}`,
        `- Date: ${booking.date || 'Flexible'}`,
        flightTimeLine,
        paxLine,
      ].filter(Boolean)
    : [
        introId,
        `- Layanan: ${booking.service || 'Travel Malang Juanda'}`,
        carLine,
        `- Jemput: ${booking.pickup || 'Belum diisi'}`,
        `- Tujuan: ${booking.destination || 'Belum diisi'}`,
        `- Tanggal: ${booking.date || 'Belum diisi'}`,
        flightTimeLine,
        paxLine,
      ].filter(Boolean)

  const url = `https://wa.me/${GUNZ_WA_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`
  const opened = window.open(url, '_blank', 'noopener')
  if (!opened) {
    window.location.href = url
  }
}

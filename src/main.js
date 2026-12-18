import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import router from './router'

const app = createApp(App)

app.config.globalProperties.$asset = (path = '') => {
  const str = String(path)
  if (/^https?:\/\//i.test(str)) return str
  const base = import.meta.env.BASE_URL || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanPath = str.replace(/^\//, '')
  return `${cleanBase}${cleanPath}`
}

const GADS_WA_CONVERSION_SEND_TO = 'AW-16762703567/IFGfCPHe_PMaEM-dirk-'

// Global conversion tracking for WhatsApp & Phone clicks (Google Ads + GTM)
if (typeof window !== 'undefined') {
  document.addEventListener('click', (event) => {
    const anchor = event.target?.closest?.('a[href]')
    if (!anchor) return

    const href = anchor.getAttribute('href') || ''
    const isWhatsApp = /wa\.me\/|api\.whatsapp\.com/i.test(href)
    const isPhone = /^tel:/i.test(href)

    if (!isWhatsApp && !isPhone) return

    const eventName = isWhatsApp ? 'whatsapp_click' : 'phone_click'
    const label = (anchor.textContent || '').trim().slice(0, 80) || eventName
    const pagePath = window.location.pathname

    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: eventName,
      page_path: pagePath,
      link_text: label,
      destination_url: href,
    })

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        page_path: pagePath,
        link_text: label,
        destination_url: href,
        transport_type: 'beacon',
      })
      window.gtag('event', 'conversion', {
        send_to: GADS_WA_CONVERSION_SEND_TO,
        transport_type: 'beacon',
      })
    }
  })
}

app.component('font-awesome-icon', FontAwesomeIcon).use(router)

router.isReady().then(() => {
  app.mount('#app')
})

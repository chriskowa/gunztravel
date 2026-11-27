<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { faArrowUpRightFromSquare, faStar, faXmark } from '@fortawesome/free-solid-svg-icons'
import { BUSINESS_ENTITY } from '../data/businessEntity'
import { useLang } from '../composables/useLang'

const { t } = useLang()

const STORAGE_KEY = 'gunz_review_prompt_until'
const SHOW_DELAY_MS = 40000
const DISMISS_COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000
const CLICK_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000

const isVisible = ref(false)
let showTimer = null

function hasActiveCooldown() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return false
    const until = Number(raw)
    return Number.isFinite(until) && Date.now() < until
  } catch {
    return false
  }
}

function saveCooldown(durationMs) {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now() + durationMs))
  } catch {
    // ignore storage errors in restricted environments
  }
}

function dismiss() {
  isVisible.value = false
  saveCooldown(DISMISS_COOLDOWN_MS)
}

function handleReviewClick() {
  saveCooldown(CLICK_COOLDOWN_MS)
  isVisible.value = false
  if (typeof window !== 'undefined' && !window.__PRERENDER__) {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: 'google_review_click',
      page_path: window.location.pathname,
    })
  }
}

function onKeydown(e) {
  if (e.key === 'Escape' && isVisible.value) {
    dismiss()
  }
}

onMounted(() => {
  if (typeof window === 'undefined' || window.__PRERENDER__) return
  if (hasActiveCooldown()) return

  window.addEventListener('keydown', onKeydown)
  showTimer = window.setTimeout(() => {
    isVisible.value = true
  }, SHOW_DELAY_MS)
})

onUnmounted(() => {
  if (showTimer !== null) {
    clearTimeout(showTimer)
    showTimer = null
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-4 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-3 opacity-0"
  >
    <aside
      v-if="isVisible"
      role="region"
      :aria-label="t('Ajakan beri ulasan Google Maps', 'Google Maps review prompt')"
      class="fixed bottom-[76px] left-3 right-3 z-40 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:left-auto sm:right-5 sm:w-[340px] md:bottom-6"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-2">
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
            <font-awesome-icon :icon="faStar" class="text-sm" />
          </span>
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">
            Google Maps
          </p>
        </div>

        <button
          type="button"
          :aria-label="t('Tutup ajakan ulasan', 'Dismiss review prompt')"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          @click="dismiss"
        >
          <font-awesome-icon :icon="faXmark" class="text-sm" />
        </button>
      </div>

      <p class="mt-2.5 text-sm font-black leading-snug text-slate-950">
        {{ t('Pernah berangkat bareng Gunz Travel?', 'Traveled with Gunz Travel?') }}
      </p>
      <p class="mt-1 text-xs leading-5 text-slate-600">
        {{
          t(
            'Bagikan pengalaman Anda di Google Maps, atau lihat ulasan asli penumpang kami.',
            'Share your honest feedback on Google Maps, or check real passenger reviews.',
          )
        }}
      </p>

      <div class="mt-3.5 flex items-center gap-2">
        <a
          :href="BUSINESS_ENTITY.mapsUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-4 py-2 text-xs font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white"
          @click="handleReviewClick"
        >
          <span>{{ t('Beri Ulasan', 'Write a Review') }}</span>
          <font-awesome-icon :icon="faArrowUpRightFromSquare" class="text-[11px]" />
        </a>
        <button
          type="button"
          class="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
          @click="dismiss"
        >
          {{ t('Nanti saja', 'Later') }}
        </button>
      </div>
    </aside>
  </Transition>
</template>

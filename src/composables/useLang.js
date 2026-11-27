import { computed, ref } from 'vue'

const STORAGE_KEY = 'gunz_lang'

function detectInitialLang() {
  if (typeof window === 'undefined') return 'id'
  try {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('lang')
    if (q === 'en' || q === 'id') {
      localStorage.setItem(STORAGE_KEY, q)
      return q
    }
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'id'
}

const lang = ref(detectInitialLang())

if (typeof document !== 'undefined') {
  document.documentElement.lang = lang.value
}

export function useLang() {
  const isEn = computed(() => lang.value === 'en')

  function setLang(nextLang) {
    const normalized = nextLang === 'en' ? 'en' : 'id'
    lang.value = normalized
    if (typeof document !== 'undefined') {
      document.documentElement.lang = normalized
    }
    try {
      localStorage.setItem(STORAGE_KEY, normalized)
    } catch {
      // Ignore storage errors
    }
  }

  function toggleLang() {
    setLang(lang.value === 'id' ? 'en' : 'id')
  }

  function t(idText, enText) {
    return lang.value === 'en' ? enText : idText
  }

  return {
    lang,
    isEn,
    setLang,
    toggleLang,
    t,
  }
}

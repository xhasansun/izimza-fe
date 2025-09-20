import { createI18n } from 'vue-i18n'
import tr from './tr.js'
import en from './en.js'

const messages = {
  tr,
  en
}

type Locale = 'tr' | 'en'

// Get saved language or default to Turkish
const savedLanguage = (localStorage.getItem('izimza_language') as Locale) || 'tr'

export const i18n = createI18n({
  legacy: false,
  locale: savedLanguage,
  fallbackLocale: 'tr',
  messages,
  globalInjection: true
})

// Language switcher helper
export const switchLanguage = (locale: Locale) => {
  i18n.global.locale.value = locale
  localStorage.setItem('izimza_language', locale)
}

export default i18n

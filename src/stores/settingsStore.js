import { defineStore } from 'pinia'
import { ref } from 'vue'
import i18n from '../i18n.js'

const getStoredValue = (key, allowedValues, fallback) => {
  const value = window.localStorage.getItem(key)
  return allowedValues.includes(value) ? value : fallback
}

export const useSettingsStore = defineStore('settings', () => {
  const theme = ref(getStoredValue('theme', ['dark', 'light'], 'dark'))
  const locale = ref(getStoredValue('locale', ['fa', 'en'], 'en'))

  function applyTheme() {
    document.documentElement.classList.toggle('dark', theme.value === 'dark')
    window.localStorage.setItem('theme', theme.value)
  }

  function applyLocale() {
    i18n.global.locale.value = locale.value
    document.documentElement.dir = locale.value === 'fa' ? 'rtl' : 'ltr'
    document.documentElement.lang = locale.value
    window.localStorage.setItem('locale', locale.value)
  }

  function applyPreferences() {
    applyTheme()
    applyLocale()
  }

  function setTheme(value) {
    if (!['dark', 'light'].includes(value)) {
      throw new Error(`Unsupported theme: ${value}`)
    }

    theme.value = value
    applyTheme()
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  function setLocale(value) {
    if (!['fa', 'en'].includes(value)) {
      throw new Error(`Unsupported locale: ${value}`)
    }

    locale.value = value
    applyLocale()
  }

  function toggleLocale() {
    setLocale(locale.value === 'fa' ? 'en' : 'fa')
  }

  return {
    theme,
    locale,
    applyPreferences,
    setTheme,
    toggleTheme,
    setLocale,
    toggleLocale,
  }
})

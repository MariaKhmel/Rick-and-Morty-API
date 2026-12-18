import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')

function readSaved() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function systemTheme() {
  return media.matches ? 'dark' : 'light'
}

// The current theme ('light' | 'dark'). A saved choice wins; without one the
// page follows the system theme, also when it changes later.
export function useTheme() {
  const [theme, setTheme] = useState(() => readSaved() ?? systemTheme())

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    const onChange = () => {
      if (!readSaved()) setTheme(systemTheme())
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  // Another open tab changed the saved theme: follow it here too.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.storageArea !== localStorage) return
      if (event.key !== STORAGE_KEY && event.key !== null) return // null: storage cleared
      setTheme(readSaved() ?? systemTheme())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggleTheme = useCallback(() => {
    const root = document.documentElement
    root.classList.add('theme-transition')
    setTimeout(() => root.classList.remove('theme-transition'), 250)

    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Storage blocked: the theme still switches, it just isn't remembered.
      }
      return next
    })
  }, [])

  return { theme, toggleTheme }
}

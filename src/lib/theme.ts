import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const storageKey = 'theme'

/** Browser toolbar colors; keep in step with --background in styles.css. */
export const themeColors: Record<Theme, string> = {
  dark: '#110e0b',
  light: '#f9f5f1',
}

/** Runs in <head>, so a saved light theme applies before the first paint. */
export const themeScript = `try{if(localStorage.getItem('${storageKey}')==='light')document.documentElement.dataset.theme='light'}catch{}`

function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributeFilter: ['data-theme'],
  })
  return () => observer.disconnect()
}

export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme, () => 'dark' as const)
}

export function setTheme(theme: Theme) {
  const apply = () => {
    document.documentElement.dataset.theme = theme
  }
  try {
    localStorage.setItem(storageKey, theme)
  } catch {
    // Storage can be blocked; the choice then lasts until the next page load.
  }
  if (
    'startViewTransition' in document &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    document.startViewTransition(apply)
  } else {
    apply()
  }
}

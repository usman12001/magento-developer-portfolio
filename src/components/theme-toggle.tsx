import { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import { setTheme, themeColors, useTheme } from '@/lib/theme'

export function ThemeToggle() {
  const theme = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', themeColors[theme])
  }, [theme])

  return (
    <button
      type="button"
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      onClick={() => setTheme(next)}
      className="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
    >
      {/* Icons follow the attribute, not React state, so neither flashes. */}
      <Sun aria-hidden="true" className="size-5 not-dark:hidden" />
      <Moon aria-hidden="true" className="size-5 dark:hidden" />
    </button>
  )
}

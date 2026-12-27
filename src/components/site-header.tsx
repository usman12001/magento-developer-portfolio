import { useEffect, useState } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'
import { profile } from '@/content'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/** Id of the section crossing the upper part of the viewport, if any. */
function useActiveSection() {
  const [active, setActive] = useState<string>()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) => {
            if (isIntersecting) return target.id
            return current === target.id ? undefined : current
          })
        }
      },
      { rootMargin: '-40% 0px -59% 0px' },
    )
    for (const { id } of links) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return active
}

export function SiteHeader() {
  const active = useActiveSection()

  return (
    <header className="sticky top-3 z-10 mx-auto max-w-content px-3 sm:top-4 sm:px-6">
      <div className="flex h-14 items-center justify-between rounded-full border border-foreground/12 bg-background/65 px-1.5 shadow-lg shadow-black/10 backdrop-blur-xl backdrop-saturate-150 sm:pl-6">
        <a
          href="#top"
          aria-label={`${profile.name}, back to top`}
          className="flex h-11 items-center font-display text-lg font-bold tracking-tight max-sm:hidden"
        >
          {profile.name}
        </a>
        <nav aria-label="Main" className="max-sm:grow sm:ml-auto">
          <ul className="flex max-sm:justify-between sm:gap-1">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="flex h-11 items-center rounded-full px-1.5 text-[0.8125rem] font-medium text-foreground/80 transition-colors hover:text-foreground aria-[current]:bg-foreground/10 aria-[current]:text-foreground min-[380px]:px-3 sm:px-4 sm:text-sm"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}

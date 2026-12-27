import { useEffect, useState } from 'react'
import { profile } from '@/content'

const { roles } = profile
const typeDelay = 65
const deleteDelay = 32
const holdDelay = 2200

/**
 * Types and deletes each role in turn. It starts from the complete first role,
 * which is also what shows without JavaScript or with reduced motion.
 */
export function TypedRoles({ paused }: { paused: boolean }) {
  const [{ role, length, deleting }, setState] = useState({
    role: 0,
    length: roles[0].length,
    deleting: false,
  })
  const text = roles[role]
  const complete = !deleting && length === text.length

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const delay = complete ? holdDelay : deleting ? deleteDelay : typeDelay
    const timer = setTimeout(() => {
      if (complete) setState({ role, length: length - 1, deleting: true })
      else if (!deleting) setState({ role, length: length + 1, deleting })
      else if (length > 0) setState({ role, length: length - 1, deleting })
      else
        setState({
          role: (role + 1) % roles.length,
          length: 1,
          deleting: false,
        })
    }, delay)
    return () => clearTimeout(timer)
  }, [role, length, deleting, complete, paused])

  return (
    <p className="font-display text-[clamp(1.25rem,6.4vw,2.25rem)] leading-tight font-bold tracking-tight whitespace-nowrap">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true">
        {/* The zero-width space keeps the line's height while it is empty. */}
        {text.slice(0, length)}
        {'\u200b'}
        <span className="caret ml-1 inline-block h-[0.95em] w-[0.09em] translate-y-[0.14em] bg-primary motion-reduce:hidden" />
      </span>
    </p>
  )
}

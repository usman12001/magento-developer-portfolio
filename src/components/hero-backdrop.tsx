import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

const glows = [
  { className: '-top-40 -right-24 size-[34rem] lg:size-[52rem]', seconds: 19 },
  { className: 'top-64 -left-48 size-[28rem] lg:size-[40rem]', seconds: 25 },
  {
    className: 'right-1/4 -bottom-40 size-[26rem] lg:size-[36rem]',
    seconds: 22,
  },
]

const symbols = [
  {
    text: '</>',
    className: 'top-[11%] right-[7%] text-4xl lg:text-6xl',
    seconds: 17,
  },
  {
    text: '{ }',
    className:
      'top-[41%] right-[12%] text-3xl lg:left-[44%] lg:right-auto lg:text-5xl',
    seconds: 21,
  },
  {
    text: '$',
    className:
      'top-[53%] right-[4%] text-4xl lg:top-[80%] lg:left-[36%] lg:right-auto lg:text-6xl',
    seconds: 15,
  },
  {
    text: '{ }',
    className: 'top-[82%] left-[6%] text-5xl max-lg:hidden',
    seconds: 23,
  },
  {
    text: '$',
    className: 'top-[14%] left-[2%] text-4xl max-lg:hidden',
    seconds: 18,
  },
  {
    text: '</>',
    className: 'top-[72%] left-[22%] text-4xl max-lg:hidden',
    seconds: 26,
  },
  {
    text: '$',
    className: 'top-[46%] right-[1.5%] text-5xl max-lg:hidden',
    seconds: 20,
  },
]

/** Negative delays start each loop partway through, so nothing moves in step. */
function timing(seconds: number, index: number) {
  return {
    animationDuration: `${seconds}s`,
    animationDelay: `${index * -7}s`,
  } satisfies CSSProperties
}

/** Decorative hero background. Only transforms move, so it stays cheap. */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 -z-10 overflow-hidden mask-b-from-75% select-none"
    >
      <div className="ambient ambient-gradient absolute inset-y-0 left-0 w-[200%]" />
      {glows.map(({ className, seconds }, index) => (
        <div
          key={className}
          style={timing(seconds, index)}
          className={cn(
            'ambient ambient-glow absolute rounded-full',
            className,
          )}
        />
      ))}
      {symbols.map(({ text, className, seconds }, index) => (
        <span
          key={className}
          style={timing(seconds, index)}
          className={cn(
            'ambient ambient-symbol absolute font-mono font-semibold whitespace-nowrap text-primary/30',
            className,
          )}
        >
          {text}
        </span>
      ))}
    </div>
  )
}

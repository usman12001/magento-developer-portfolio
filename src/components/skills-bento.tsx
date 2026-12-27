import type { ReactNode } from 'react'
import { skills } from '@/content'
import { cn } from '@/lib/utils'

type Skill = (typeof skills)[number]

function Code({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-xs text-primary sm:text-sm">
      {children}
    </span>
  )
}

const ease = 'transition-transform duration-500 ease-out'

/** Magento's layers, fanned out; they spread further apart on hover. */
function Layers() {
  const layers = [
    'translate-y-0 group-hover:translate-y-0',
    '-translate-y-6 group-hover:-translate-y-9 sm:-translate-y-8 sm:group-hover:-translate-y-12',
    '-translate-y-12 group-hover:-translate-y-18 sm:-translate-y-16 sm:group-hover:-translate-y-24',
  ]
  return (
    <span className="relative mx-auto mt-14 mb-4 block h-28 w-full max-w-80 sm:mt-24 sm:h-40">
      {layers.map((offset, index) => (
        <span
          key={offset}
          className={cn('absolute inset-0 block', ease, offset)}
        >
          <svg viewBox="0 0 320 160" className="size-full">
            <path
              d="M160 8 312 80 160 152 8 80Z"
              strokeWidth="2"
              strokeLinejoin="round"
              className={cn(
                'stroke-brand-foreground',
                index === 2
                  ? 'fill-brand-foreground'
                  : 'fill-brand-foreground/15',
              )}
            />
          </svg>
        </span>
      ))}
    </span>
  )
}

/** A child theme sitting over the parent theme it inherits from. */
function ThemeInheritance() {
  return (
    <span className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
      <span className="rounded-lg border border-dashed border-input px-3 py-2 text-muted-foreground">
        parent theme
      </span>
      <span className="h-px w-5 bg-input sm:w-10" />
      <span
        className={cn(
          'rounded-lg bg-brand px-3 py-2 text-brand-foreground group-hover:translate-x-2',
          ease,
        )}
      >
        child theme
      </span>
    </span>
  )
}

/** One layout at three viewport widths. */
function Viewports() {
  const frame = 'rounded-lg border-2 border-input bg-background p-2'
  const bar = 'block h-2 rounded-full bg-border'
  const tile = 'block rounded-sm bg-secondary'
  return (
    <span className="my-4 flex items-end gap-3 sm:gap-4">
      <span className={cn(frame, 'h-32 flex-[6] sm:h-52')}>
        <span className={cn(bar, 'w-1/3')} />
        <span className="mt-2 grid h-[calc(100%-1rem)] grid-cols-4 gap-2">
          <span className={cn(tile, 'col-span-2 bg-brand')} />
          <span className={tile} />
          <span className={tile} />
        </span>
      </span>
      <span
        className={cn(
          frame,
          'h-26 flex-[3] group-hover:-translate-y-2 sm:h-42',
          ease,
        )}
      >
        <span className={cn(bar, 'w-1/2')} />
        <span className="mt-2 grid h-[calc(100%-1rem)] grid-cols-2 gap-2">
          <span className={cn(tile, 'col-span-2 bg-brand')} />
          <span className={tile} />
          <span className={tile} />
        </span>
      </span>
      <span
        className={cn(
          frame,
          'h-20 flex-[1.6] group-hover:-translate-y-4 sm:h-32',
          ease,
        )}
      >
        <span className={cn(bar, 'w-2/3')} />
        <span className="mt-2 grid h-[calc(100%-1rem)] gap-2">
          <span className={cn(tile, 'bg-brand')} />
          <span className={tile} />
        </span>
      </span>
    </span>
  )
}

function Bars() {
  return (
    <span className="block w-full max-w-32 space-y-1.5">
      {['w-full', 'w-3/5', 'w-1/4'].map((width, index) => (
        <span
          key={width}
          className={cn(
            'block h-2 origin-left rounded-full group-hover:scale-x-75',
            ease,
            width,
            index === 2 ? 'bg-brand' : 'bg-input/60',
          )}
        />
      ))}
    </span>
  )
}

function Windows() {
  return (
    <span className="flex">
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className={cn(
            'block h-9 w-11 rounded-md border-2 border-input bg-card not-first:-ml-4 group-hover:not-first:translate-x-1',
            ease,
          )}
        >
          <span
            className={cn(
              'block h-2 border-b-2 border-input',
              index === 2 && 'bg-brand',
            )}
          />
        </span>
      ))}
    </span>
  )
}

function Circles() {
  return (
    <span className="flex">
      <span
        className={cn(
          'block size-9 rounded-full border-2 border-input group-hover:translate-x-1',
          ease,
        )}
      />
      <span
        className={cn(
          '-ml-3 block size-9 rounded-full bg-brand group-hover:-translate-x-1',
          ease,
        )}
      />
    </span>
  )
}

/** Decorative only: each one illustrates the skill, not a specific project. */
const visuals: Record<Skill, ReactNode> = {
  'Magento 2': <Layers />,
  'Magento Theme Customization': <ThemeInheritance />,
  PHP: <Code>{'<?php'}</Code>,
  'API Integration': <Code>/rest/V1</Code>,
  HTML: <Code>{'<main>'}</Code>,
  CSS: <Code>{'gap: 1rem;'}</Code>,
  'Responsive Design': <Viewports />,
  LESS: <Code>@import</Code>,
  JavaScript: <Code>{'() => {}'}</Code>,
  'Performance Optimization': <Bars />,
  'Cross-Browser Compatibility': <Windows />,
  Troubleshooting: <Code>exception.log</Code>,
  Teamwork: <Circles />,
}

const layout: Partial<Record<Skill, string>> = {
  'Magento 2':
    'min-[360px]:col-span-2 lg:row-span-2 border-transparent bg-brand bg-origin-border text-brand-foreground hover:border-transparent',
  'Magento Theme Customization': 'min-[360px]:col-span-2',
  'Responsive Design': 'min-[360px]:col-span-2 lg:row-span-2',
}

const titleSize: Partial<Record<Skill, string>> = {
  'Magento 2': 'text-5xl font-extrabold tracking-tight sm:text-7xl',
  'Magento Theme Customization':
    'text-2xl font-bold tracking-tight sm:text-3xl',
  'Responsive Design': 'text-2xl font-bold tracking-tight sm:text-4xl',
}

export function SkillsBento() {
  return (
    <ul className="grid auto-rows-[minmax(8.5rem,auto)] gap-3 min-[360px]:grid-cols-2 sm:auto-rows-[minmax(11rem,auto)] sm:gap-4 lg:grid-cols-4">
      {skills.map((skill) => (
        <li
          key={skill}
          className={cn(
            'reveal group flex flex-col justify-between gap-5 overflow-hidden rounded-3xl border bg-card p-4 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-primary sm:p-6',
            layout[skill],
          )}
        >
          <span aria-hidden="true" className="block">
            {visuals[skill]}
          </span>
          <h3
            className={cn(
              'font-display leading-tight',
              titleSize[skill] ?? 'font-semibold sm:text-xl',
            )}
          >
            {skill}
          </h3>
        </li>
      ))}
    </ul>
  )
}

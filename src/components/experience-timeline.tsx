import type { ReactNode } from 'react'
import { experience } from '@/content'

function Marker({
  dateTime,
  children,
}: {
  dateTime: string
  children: ReactNode
}) {
  return (
    <p className="relative font-display text-3xl leading-none font-bold tracking-tight sm:text-5xl">
      <span
        aria-hidden="true"
        className="absolute top-1/2 -left-8 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-background sm:-left-14 sm:size-5"
      />
      <time dateTime={dateTime}>{children}</time>
    </p>
  )
}

/** Each role runs from its start date down to its end date along one rail. */
export function ExperienceTimeline() {
  return (
    <ol className="space-y-16">
      {experience.map(({ role, company, location, start, end, duties }) => (
        <li
          key={`${company}-${start.dateTime}`}
          className="relative ml-2 pl-8 sm:ml-2.5 sm:pl-14"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-4 left-0 w-0.5 -translate-x-1/2 bg-border sm:inset-y-6"
          >
            <span className="timeline-fill block size-full bg-brand" />
          </span>
          <Marker dateTime={start.dateTime}>{start.label}</Marker>
          <article className="reveal my-8 rounded-3xl border bg-card p-5 transition-colors duration-300 hover:border-primary sm:my-10 sm:p-10">
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
              {role}
            </h3>
            <p className="mt-2 text-lg text-primary">
              {company}, {location}
            </p>
            <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
              {duties.map((duty) => (
                <li key={duty} className="border-t py-4 leading-relaxed">
                  {duty}
                </li>
              ))}
            </ul>
          </article>
          <Marker dateTime={end.dateTime}>{end.label}</Marker>
        </li>
      ))}
    </ol>
  )
}

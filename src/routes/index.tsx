import { useState, type CSSProperties } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowDown, Download, Pause, Play } from 'lucide-react'

import { ContactForm } from '@/components/contact-form'
import { ExperienceTimeline } from '@/components/experience-timeline'
import { HeroBackdrop } from '@/components/hero-backdrop'
import { SiteHeader } from '@/components/site-header'
import { SkillsBento } from '@/components/skills-bento'
import { ThemeBlueprint } from '@/components/theme-blueprint'
import { TypedRoles } from '@/components/typed-roles'
import { Button } from '@/components/ui/button'
import { cvUrl, profile, siteUrl, skills } from '@/content'
import { cn } from '@/lib/utils'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  knowsAbout: skills,
}

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [{ property: 'og:url', content: siteUrl }],
    links: [{ rel: 'canonical', href: siteUrl }],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(structuredData),
      },
    ],
  }),
  // The page only changes on deploy, and a deploy clears the CDN cache.
  headers: () => ({
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'Netlify-CDN-Cache-Control': 'public, max-age=31536000, durable',
  }),
  component: Home,
})

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-template={`Usman_Portfolio::${id}.phtml`}
    >
      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:py-24">
        {children}
      </div>
    </section>
  )
}

const headingClass =
  'font-display text-5xl leading-none font-extrabold tracking-[-0.03em] sm:text-7xl lg:text-8xl'

const actionClass =
  'h-13 rounded-full px-7 text-base font-semibold transition-[translate,filter,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_2.25rem_var(--glow)] focus-visible:shadow-[0_0_2.25rem_var(--glow)] active:translate-y-0 has-[>svg]:px-7'

function Home() {
  const [hints, setHints] = useState(false)
  const [paused, setPaused] = useState(false)

  return (
    <div id="top" data-hints={hints}>
      <SiteHeader />
      <main>
        <section
          aria-labelledby="hero-title"
          data-template="Usman_Portfolio::hero.phtml"
          data-motion={paused ? 'paused' : undefined}
          className="relative isolate"
        >
          <HeroBackdrop />
          <div className="mx-auto max-w-content px-4 pt-14 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
            <h1
              id="hero-title"
              className="font-display text-[clamp(4.25rem,23vw,11rem)] leading-[0.86] font-extrabold tracking-[-0.028em] lg:text-[clamp(8rem,14.8vw,12.25rem)] lg:whitespace-nowrap"
            >
              {profile.name.split(' ').map((word, index, words) => (
                <span
                  key={word}
                  style={{ '--delay': `${index * 150}ms` } as CSSProperties}
                  className={cn(
                    // Padding keeps the clipped gradient from cutting glyphs.
                    'enter-name inline-block pr-[0.04em] pb-[0.08em] max-lg:block',
                    index === words.length - 1 && 'text-brand',
                  )}
                >
                  {word}
                  {index < words.length - 1 && '\u00a0'}
                </span>
              ))}
            </h1>
            <div className="mt-8 grid items-start gap-14 lg:mt-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div
                  className="enter"
                  style={{ '--delay': '500ms' } as CSSProperties}
                >
                  <TypedRoles paused={paused} />
                </div>
                <p
                  style={{ '--delay': '650ms' } as CSSProperties}
                  className="enter mt-4 max-w-[34rem] text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed"
                >
                  {profile.tagline}
                </p>
                <div
                  style={{ '--delay': '1200ms' } as CSSProperties}
                  className="enter mt-9 flex flex-wrap gap-3"
                >
                  <Button asChild className={actionClass}>
                    <a href="#contact">
                      Contact Me
                      <ArrowDown aria-hidden="true" />
                    </a>
                  </Button>
                  {cvUrl && (
                    <Button asChild variant="outline" className={actionClass}>
                      <a href={cvUrl} download="Usman-Zaheer-CV.pdf">
                        Download CV
                        <Download aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="transition-transform duration-700 ease-out lg:transform-[perspective(70rem)_rotateY(-12deg)_rotateX(5deg)] lg:hover:transform-none">
                  <ThemeBlueprint />
                </div>
                <button
                  type="button"
                  aria-pressed={hints}
                  onClick={() => setHints(!hints)}
                  className="group mt-3 flex min-h-11 items-center gap-3 text-left text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="size-3.5 shrink-0 rounded-[3px] border border-primary group-aria-pressed:bg-primary"
                  />
                  Show template path hints on this page
                </button>
                <button
                  type="button"
                  onClick={() => setPaused(!paused)}
                  className="flex min-h-11 items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground motion-reduce:hidden"
                >
                  {paused ? (
                    <Play aria-hidden="true" className="size-3.5" />
                  ) : (
                    <Pause aria-hidden="true" className="size-3.5" />
                  )}
                  {paused ? 'Play animation' : 'Pause animation'}
                </button>
              </div>
            </div>
          </div>
        </section>

        <Section id="about">
          <h2 id="about-title" className={headingClass}>
            About
          </h2>
          <p className="reveal mt-8 max-w-[62rem] font-display text-[1.75rem] leading-[1.25] font-semibold tracking-tight text-pretty sm:text-4xl sm:leading-[1.2] lg:mt-12 lg:text-5xl lg:leading-[1.15]">
            {profile.about}
          </p>
        </Section>

        <Section id="skills">
          <h2 id="skills-title" className={cn(headingClass, 'mb-8 lg:mb-12')}>
            Skills
          </h2>
          <SkillsBento />
        </Section>

        <Section id="experience">
          <h2
            id="experience-title"
            className={cn(headingClass, 'mb-10 lg:mb-16')}
          >
            Experience
          </h2>
          <ExperienceTimeline />
        </Section>

        <Section id="contact">
          <div className="grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 bg-brand p-6 text-brand-foreground sm:p-10 lg:col-span-5">
              <h2 id="contact-title" className={headingClass}>
                Contact
              </h2>
              <div className="text-lg font-medium sm:text-xl">
                <p className="max-w-[26rem] leading-relaxed">
                  Have a Magento 2 project or role to discuss? Send me a message
                  and I’ll reply by email, or write to me directly:
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-3 inline-flex min-h-11 items-center text-base font-bold underline decoration-2 underline-offset-4 transition-[text-underline-offset] hover:underline-offset-8 sm:text-xl"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <div className="p-6 sm:p-10 lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>
      <footer>
        <p className="mx-auto max-w-content px-4 pt-4 pb-10 text-sm text-muted-foreground sm:px-6">
          {profile.name}, {profile.title}
        </p>
      </footer>
    </div>
  )
}

import { useLayoutEffect, useState } from 'react'
import { ScrollTrigger } from '@/lib/smooth-scroll'
import { useGsapSection } from '@/hooks/useGsapSection'
import { experiences } from '@/data/portfolioData'
import {
  BriefcaseIcon,
  CodeIcon,
  GraduationCapIcon,
} from '@/components/about/icons'
import { CareerArc } from '@/components/experience/CareerArc'
import { Chapter, type ChapterEntry } from '@/components/experience/Chapter'
import {
  BootcampArt,
  InternArt,
  SdeArt,
  WebDevArt,
} from '@/components/experience/roleArt'

// Chapter entries — assembled from data + per-chapter narrative metadata.
// Order: oldest first, so chapter numbers and Next follow the timeline.
const CHAPTERS: ChapterEntry[] = [...experiences].reverse().map((exp) => {
  switch (exp.id) {
    case 'sri-sde':
      return {
        key: exp.id,
        exp,
        Icon: CodeIcon,
        Art: SdeArt,
        pullQuote:
          'Frontend on Airevent, full stack on Bountiply — from drag-and-drop scheduling to the service that validates receipts.',
        stats: [
          { value: 25, suffix: '%', label: 'Fewer scheduling errors' },
          { value: 40, suffix: '%', label: 'Higher engagement' },
          { value: 2, label: 'Platforms' },
        ],
        tech: [
          'React',
          'Material UI',
          'SWR',
          'Java',
          'Spring Boot',
          'PostgreSQL',
        ],
      }
    case 'sri-intern':
      return {
        key: exp.id,
        exp,
        Icon: CodeIcon,
        Art: InternArt,
        pullQuote:
          'Reworked how a slow React application fetched its data, and brought its interface back in line with the design.',
        stats: [
          { value: 30, suffix: '%', label: 'Faster page loads' },
          { value: 40, suffix: '%', label: 'More interaction' },
          { value: 5, label: 'Month practicum' },
        ],
        tech: ['React', 'Material UI', 'REST APIs'],
      }
    case 'sri-web-developer':
      return {
        key: exp.id,
        exp,
        Icon: BriefcaseIcon,
        Art: WebDevArt,
        pullQuote:
          'Built and maintained client WordPress sites — 25% faster page loads and 99% uptime.',
        stats: [
          { value: 3, label: 'Years tenure' },
          { value: 25, suffix: '%', label: 'Faster page loads' },
          { value: 99, suffix: '%', label: 'Uptime delivered' },
        ],
        tech: ['WordPress', 'JavaScript', 'PHP', 'HTML/CSS'],
      }
    case 'sri-bootcamp':
      return {
        key: exp.id,
        exp,
        Icon: GraduationCapIcon,
        Art: BootcampArt,
        pullQuote:
          'Picked up multiple web development languages and tools — building the foundation that translated directly into client-facing work.',
        stats: [
          { value: 3, label: 'Month program' },
          { value: 1, label: 'Foundation laid' },
          { value: 0, label: 'Looking back' },
        ],
        tech: ['Full-stack foundations'],
      }
    default:
      return {
        key: exp.id,
        exp,
        Icon: BriefcaseIcon,
        Art: SdeArt,
        pullQuote: exp.highlights[0] ?? '',
        stats: [],
        tech: [],
      }
  }
})

export default function Experience() {
  const sectionRef = useGsapSection<HTMLElement>()
  const [activeKey, setActiveKey] = useState<string>(
    CHAPTERS[CHAPTERS.length - 1]?.key ?? '',
  )

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.key === activeKey),
  )
  const active = CHAPTERS[activeIndex]

  // Chapters differ in height, so sections below need new trigger points.
  useLayoutEffect(() => {
    ScrollTrigger.refresh()
  }, [activeKey])

  const goPrev = () => {
    const prev = CHAPTERS[activeIndex - 1]
    if (prev) setActiveKey(prev.key)
  }
  const goNext = () => {
    const next = CHAPTERS[activeIndex + 1]
    if (next) setActiveKey(next.key)
  }

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="scroll-mt-24 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <PageHeader />

        <div className="mt-10 space-y-8">
          <CareerArc
            chapters={CHAPTERS.map((c) => ({
              key: c.key,
              year: yearOf(c.exp.period),
              marker: markerOf(c.exp.period),
              shortLabel: c.exp.shortLabel ?? c.exp.role,
              Icon: c.Icon,
            }))}
            activeKey={activeKey}
            onSelect={setActiveKey}
          />

          {active && (
            <Chapter
              entry={active}
              index={activeIndex}
              total={CHAPTERS.length}
              onPrev={activeIndex > 0 ? goPrev : undefined}
              onNext={
                activeIndex < CHAPTERS.length - 1 ? goNext : undefined
              }
            />
          )}
        </div>
      </div>
    </section>
  )
}

function PageHeader() {
  return (
    <header className="border-b border-border/60 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
            Page 04 · Experience
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight text-fg md:text-5xl">
            Where I've built.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            Four chapters at Solutions Resource Inc — bootcamp, three years as
            a WordPress Developer, an internship during my degree, and a
            return as Software Development Engineer. Click any node on the arc
            to read its chapter.
          </p>
        </div>
        <p className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-subtle md:block">
          CV · {CHAPTERS.length} chapters
        </p>
      </div>
    </header>
  )
}

function yearOf(period: string): string {
  // Extract the start year from strings like "Sep 2025 — Present"
  const m = period.match(/(\d{4})/)
  return m?.[1] ?? ''
}

function markerOf(period: string): string {
  if (/Present/i.test(period)) return 'Now'
  const m = period.match(/(\d{4}).*?(\d{4})/)
  if (m) return `${m[1]}–${m[2].slice(2)}`
  const single = period.match(/(\d{4})/)
  return single?.[1] ?? ''
}

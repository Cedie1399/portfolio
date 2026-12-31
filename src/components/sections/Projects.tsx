import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { useGsapSection } from '@/hooks/useGsapSection'
import CaseStudyDialog from '@/components/CaseStudyDialog'
import {
  AirEventVisual,
  BountiplyVisual,
  BytecadeVisual,
  FabricationVisual,
  JobHunterVisual,
  PetmaniaVisual,
} from '@/components/projects/visuals'
import {
  ProjectSpread,
  type SpreadMeta,
} from '@/components/projects/ProjectSpread'
import {
  FilterChips,
  type FilterKey,
} from '@/components/projects/FilterChips'
import { projects, type Project } from '@/data/portfolioData'
import { ScrollTrigger } from '@/lib/smooth-scroll'

type ExtendedMeta = SpreadMeta & { filter: FilterKey }

const META: Record<string, ExtendedMeta> = {
  'job-hunter': {
    status: 'Personal',
    year: '2026',
    domainLabel: 'AI tooling · Local-first',
    filter: 'personal',
    primaryTech: ['React', 'TypeScript', 'Tailwind', 'FastAPI', 'Claude Code'],
    stats: [
      { value: 30, suffix: '+', label: 'Job boards covered' },
      { value: 5, label: 'Scoring factors' },
      { value: 0, label: 'Auto-sent applications' },
    ],
    Visual: JobHunterVisual,
  },
  airevent: {
    status: 'Professional',
    year: '2025 — Now',
    domainLabel: 'Virtual events · SaaS',
    filter: 'work',
    primaryTech: ['React', 'Material UI', 'SWR', 'Stripe', 'Java', 'Spring Boot'],
    stats: [
      { value: 25, suffix: '%', label: 'Fewer scheduling errors' },
      { value: 40, suffix: '%', label: 'Higher engagement' },
    ],
    Visual: AirEventVisual,
  },
  bountiply: {
    status: 'Professional',
    year: '2025 — Now',
    domainLabel: 'Loyalty · SaaS',
    filter: 'work',
    primaryTech: ['React', 'Material UI', 'Java', 'Spring Boot', 'AWS', 'Claude API'],
    stats: [
      { value: 20, suffix: '+', label: 'Platform microservices' },
      { value: 2, label: 'Approvals per receipt' },
    ],
    Visual: BountiplyVisual,
  },
  petmania: {
    status: 'Thesis',
    year: '2025',
    domainLabel: 'Healthcare · Vet clinic',
    filter: 'personal',
    primaryTech: ['React', 'TypeScript', 'Spring Boot', 'MySQL', 'Tailwind'],
    stats: [
      { value: 7, label: 'Linked entities' },
      { value: 1, label: 'Developer, end to end' },
    ],
    Visual: PetmaniaVisual,
  },
  bytecade: {
    status: 'Personal',
    year: '2026',
    domainLabel: 'Education · Gamified',
    filter: 'personal',
    primaryTech: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Stripe'],
    stats: [
      { value: 3, label: 'Learning tracks' },
    ],
    Visual: BytecadeVisual,
  },
  'fabrication-shop': {
    status: 'Personal',
    year: '2026',
    domainLabel: 'Manufacturing · Family business',
    filter: 'personal',
    primaryTech: ['Next.js', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Docker'],
    stats: [
      { value: 5, label: 'Order states' },
      { value: 1, label: 'Event per status change' },
    ],
    Visual: FabricationVisual,
  },
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null)
  const [filter, setFilter] = useState<FilterKey>('all')
  const sectionRef = useGsapSection<HTMLElement>()

  const counts = useMemo<Record<FilterKey, number>>(() => {
    const total = projects.length
    return projects.reduce(
      (acc, p) => {
        const meta = META[p.id]
        if (meta) acc[meta.filter] = (acc[meta.filter] ?? 0) + 1
        return acc
      },
      { all: total, work: 0, personal: 0 } as Record<FilterKey, number>,
    )
  }, [])

  // Filtering changes the page height, so sections below need new trigger points.
  useLayoutEffect(() => {
    ScrollTrigger.refresh()
  }, [filter])

  // A link to a filtered-out project must bring it back before the scroll runs.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      if (event.target.closest('a[href^="#project-"]')) {
        flushSync(() => setFilter('all'))
      }
    }
    document.addEventListener('click', onClick, { capture: true })
    return () =>
      document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return (
    <section ref={sectionRef} id="work" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <PageHeader />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <FilterChips
            active={filter}
            onChange={setFilter}
            counts={counts}
          />
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
            {counts[filter]} of {projects.length} shown
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {projects.map((project, index) => {
            const meta = META[project.id]
            if (!meta) return null
            if (filter !== 'all' && meta.filter !== filter) return null
            return (
              <ProjectSpread
                key={project.id}
                project={project}
                meta={meta}
                feature={`${pad(index + 1)} of ${pad(projects.length)}`}
                onOpen={() => setActive(project)}
              />
            )
          })}
        </div>
      </div>

      <CaseStudyDialog project={active} onClose={() => setActive(null)} />
    </section>
  )
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function PageHeader() {
  return (
    <header className="border-b border-border/60 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
            Page 03 · Selected Work
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight text-fg md:text-5xl">
            Six projects, start to finish.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            Two SaaS platforms from my day job and four projects of my own,
            starting with Job Hunter, my AI-assisted job search tracker.
          </p>
        </div>
        <p className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-subtle md:block">
          Spread · {projects.length} features
        </p>
      </div>
    </header>
  )
}

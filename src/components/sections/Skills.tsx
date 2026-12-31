import { useGsapSection } from '@/hooks/useGsapSection'
import { projectHref } from '@/data/portfolioData'
import { useCountUp } from '@/hooks/useCountUp'
import { TextScramble } from '@/components/TextScramble'
import { SKILL_ICONS } from '@/components/skills/icons'
import { BRAND_COLORS } from '@/components/skills/brandColors'
import { ArrowUpRightIcon } from '@/components/hero/icons'

type HeadlineEntry = {
  name: string
  role: string
  copy: string
  usedIn: string[]
}

type CohortItem = { name: string; role: string }
type Cohort = { label: string; items: CohortItem[] }

const HEADLINE_SIX: HeadlineEntry[] = [
  {
    name: 'React',
    role: 'Frontend framework',
    copy: 'My main tool at work and at home. At Solutions Resource I build reusable Material UI components, custom hooks, and interfaces like a drag-and-drop schedule builder.',
    usedIn: ['Airevent', 'Bountiply', 'Job Hunter', 'Petmania', 'This site'],
  },
  {
    name: 'TypeScript',
    role: 'Frontend language',
    copy: 'My default for personal projects. It pays for itself the first time a refactor lands and the compiler catches what a review would have missed.',
    usedIn: ['Job Hunter', 'Bytecade', 'Petmania', 'Fabrication System', 'This site'],
  },
  {
    name: 'Java',
    role: 'Backend language',
    copy: 'The language behind the backends I work on, both at Solutions Resource and in my own full-stack projects.',
    usedIn: ['Bountiply', 'Airevent', 'Petmania', 'Fabrication System'],
  },
  {
    name: 'Spring Boot',
    role: 'API framework',
    copy: 'What I write Java APIs in: from single endpoints that unblock a frontend feature to a full receipt-validation service with roles and two-step approval.',
    usedIn: ['Bountiply', 'Airevent', 'Petmania', 'Fabrication System'],
  },
  {
    name: 'PostgreSQL',
    role: 'Relational database',
    copy: 'My usual choice for new projects, run in Docker or through Supabase. It holds order histories for the fabrication shop and review schedules for Bytecade.',
    usedIn: ['Bountiply', 'Bytecade', 'Fabrication System'],
  },
  {
    name: 'Claude',
    role: 'AI integration',
    copy: 'I build with AI and build AI into products: reading receipts for validators at work, and finding and scoring jobs in Job Hunter. In both, a person makes the final call.',
    usedIn: ['Job Hunter', 'Bountiply'],
  },
]

const COHORTS: Cohort[] = [
  {
    label: 'Frontend',
    items: [
      { name: 'Next.js', role: 'App framework' },
      { name: 'JavaScript', role: 'ES6+' },
      { name: 'HTML5 + CSS3', role: 'Responsive design' },
      { name: 'Tailwind CSS', role: 'UI styling' },
      { name: 'Material UI', role: 'Component library' },
      { name: 'SWR', role: 'Data fetching' },
      { name: 'Vite', role: 'Build tool' },
      { name: 'WordPress', role: 'Client sites' },
    ],
  },
  {
    label: 'Backend & data',
    items: [
      { name: 'REST APIs', role: 'Design + integration' },
      { name: 'Stripe', role: 'Payments' },
      { name: 'FastAPI', role: 'Python APIs' },
      { name: 'MySQL', role: 'Relational database' },
      { name: 'Supabase', role: 'Managed Postgres' },
    ],
  },
  {
    label: 'Infra & tools',
    items: [
      { name: 'Docker', role: 'Containerization' },
      { name: 'Vercel', role: 'Hosting · CI' },
      { name: 'AWS', role: 'Cloud services' },
      { name: 'Git', role: 'Version control' },
      { name: 'Figma', role: 'Design handoff' },
    ],
  },
  {
    label: 'AI tools',
    items: [
      { name: 'Claude Code', role: 'Agentic coding' },
      { name: 'Gemini CLI', role: 'Agentic coding' },
      { name: 'Google Antigravity', role: 'Agentic IDE' },
    ],
  },
  {
    label: 'Familiar with',
    items: [{ name: 'PHP (Laravel)', role: 'Backend' }],
  },
]

export default function Skills() {
  const sectionRef = useGsapSection<HTMLElement>()

  const otherToolsCount = COHORTS.reduce((sum, c) => sum + c.items.length, 0)
  const totalTools = HEADLINE_SIX.length + otherToolsCount

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <PageHeader totalTools={totalTools} />

        <div className="mt-10 sm:mt-12">
          <HeadlineLead />
          <ol className="mt-8 divide-y divide-border/40 sm:mt-10">
            {HEADLINE_SIX.map((entry, idx) => (
              <li key={entry.name}>
                <HeadlineArticle entry={entry} index={idx} />
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 sm:mt-20">
          <AlsoInTheKit cohorts={COHORTS} total={otherToolsCount} />
        </div>

        <div className="mt-12 sm:mt-16">
          <ClosingNote />
        </div>
      </div>
    </section>
  )
}

function PageHeader({ totalTools }: { totalTools: number }) {
  return (
    <header className="border-b border-border/60 pb-6 sm:pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
            Page 06 · Skills
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-2xl font-semibold leading-tight text-fg sm:mt-4 sm:text-3xl md:text-5xl">
            Stack &amp; tooling.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:mt-4 md:text-base">
            A magazine feature on what's in the toolbox — the headline six up
            top with the story behind each one, the supporting cast below.
          </p>
        </div>
        <p className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-subtle md:block">
          Field guide · <CountUpNum target={totalTools} /> tools
        </p>
      </div>
    </header>
  )
}

function HeadlineLead() {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
        The Headline Six
      </p>
      <h3 className="mt-3 font-display text-xl font-semibold leading-tight text-fg sm:text-2xl md:text-4xl">
        Six tools behind the work above.
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        Where I use each one, and what for. The rest of the kit is listed
        below.
      </p>
    </div>
  )
}

function HeadlineArticle({
  entry,
  index,
}: {
  entry: HeadlineEntry
  index: number
}) {
  const Icon = SKILL_ICONS[entry.name]
  const color = BRAND_COLORS[entry.name] ?? '#34d399'
  const num = String(index + 1).padStart(2, '0')
  const delay = `${(index * 0.42).toFixed(2)}s`

  return (
    <article
      className="relative grid gap-5 py-8 md:grid-cols-12 md:gap-8 md:py-10"
      style={{ ['--brand' as string]: color }}
    >
      <div className="flex items-baseline gap-3 md:col-span-2 md:block md:gap-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-subtle">
          No. {num}
        </p>
        <p
          aria-hidden="true"
          className="font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl md:mt-1 md:text-7xl"
          style={{
            color: 'transparent',
            WebkitTextStroke: `1.5px ${color}`,
          }}
        >
          <TextScramble text={num} />
        </p>
      </div>

      <div className="md:col-span-10">
        <div className="flex items-center gap-3 sm:gap-4">
          <span
            className="icon-float grid h-12 w-12 shrink-0 place-items-center rounded-xl border bg-canvas/60 sm:h-14 sm:w-14"
            style={{
              borderColor: `${color}55`,
              color,
              animationDelay: delay,
              boxShadow: `0 8px 24px -14px ${color}88`,
            }}
          >
            {Icon ? (
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
            ) : (
              <span className="font-mono text-sm font-semibold">
                {entry.name.slice(0, 2).toUpperCase()}
              </span>
            )}
          </span>

          <div className="min-w-0">
            <h3 className="font-display text-xl font-semibold leading-tight text-fg sm:text-2xl md:text-3xl">
              {entry.name}
            </h3>
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.22em] text-subtle sm:mt-1">
              {entry.role}
            </p>
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fg/85 sm:mt-5 sm:text-base">
          {entry.copy}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:mt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
            Used in ·
          </p>
          {entry.usedIn.map((project) => (
            <ProjectChip key={project} project={project} />
          ))}
        </div>
      </div>
    </article>
  )
}

function AlsoInTheKit({
  cohorts,
  total,
}: {
  cohorts: Cohort[]
  total: number
}) {
  return (
    <section>
      <header className="border-b border-border/40 pb-4 sm:pb-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
          Also in the kit
        </p>
        <h3 className="mt-2 max-w-2xl font-display text-xl font-semibold leading-tight text-fg sm:text-2xl md:text-3xl">
          The supporting cast — <CountUpNum target={total} /> more tools,
          grouped by where they sit in the stack.
        </h3>
      </header>

      <div className="mt-6 space-y-6 sm:mt-8 sm:space-y-7">
        {cohorts.map((cohort) => (
          <CohortRow key={cohort.label} cohort={cohort} />
        ))}
      </div>
    </section>
  )
}

function CohortRow({ cohort }: { cohort: Cohort }) {
  const count = String(cohort.items.length).padStart(2, '0')

  return (
    <div className="grid gap-3 md:grid-cols-12 md:items-start md:gap-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-subtle md:col-span-3 md:pt-1.5">
        {cohort.label}
        <span className="ml-2 text-subtle">· {count}</span>
      </p>
      <ul className="flex flex-wrap gap-2 sm:gap-2.5 md:col-span-9">
        {cohort.items.map((item) => (
          <li key={item.name}>
            <ToolChip name={item.name} role={item.role} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function ToolChip({ name, role }: { name: string; role: string }) {
  const Icon = SKILL_ICONS[name]
  const color = BRAND_COLORS[name] ?? '#34d399'

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-border bg-canvas/60 px-3 py-1.5 text-xs transition-colors duration-300 hover:border-[var(--brand)]/50 motion-reduce:transition-none"
      style={{ ['--brand' as string]: color }}
    >
      <span
        className="grid h-4 w-4 shrink-0 place-items-center"
        style={{ color }}
      >
        {Icon ? (
          <Icon className="h-3.5 w-3.5" />
        ) : (
          <span className="font-mono text-[10px] font-semibold">
            {name.slice(0, 2).toUpperCase()}
          </span>
        )}
      </span>
      <span className="font-medium text-fg">{shortName(name)}</span>
      <span aria-hidden="true" className="text-subtle">
        ·
      </span>
      <span className="text-muted">{role}</span>
    </span>
  )
}

function ProjectChip({ project }: { project: string }) {
  const lower = project.toLowerCase()
  const internal = !(lower.includes('this site') || lower.includes('portfolio'))
  const content = (
    <>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
      {project}
      {internal && (
        <ArrowUpRightIcon className="h-3 w-3 opacity-70 transition-transform duration-200 group-hover/chip:translate-x-0.5 group-hover/chip:-translate-y-0.5 motion-reduce:transition-none" />
      )}
    </>
  )

  const className =
    'group/chip inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas/60 px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-accent/40 hover:text-fg'

  if (internal) {
    return (
      <a href={projectHref(project)} className={className}>
        {content}
      </a>
    )
  }
  return <span className={className}>{content}</span>
}

function ClosingNote() {
  return (
    <blockquote className="relative border-l-2 border-accent/60 py-2 pl-5 md:pl-6">
      <span
        aria-hidden="true"
        className="absolute -left-1.5 -top-2 font-display text-3xl leading-none text-accent/60"
      >
        "
      </span>
      <p className="max-w-2xl font-display text-base leading-snug text-fg/90 md:text-lg">
        The tool is the boring part. What it gets used for is the story.
      </p>
      <footer className="mt-3 text-[11px] uppercase tracking-[0.3em] text-subtle">
        — Editor's note
      </footer>
    </blockquote>
  )
}

function shortName(name: string): string {
  if (name === 'PostgreSQL') return 'Postgres'
  if (name === 'Spring Boot') return 'Spring'
  if (name === 'Tailwind CSS') return 'Tailwind'
  if (name === 'React Three Fiber') return 'R3F'
  return name
}

function CountUpNum({ target }: { target: number }) {
  const { ref, value } = useCountUp<HTMLSpanElement>(target, { duration: 1200 })
  return <span ref={ref}>{value}</span>
}

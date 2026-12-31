export type CaseStudyFeature = {
  title: string
  description: string
}

export type CaseStudy = {
  problem: string
  approach: string[]
  outcomes: string[]
  features: CaseStudyFeature[]
}

export type Project = {
  id: string
  title: string
  summary: string
  description: string
  tech: string[]
  highlights: string[]
  links?: { label: string; href: string }[]
  caseStudy?: CaseStudy
}

export type Experience = {
  id: string
  company: string
  role: string
  /** Compact label for the career arc; falls back to `role`. */
  shortLabel?: string
  period: string
  highlights: string[]
}

export type SkillCategory = {
  category: 'Frontend' | 'Backend' | 'Infrastructure'
  items: string[]
}

export type Education = {
  id: string
  school: string
  degree: string
  period: string
  details?: string
}

export type Certification = {
  title: string
  issuer: string
  year: string
}

export const profile = {
  name: 'Cyrus Daniel Santos',
  initials: 'CDS',
  role: 'Full Stack Developer',
  location: 'Manila, PH',
  status: 'Open to opportunities',
  currentlyBuilding: 'Bountiply and Airevent @ Solutions Resource Inc',
  tagline:
    'Full-stack developer working across React and Spring Boot — SaaS platforms at work, AI-assisted tools and shop-floor systems on my own time.',
  about:
    'Building for the web since 2019: first client WordPress sites, now React interfaces and the Spring Boot APIs behind them. I turn design specs into reusable components, keep the UI in sync with live data, and build the endpoint myself when a feature has no API yet.',
}

export const experiences: Experience[] = [
  {
    id: 'sri-sde',
    company: 'Solutions Resource Inc · Quezon City, Philippines',
    role: 'Software Development Engineer',
    shortLabel: 'SDE',
    period: 'Sep 2025 — Present',
    highlights: [
      'Assigned to Airevent (frontend) and Bountiply (full stack).',
      'Turn design specs into reusable React and Material UI components, so new screens are assembled from tested building blocks instead of rebuilt from scratch.',
      'Keep the frontend in sync with backend data through custom React hooks and SWR caching, and build the Java/Spring Boot endpoint myself when a feature has no API yet.',
      'Built a receipt-validation service for Bountiply end to end: Spring Boot APIs, two-step approval, validator screens in React, and AI-assisted receipt scanning.',
      'Ship alongside other developers in an Agile team, merging daily through Git so shared branches stay current.',
    ],
  },
  {
    id: 'sri-intern',
    company: 'Solutions Resource Inc · Quezon City, Philippines',
    role: 'Software Development Engineer Intern',
    shortLabel: 'SDE Intern',
    period: 'Dec 2024 — Apr 2025',
    highlights: [
      'BS Computer Science practicum.',
      'Cut page load times by 30% in a slow React and Material UI application by reworking how it fetched data: integrated RESTful APIs and streamlined the client-side data flow.',
      'Raised user interaction by 40% by rebuilding an interface that had drifted from its design specifications and adding new popup modals.',
    ],
  },
  {
    id: 'sri-web-developer',
    company: 'Solutions Resource Inc · Quezon City, Philippines',
    role: 'WordPress Developer',
    shortLabel: 'WordPress Dev',
    period: 'Aug 2019 — Aug 2022',
    highlights: [
      'Cut page load times by 25% on slow client WordPress sites by optimizing assets and rebuilding the worst-performing pages.',
      'Kept a portfolio of client websites at 99% uptime by owning their updates, maintenance, and performance monitoring.',
      "Delivered custom WordPress websites from scratch, including the Solutions Resource corporate site, by turning each client's requirements into a functional, on-brand design.",
    ],
  },
  {
    id: 'sri-bootcamp',
    company: 'Solutions Resource Inc',
    role: 'Full Stack Development Bootcamp',
    shortLabel: 'Bootcamp',
    period: 'Jun 2019 — Aug 2019',
    highlights: [
      'Designed mockup layouts with a focus on UX and visual consistency, refining them with stakeholder feedback before development.',
      'Picked up multiple web development languages and tools across the program, building a foundation that translated directly into client-facing work.',
    ],
  },
]

export const education: Education[] = [
  {
    id: 'dlsau-bs-cs',
    school: 'De La Salle Araneta University',
    degree: 'Bachelor of Science in Computer Science',
    period: 'Sep 2022 — Sep 2026',
    details:
      'Completed in parallel with returning to Solutions Resource in Sep 2025 as an SDE. Thesis: Petmania (see Selected Work).',
  },
]

export const certifications: Certification[] = [
  { title: 'Cloud Security with AWS', issuer: 'AWS', year: '2026' },
  { title: 'Agentic AI Systems', issuer: 'AWS', year: '2026' },
  { title: 'AI Prompt Engineering', issuer: 'AWS', year: '2026' },
  {
    title: 'Full Stack Web Development Bootcamp',
    issuer: 'Solutions Resource Inc',
    year: '2019',
  },
]

export const projects: Project[] = [
  {
    id: 'job-hunter',
    title: 'Job Hunter',
    summary:
      'An AI-assisted job search that runs locally: Claude finds, filters, and scores openings against a resume, and a dashboard tracks every application.',
    description:
      'Job Hunter pairs a Claude Code skill with a local web app. The skill works through 30+ job boards on a weekly rotation, drops poor fits by rule, scores the rest from 0 to 100, and drafts cover letters. A FastAPI and React dashboard tracks each application from prospect to offer. It never applies or sends messages by itself: the final click always stays with the person.',
    tech: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Recharts',
      'Python',
      'FastAPI',
      'Claude Code',
    ],
    highlights: [
      'Explicit filter rules and a 100-point scoring rubric, so every recommendation can be explained.',
      'Table, Kanban, and chart views over the same data, with follow-up dates set automatically.',
      'Resume-agnostic: anyone can clone it, upload their own resume, and get a private profile.',
    ],
    caseStudy: {
      problem:
        'Job hunting means checking dozens of boards for listings that are often stale, crowded, or a poor fit, then losing track of what was sent where. I wanted the searching and bookkeeping automated without handing over the decisions.',
      approach: [
        'Split the work in two: a Claude Code skill does the searching and judgment, and a small web app owns the data and the tracking.',
        'Wrote the filters down as rules (listing age, applicant count, seniority, stack, pay floor, scam signals) so weak matches are dropped before scoring.',
        'Scored the remaining jobs out of 100 across five factors: stack match, seniority, freshness and competition, location, and pay.',
        'Stored everything as local JSON with atomic writes, and used ETag / If-Match checks so the app and the AI cannot silently overwrite each other.',
        'Kept personal data out of the repository: resume, profile, tracked jobs, and drafts are all gitignored.',
      ],
      outcomes: [
        'One place to see every prospect, its score, and its next step.',
        'A setup another person can clone and run with their own resume.',
        'A clear human-in-the-loop boundary: the AI finds and drafts, the person applies.',
      ],
      features: [
        {
          title: 'Scored matches',
          description:
            'Each job gets a grade, a one-line reason it fits, and its main gap or risk.',
        },
        {
          title: 'Table + Kanban tracking',
          description:
            'Filter by source, country, or grade, and drag applications between stages.',
        },
        {
          title: 'Progress charts',
          description:
            'Charts and an activity feed that show how the search is moving.',
        },
        {
          title: 'Resume upload',
          description:
            'Upload a PDF or DOCX, and the search adapts to the skills found in it.',
        },
      ],
    },
  },
  {
    id: 'airevent',
    title: 'Airevent',
    summary:
      'Virtual event platform at Solutions Resource Inc. I work on the frontend, including a drag-and-drop schedule builder for event administrators.',
    description:
      'Airevent is a virtual event platform covering events, exhibitor booths, virtual rooms, scheduling, and payments. As a frontend developer on the team, I built its Gantt-style Presentation Builder and a library of reusable components, plus the Spring Boot APIs some of those features needed.',
    tech: [
      'React',
      'Material UI',
      'SWR',
      'Stripe',
      'Java',
      'Spring Boot',
      'HTML5 Drag and Drop',
    ],
    highlights: [
      'Built a Gantt-style Presentation Builder with native HTML5 Drag and Drop.',
      'Cut manual scheduling errors by 25% by fixing out-of-sync room timelines.',
      'Raised engagement and feature discoverability by 40% with a modular component library.',
    ],
    caseStudy: {
      problem:
        'Administrators struggled with a complicated scheduling workflow. Room timelines fell out of sync with the backend, which led to manual scheduling errors.',
      approach: [
        'Built a Gantt-style Presentation Builder in React, using native HTML5 Drag and Drop and coordinate mapping from time to screen position.',
        'Connected the timelines to RESTful APIs through custom React hooks and tightened state management so every lane updates in real time.',
        'Created a modular library of components and modals following SOLID and DRY, matched to the design specs.',
        'Built the Spring Boot REST APIs that the rooms, asset mapping, and file upload features were waiting on, then connected them to the React and SWR frontend.',
      ],
      outcomes: [
        'Administrators schedule sessions by dragging them onto room timelines.',
        'Manual scheduling errors down 25%.',
        'User engagement and feature discoverability up 40%.',
      ],
      features: [
        {
          title: 'Presentation Builder',
          description:
            'Sessions placed on multi-room timelines by drag and drop, with time mapped to position.',
        },
        {
          title: 'Synced timelines',
          description:
            'Custom hooks and SWR keep every room lane consistent with the backend.',
        },
        {
          title: 'Component library',
          description:
            'Reusable Material UI components and modals that new screens are assembled from.',
        },
        {
          title: 'Supporting APIs',
          description:
            'Spring Boot endpoints for rooms, asset mapping, and file uploads.',
        },
      ],
    },
  },
  {
    id: 'bountiply',
    title: 'Bountiply',
    summary:
      'Loyalty and rewards SaaS at Solutions Resource Inc. I built the receipt-validation flow that decides when customers earn points.',
    description:
      'Bountiply is a web and mobile loyalty platform with a React admin portal and 20+ Spring Boot microservices. I work on it full stack. My main contribution is the proof-of-purchase service: customers submit receipts, two validators review them, and points are awarded only after final approval.',
    tech: [
      'React',
      'Material UI',
      'Java',
      'Spring Boot',
      'Spring Cloud Gateway',
      'Spring Security',
      'PostgreSQL / MySQL',
      'AWS',
      'Claude API',
    ],
    highlights: [
      'Built a tenant-scoped receipt service and the portal screens on top of it.',
      'Added two-step approval with separate validator roles, so no one person can award points alone.',
      'Added AI-assisted receipt scanning that suggests values and never approves on its own.',
    ],
    caseStudy: {
      problem:
        'Points have real value, so a receipt must be checked before it earns any. The older approval flow relied on a chain of separate browser calls, and a single reviewer had to read and type every detail from the photo.',
      approach: [
        'Replaced the chained browser calls with a dedicated Spring Boot service whose approvals run as single transactions, scoped to each tenant.',
        'Split approval between two roles: the first validator enters the total and products, and the second approves, denies, or sends the receipt back with a note.',
        'Used idempotency keys so a retried click cannot award points twice.',
        'Built receipt scanning with Claude: it reads the photo, matches lines only to the tenant\'s own active products, and offers the result as a suggestion.',
        'Limited scan rate and photo size and saved each result, so reopening a receipt does not pay for a second scan.',
      ],
      outcomes: [
        'Two people sign off before any points are awarded.',
        'Validators can start from suggested values, and nothing they have typed is overwritten.',
        'Approval behavior is covered by API tests.',
      ],
      features: [
        {
          title: 'Receipt review',
          description:
            'Photo, member details, products, and a live points total on one screen.',
        },
        {
          title: 'Two-step approval',
          description:
            'Separate validator portals with pending, on-hold, and processed queues.',
        },
        {
          title: 'AI-assisted scanning',
          description:
            'Suggested receipt number, date, total, and matched products for a person to confirm.',
        },
        {
          title: 'Role-based access',
          description:
            'Each validator role sees only the screens and actions meant for it.',
        },
      ],
    },
  },
  {
    id: 'petmania',
    title: 'Petmania',
    summary:
      'Online vet clinic — appointments, pet medical records, inventory, invoicing, and Semaphore SMS notifications.',
    description:
      'Petmania is a full-stack online veterinary clinic platform, built solo as a university thesis. It handles clinic appointments, pet medical records, clinic-side inventory and invoicing, and reaches owners over SMS via Semaphore — chosen specifically so the notification layer holds up under intermittent connectivity.',
    tech: [
      'React 19',
      'React Router 7',
      'TypeScript',
      'Tailwind CSS v4',
      'shadcn / Radix UI',
      'Spring Boot 4',
      'Java 21',
      'MySQL',
      'Semaphore SMS',
    ],
    highlights: [
      'Designed the full data model: users, pets, medical records, appointments, inventory, invoices, notifications.',
      'Integrated Semaphore SMS for appointment reminders and clinic notifications.',
      'Owned the deployment end-to-end on a self-managed server.',
    ],
    caseStudy: {
      problem:
        'Veterinary appointment coordination, medical-record keeping, and clinic-side inventory typically live in separate tools — leaving owners to chase information across channels. Reach also had to survive intermittent connectivity, so SMS could not be an afterthought layered on later.',
      approach: [
        'Built the data model as one coherent system across users, pets, medical records, appointments, inventory, and invoicing — keeping write paths simple and read paths fast.',
        'Used React Router 7 with shadcn/Radix UI for a clinic-facing interface that stays consistent across pages.',
        'Integrated Semaphore SMS as a first-class notification channel for appointment reminders and clinic updates.',
        'Owned deployment end-to-end on a self-managed server — process supervision and reverse proxy configured by hand.',
      ],
      outcomes: [
        'Working production system delivered as the thesis artifact.',
        'Full lifecycle ownership demonstrated — architecture through to operations.',
        'Owners get appointment reminders by SMS, without needing the app open.',
      ],
      features: [
        {
          title: 'Appointment + medical records',
          description:
            'Linked appointments and pet medical records so clinic history is reachable from any patient view.',
        },
        {
          title: 'Inventory + invoicing',
          description:
            'Clinic-side inventory tied to invoices so billing reflects what was actually used.',
        },
        {
          title: 'Semaphore SMS',
          description:
            'SMS alerts for appointment reminders and clinic updates.',
        },
        {
          title: 'Self-managed deployment',
          description:
            'Configured the server, process manager, and reverse proxy by hand — no PaaS.',
        },
      ],
    },
  },
  {
    id: 'bytecade',
    title: 'Bytecade',
    summary:
      'A gamified learning app for JavaScript and cybersecurity that brings each lesson back just before you would forget it.',
    description:
      'Bytecade teaches JavaScript, coding-interview basics, and cybersecurity fundamentals through short, game-like lessons. It uses the SM-2 spaced repetition algorithm to schedule reviews, so practice time goes to what a learner is about to forget.',
    tech: [
      'Next.js',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'NextAuth',
      'PostgreSQL (Supabase)',
      'Drizzle ORM',
      'Stripe',
      'Vercel',
    ],
    highlights: [
      'SM-2 spaced repetition schedules every lesson review.',
      'Installable app shell with offline support.',
      'Cohort invites and an instructor dashboard for groups.',
    ],
    caseStudy: {
      problem:
        'Most coding courses optimize for finishing lessons, not remembering them. Learners move on, forget, and burn out trying to catch up.',
      approach: [
        'Used the SM-2 algorithm to decide when each lesson should come back, based on how well it was recalled.',
        'Kept scheduling and mastery rules in a separate domain layer, apart from the interface, so they can be tested on their own.',
        'Treated running learner code as a security problem, with a locked-down sandbox and a security test matrix.',
      ],
      outcomes: [
        'A deployed app covering lessons, reviews, and progress.',
        'Unit and end-to-end tests around the learning rules and main flows.',
      ],
      features: [
        {
          title: 'Spaced repetition',
          description:
            'Review dates adapt to how well each lesson was remembered.',
        },
        {
          title: 'Game layer',
          description:
            'Progress and rewards designed to support learning, not distract from it.',
        },
        {
          title: 'Code sandbox',
          description:
            'Learner code runs in an isolated, restricted environment.',
        },
        {
          title: 'Instructor dashboard',
          description:
            'Invite a cohort and follow how the group is doing.',
        },
      ],
    },
  },
  {
    id: 'fabrication-shop',
    title: 'Fabrication System',
    summary:
      'Shop management for my family\'s motorcycle accessories fabrication business — orders, materials, production time, and inventory.',
    description:
      'A web application for the family motorcycle accessories fabrication business. It manages orders end to end, tracks fabrication time per item, and deducts raw materials from each product\'s Bill of Materials when production starts — so the shop always knows what it has and what it used.',
    tech: [
      'Next.js (App Router)',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Spring Boot 4',
      'Java 17',
      'PostgreSQL',
      'Docker',
    ],
    highlights: [
      'Order lifecycle modeled as explicit states, from quote to completion.',
      'Every status change recorded as an event for audit and reconciliation.',
      'Manufacturing log captures per-job production time for cost and throughput analysis.',
    ],
    caseStudy: {
      problem:
        'Custom-fab production needs exact accounting of parts and time at every stage. Raw materials must be deducted at the right moment, orders must move cleanly between states, and any drift surfaces as untraceable shrinkage and unreliable cost estimates on the shop floor.',
      approach: [
        'Modeled the order lifecycle as explicit states (quoted, confirmed, in production, completed, cancelled), so nothing lands in between by accident.',
        'Recorded every status change as its own event, so the moment it happened is auditable rather than inferred.',
        'Deducted raw materials from each product\'s Bill of Materials when production starts, and blocked the move if stock is short.',
        'Designed the schema with a `tenant_id` default so the same product could be turned into a SaaS for other shops without re-architecting.',
      ],
      outcomes: [
        'Stock levels follow production instead of being corrected by hand afterwards.',
        'Order and production state transitions auditable end-to-end.',
        'Tenant-aware schema, so other shops could be supported later.',
      ],
      features: [
        {
          title: 'Order state machine',
          description:
            'Named states from quote to completion, with an event for each change.',
        },
        {
          title: 'Materials + BoM',
          description:
            'Each product lists the materials it needs, and starting production deducts them.',
        },
        {
          title: 'Manufacturing log',
          description:
            'Per-job production time records that feed cost and throughput reporting.',
        },
        {
          title: 'Owner dashboard',
          description:
            'Low-stock alerts, order status, and reports in one view.',
        },
      ],
    },
  },
]

/** In-page link to a project's card, looked up by its title. */
export function projectHref(title: string): string {
  const project = projects.find((p) => p.title === title)
  return project ? `#project-${project.id}` : '#work'
}

export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Material UI',
      'SWR',
      'JavaScript',
    ],
  },
  {
    category: 'Backend',
    items: ['Java', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'MySQL', 'Supabase'],
  },
  {
    category: 'Infrastructure',
    items: ['Docker', 'Vercel', 'AWS', 'Linux', 'Nginx', 'GitHub', 'GitLab'],
  },
]

export const contact = {
  email: 'cediesky@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Cedie1399' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/cyrusdanielsantos/',
    },
  ],
}

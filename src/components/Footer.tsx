import { profile } from '@/data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-border/30 py-10">
      <div className="mx-auto flex max-w-[75rem] flex-col items-center justify-between gap-3 px-6 text-center md:flex-row">
        <p className="text-xs text-subtle">© {new Date().getFullYear()} {profile.name}</p>
        <p className="text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.22em] text-subtle">
          Built with React · TypeScript · Tailwind
        </p>
      </div>
    </footer>
  )
}

import type { KeyboardEvent } from 'react'

// Arrow / Home / End navigation for a role="tablist" with roving tabindex.
export function handleTabKeys(event: KeyboardEvent<HTMLElement>) {
  const tabs = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]'),
  )
  const current = tabs.indexOf(event.target as HTMLElement)
  if (current < 0) return

  const last = tabs.length - 1
  const next = {
    ArrowRight: current === last ? 0 : current + 1,
    ArrowLeft: current === 0 ? last : current - 1,
    Home: 0,
    End: last,
  }[event.key]
  if (next === undefined) return

  event.preventDefault()
  tabs[next]?.focus()
  tabs[next]?.click()
}

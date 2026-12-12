import type { Row } from './data'

/**
 * A project's technologies as filter buttons. Defined outside ArchivePage so React
 * keeps the same buttons between renders and keyboard focus stays on the one pressed.
 */
export function TechTags({ items, selected, onToggle }: { items: string[]; selected: string[]; onToggle: (t: string) => void }) {
  return (
    <ul aria-label="Technologies used" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
      {items.map((t) => {
        const on = selected.includes(t)
        return (
          <li key={t}>
            <button type="button" onClick={() => onToggle(t)} aria-pressed={on}
              title={on ? `Remove ${t} filter` : `Show only ${t} projects`}
              className={`relative cursor-pointer rounded-full px-3 py-1 text-[12px] leading-5 font-medium transition-colors after:absolute after:-inset-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 ${
                on ? 'bg-accent-600 text-white' : 'bg-accent-50 text-accent-strong hover:bg-accent-100 dark:bg-accent-400/10 dark:hover:bg-accent-400/20'
              }`}>
              {t}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export function LinkOut({ link }: { link: NonNullable<Row['link']> }) {
  return (
    <a href={link.href}
      className="-my-2.5 inline-flex min-h-11 items-center gap-1 text-[14px] font-medium whitespace-nowrap text-foreground underline decoration-border underline-offset-4 hover:text-accent-strong hover:decoration-current">
      {link.label} <span aria-hidden="true">↗</span>
    </a>
  )
}

/** The text with each match of the search query marked, so it is clear why a row matched. */
export function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  if (!q) return text
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'))
  return parts.map((p, i) =>
    i % 2 === 1
      ? <mark key={i} className="rounded-[3px] bg-accent-100 px-0.5 text-inherit dark:bg-accent-400/25">{p}</mark>
      : p)
}

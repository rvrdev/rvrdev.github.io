import type { ReactNode } from 'react'
import { RevealLi } from './Reveal'

/**
 * One row of a list (a job or a project): a date column and the content.
 * On large screens the hovered row lifts onto a tinted panel and its siblings fade,
 * so the eye stays on one item at a time. The whole row is one link target when `href` is set.
 */
export function Entry({ when, title, subtitle, href, children }: { when: string; title: string; subtitle?: string | undefined; href?: string | undefined; children: ReactNode }) {
  return (
    <RevealLi>
      <div className="group relative isolate grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-1 pb-1 transition-opacity motion-reduce:transition-none sm:grid-cols-[8rem_minmax(0,1fr)] lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
        <HoverPanel />
        <p className="tnum mt-1 font-mono text-[12px] leading-4 font-semibold tracking-wide whitespace-nowrap text-muted-foreground uppercase">{when}</p>
        <div>
          <h3 className="text-[16px] leading-snug font-medium tracking-normal">
            {href ? (
              <a href={href} className="inline-flex items-baseline gap-1.5 hover:text-accent-strong focus-visible:text-accent-strong lg:after:absolute lg:after:-inset-x-6 lg:after:-inset-y-4 lg:after:rounded-md">
                {title}
                <span aria-hidden="true" className="text-[14px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            ) : (
              title
            )}
          </h3>
          {subtitle && <p className="mt-0.5 text-[14px] text-muted-foreground">{subtitle}</p>}
          {children}
        </div>
      </div>
    </RevealLi>
  )
}

/** The tinted panel a list row lifts onto when hovered (large screens only). Put it inside a `group` row. */
export function HoverPanel() {
  return (
    <span aria-hidden="true"
      className="absolute -inset-x-4 -inset-y-4 -z-10 rounded-md transition-colors motion-reduce:transition-none max-lg:hidden lg:-inset-x-6 lg:group-hover:bg-border/70 lg:dark:group-hover:bg-white/[0.04]" />
  )
}

export function StackLine({ items }: { items: string[] }) {
  return (
    <ul aria-label="Technologies used" className="mt-3 flex list-none flex-wrap gap-1.5 p-0">
      {items.map((item) => (
        <li key={item}
          className="rounded-full bg-accent-50 px-3 py-1 text-[12px] leading-5 font-medium text-accent-strong dark:bg-accent-400/10">
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Bullet list of results or features under a job or project. */
export function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-none space-y-1.5 p-0 text-[14px] leading-normal">
      {items.map((h) => (
        <li key={h} className="flex gap-2.5">
          <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent-600" />
          {h}
        </li>
      ))}
    </ul>
  )
}

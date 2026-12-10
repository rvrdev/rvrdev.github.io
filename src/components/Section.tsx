import type { ReactNode } from 'react'

/**
 * A content section. On phones and tablets its title sticks to the top while you scroll
 * through it; on large screens the sidebar nav does that job, so the title is visually hidden.
 */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mb-20 scroll-mt-16 md:mb-28 lg:mb-36 lg:scroll-mt-24">
      <div className="sticky top-0 z-(--z-sticky) mb-4 bg-bg py-4 [box-shadow:0_0_0_100vmax_var(--color-bg)] [clip-path:inset(0_-100vmax)] lg:sr-only">
        <h2 id={`${id}-title`} className="text-[14px] font-bold tracking-[0.1em] uppercase">{title}</h2>
      </div>
      {children}
    </section>
  )
}

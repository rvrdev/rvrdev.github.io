import type { ReactNode } from 'react'
import { Highlights } from '../Entry'
import { SystemThumb } from '../SystemThumb'
import { Highlight, TechTags } from './cells'
import type { Row } from './data'

const label = 'font-mono text-[12px] leading-5 tracking-wide text-muted-foreground uppercase'

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-1 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
      <dt className={`${label} sm:pt-0.5`}>{term}</dt>
      <dd className="m-0 text-[14px] leading-[22px]">{children}</dd>
    </div>
  )
}

/** Everything known about a project, shown when its row is expanded. */
export function RowDetails({ r, query, tech, onToggleTech }: {
  r: Row; query: string; tech: string[]; onToggleTech: (t: string) => void
}) {
  const p = r.project
  const links = p?.links ?? (r.link ? [r.link] : [])
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 pt-1 pb-7 md:pl-24 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
      {p && (
        <div className="max-lg:order-2">
          {p.image
            ? <img src={p.image} alt={`Screenshot of ${p.title}`} width={1120} height={700} loading="lazy" decoding="async"
                className="aspect-[16/10] w-full max-w-[220px] rounded-md border border-border object-cover object-top" />
            : <SystemThumb project={p} />}
        </div>
      )}

      <div className={p ? '' : 'lg:col-span-2'}>
        {p?.summary && <p className="max-w-[65ch] text-[16px] leading-[26px]"><Highlight text={p.summary} query={query} /></p>}
        {p && p.highlights.length > 0 && (
          <section aria-label="Highlights" className="mt-4 max-w-[65ch]"><Highlights items={p.highlights} /></section>
        )}

        <dl className="mt-6 space-y-3 border-t border-dashed border-border pt-5">
          {r.role && <Fact term="Role">{r.role}</Fact>}
          <Fact term="Made at">{r.madeAt}</Fact>
          <Fact term="Year"><span className="tnum font-mono">{r.year}</span></Fact>
          <Fact term="Built with"><TechTags items={r.stack} selected={tech} onToggle={onToggleTech} /></Fact>
          {p && p.layers.length > 0 && (
            <Fact term="System">
              <ol className="m-0 list-none space-y-1 p-0">
                {p.layers.map((l) => (
                  <li key={l.label}>
                    <span className="font-medium">{l.label}</span>
                    <span className="text-muted-foreground"> · {l.parts.join(', ')}</span>
                  </li>
                ))}
              </ol>
            </Fact>
          )}
          {links.length > 0 && (
            <Fact term="Links">
              <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}
                      className="font-medium underline decoration-border underline-offset-4 hover:text-accent-strong hover:decoration-current">
                      {l.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Fact>
          )}
        </dl>
      </div>
    </div>
  )
}

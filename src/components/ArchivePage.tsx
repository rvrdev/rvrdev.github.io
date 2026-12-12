import { Button, EmptyState } from '@bzync/rui'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { useMinWidth, usePageTitle } from '../hooks'
import { intro } from '../motion'
import { ArchiveTable } from './archive/ArchiveTable'
import { filterAndSort, rows } from './archive/data'
import { ResultSummary, Toolbar } from './archive/Toolbar'
import { useArchiveState } from './archive/useArchiveState'
import { ThemeControl } from './ThemeControl'

const years = rows.map((r) => Number(r.year))
const first = Math.min(...years)
const backLink = 'group inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-accent-strong'
const arrow = 'transition-transform motion-reduce:transition-none group-hover:-translate-x-1'

export function ArchivePage() {
  usePageTitle('Project archive · Rayan Reynaldo')
  const md = useMinWidth(768)
  const lg = useMinWidth(1024)
  const s = useArchiveState()
  const { query, tech, featuredOnly, sort } = s

  // Filter and sort here (not inside the table) so the toolbar, the count and the year grouping all agree.
  const data = filterAndSort({ query, tech, featuredOnly, sort })


  return (
    <div className="mx-auto max-w-[1240px] px-6 py-12 md:px-12 md:py-20 lg:px-16 xl:px-24">
      <motion.header {...intro.parent} className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <motion.div {...intro.child}>
            <Link to="/" className={backLink}><span aria-hidden="true" className={arrow}>←</span>{profile.name}</Link>
          </motion.div>
          <motion.h1 {...intro.child} className="mt-2 text-[36px] leading-[40px] sm:text-[48px] sm:leading-[48px]">All projects</motion.h1>
          <motion.p {...intro.child} className="mt-3 max-w-[56ch] text-[16px] leading-[26px] text-muted-foreground">
            Everything I have built since {first}. Open a row for details, or click a technology to filter.
          </motion.p>
        </div>
        <ThemeControl />
      </motion.header>

      <motion.main {...intro.parent} id="content" tabIndex={-1} className="mt-10 outline-none">
        <motion.div {...intro.child}><Toolbar s={s} /></motion.div>
        <ResultSummary s={s} ids={data.map((r) => r.id)} />

        {data.length === 0 ? (
          <EmptyState
            className="mt-4 border-y border-dashed border-border py-14"
            title="No projects match"
            description="Try a shorter search, or remove a technology filter."
            action={<Button variant="primary" onClick={s.clearAll}>Clear filters</Button>}
          />
        ) : (
          <motion.div {...intro.child}>
            <ArchiveTable data={data} sort={sort} onSortChange={s.setSort} query={query} tech={tech} onToggleTech={s.toggleTech}
              open={s.open} onToggleOpen={s.toggleOpen} md={md} lg={lg} />
          </motion.div>
        )}
      </motion.main>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <Link to="/" className={backLink}><span aria-hidden="true" className={arrow}>←</span>Back to portfolio</Link>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="min-h-11 cursor-pointer text-[14px] text-muted-foreground hover:text-accent-strong">
          Back to top ↑
        </button>
      </footer>
    </div>
  )
}

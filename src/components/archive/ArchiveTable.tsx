import { Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, type DataTableSort } from '@bzync/rui'
import { AnimatePresence, motion } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'
import { Highlight, LinkOut, TechTags } from './cells'
import type { Row } from './data'
import { RowDetails } from './RowDetails'

interface Props {
  data: Row[]
  sort: DataTableSort
  onSortChange: (s: DataTableSort) => void
  query: string
  tech: string[]
  onToggleTech: (t: string) => void
  open: string[]
  onToggleOpen: (id: string) => void
  md: boolean
  lg: boolean
}

const cell = 'whitespace-normal align-top'

function SortHead({ k, label, sort, onSortChange, className = '' }: { k: string; label: string; className?: string } & Pick<Props, 'sort' | 'onSortChange'>) {
  const on = sort.key === k
  const next: DataTableSort = { key: k, dir: on ? (sort.dir === 'asc' ? 'desc' : 'asc') : k === 'year' ? 'desc' : 'asc' }
  return (
    <TableHead aria-sort={on ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'} className={className}>
      <button type="button" onClick={() => onSortChange(next)} className="inline-flex cursor-pointer items-center gap-1 hover:text-foreground">
        {label}<span aria-hidden="true" className={on ? 'text-foreground' : 'opacity-0'}>{on && sort.dir === 'asc' ? '↑' : '↓'}</span>
      </button>
    </TableHead>
  )
}

/** The archive as a ruled table. Click a row (or its chevron) to expand every detail of that project. */
export function ArchiveTable(p: Props) {
  const { data, query, tech, onToggleTech, md, lg } = p
  const span = 3 + (md ? 2 : 0) + (lg ? 1 : 0)
  const head = (k: string, label: string, className?: string) =>
    <SortHead k={k} label={label} sort={p.sort} onSortChange={p.onSortChange} {...(className && { className })} />

  return (
    <Table aria-label="All projects" className="archive-table" containerClassName="overflow-visible rounded-none border-0 bg-transparent">
      <TableHeader className="bg-transparent">
        <TableRow className="hover:bg-transparent">
          {head('year', 'Year', 'w-24')}
          {head('title', 'Project')}
          {md && head('madeAt', 'Made at')}
          {lg && <TableHead>Built with</TableHead>}
          {md && <TableHead className="text-right">Link</TableHead>}
          <TableHead className="w-12"><span className="sr-only">Details</span></TableHead>
        </TableRow>
      </TableHeader>
      {data.map((r, i) => {
        const repeat = p.sort.key === 'year' && data[i - 1]?.year === r.year
        const expanded = p.open.includes(r.id)
        const toggle = () => p.onToggleOpen(r.id)
        // a click on a link, a tech filter or selected text should not also expand the row
        const onRow = (e: MouseEvent) => {
          if ((e.target as HTMLElement).closest('a,button') || window.getSelection()?.toString()) return
          toggle()
        }
        return (
          <TableBody key={r.id} className={`divide-y-0 ${repeat ? 'is-repeat' : 'is-group-start'} ${expanded ? 'is-open' : ''}`}>
            <TableRow onClick={onRow} className="cursor-pointer hover:bg-transparent">
              <TableCell className={cell}>
                <span className={`tnum font-mono text-[14px] ${repeat ? 'text-muted-foreground/0 select-none' : 'text-muted-foreground'}`}>{r.year}</span>
              </TableCell>
              <TableCell className={cell}>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[16px] leading-snug font-semibold"><Highlight text={r.title} query={query} /></span>
                  {r.featured && <Badge variant="info" size="sm">Featured</Badge>}
                </div>
                {r.role && <p className="mt-0.5 font-mono text-[12.5px] text-muted-foreground">{r.role}</p>}
                {r.summary && !expanded && (
                  <p className="mt-1.5 line-clamp-1 max-w-[60ch] text-[14px] leading-[22px] text-muted-foreground"><Highlight text={r.summary} query={query} /></p>
                )}
                {!lg && !expanded && <div className="mt-2.5"><TechTags items={r.stack} selected={tech} onToggle={onToggleTech} /></div>}
              </TableCell>
              {md && <TableCell className={`${cell} text-[14px] text-muted-foreground`}><Highlight text={r.madeAt} query={query} /></TableCell>}
              {lg && <TableCell className={cell}><TechTags items={r.stack} selected={tech} onToggle={onToggleTech} /></TableCell>}
              {md && (
                <TableCell className={`${cell} text-right`}>
                  {r.link ? <LinkOut link={r.link} /> : <span className="text-muted-foreground/60" aria-label="No link">—</span>}
                </TableCell>
              )}
              <TableCell className={`${cell} text-right`}>
                <button type="button" onClick={toggle} aria-expanded={expanded} aria-controls={`details-${r.id}`}
                  aria-label={`${expanded ? 'Hide' : 'Show'} details for ${r.title}`}
                  className="-mt-2.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-accent-50 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent-600 dark:hover:bg-accent-400/10">
                  <Chevron open={expanded} />
                </button>
              </TableCell>
            </TableRow>
            <TableRow id={`details-${r.id}`} className="is-detail hover:bg-transparent">
              <TableCell colSpan={span} className="p-0! whitespace-normal">
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div key="d" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden px-1">
                      <RowDetails r={r} query={query} tech={tech} onToggleTech={onToggleTech} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </TableCell>
            </TableRow>
          </TableBody>
        )
      })}
    </Table>
  )
}

function Chevron({ open }: { open: boolean }): ReactNode {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"
      className={`transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}>
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

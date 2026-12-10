import {
  Badge, Button, DataTable, EmptyState, SearchInput, Select, Switch, Tag, ToggleGroup, ToggleGroupItem,
  type ColumnDef, type DataTableSort,
} from '@bzync/rui'
import { useMemo, useState } from 'react'
import { profile } from '../data/profile'
import { useMinWidth } from '../hooks'
import { Shell } from '../Shell'
import { LinkOut, TechTags } from './archive/cells'
import { filterAndSort, rows, sortOptions, techCounts, TOP_TECH, type Row } from './archive/data'
import { ThemeControl } from './ThemeControl'

export function ArchivePage() {
  const md = useMinWidth(768)
  const lg = useMinWidth(1024)
  const [query, setQuery] = useState('')
  const [tech, setTech] = useState<string[]>([])
  const [featuredOnly, setFeaturedOnly] = useState(false)
  const [allTech, setAllTech] = useState(false)
  const [sort, setSort] = useState<DataTableSort>({ key: 'year', dir: 'desc' })

  const toggleTech = (t: string) => setTech((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))
  const clearAll = () => { setQuery(''); setTech([]); setFeaturedOnly(false) }

  // Filter and sort here (not inside the table) so the toolbar, the count and the year grouping all agree.
  const data = useMemo(() => filterAndSort({ query, tech, featuredOnly, sort }), [query, tech, featuredOnly, sort])

  // When sorted by year, show each year once: later rows of the same year get a quieter cell.
  const repeatYear = useMemo(() => {
    const s = new Set<string>()
    if (sort.key === 'year') data.forEach((r, i) => { if (i > 0 && data[i - 1]?.year === r.year) s.add(r.id) })
    return s
  }, [data, sort.key])

  const years = rows.map((r) => Number(r.year))
  const filtering = query.trim() !== '' || tech.length > 0 || featuredOnly
  const shownTech = allTech ? techCounts : techCounts.slice(0, TOP_TECH)
  // keep selected chips visible even when collapsed
  const extraSelected = allTech ? [] : techCounts.filter(([t]) => tech.includes(t) && !shownTech.some(([s]) => s === t))

  const columns: ColumnDef<Row>[] = [
    {
      key: 'year', header: 'Year', sortable: true, width: '6rem',
      cell: (r) => (
        <span className={`tnum font-mono text-[14px] ${repeatYear.has(r.id) ? 'text-muted-foreground/0 select-none' : 'text-muted-foreground'}`}>
          {r.year}
        </span>
      ),
    },
    {
      key: 'title', header: 'Project', sortable: true,
      cell: (r) => (
        <div className="py-0.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[16px] leading-snug font-semibold text-foreground">{r.title}</span>
            {r.featured && <Badge variant="info" size="sm">Featured</Badge>}
          </div>
          {!md && <p className="mt-0.5 text-[14px] text-muted-foreground">{r.madeAt}</p>}
          {!lg && <div className="mt-2.5"><TechTags items={r.stack} selected={tech} onToggle={toggleTech} /></div>}
          {!md && r.link && <LinkOut link={r.link} />}
        </div>
      ),
    },
    {
      key: 'madeAt', header: 'Made at', sortable: true,
      cell: (r) => <span className="text-[14px] text-muted-foreground">{r.madeAt}</span>,
    },
    { key: 'stack', header: 'Built with', cell: (r) => <TechTags items={r.stack} selected={tech} onToggle={toggleTech} /> },
    {
      key: 'link', header: 'Link', align: 'right',
      cell: (r) => (r.link ? <LinkOut link={r.link} /> : <span className="text-muted-foreground/60" aria-label="No link">—</span>),
    },
  ]
  const hidden = [...(md ? [] : ['madeAt', 'link']), ...(lg ? [] : ['stack'])]

  return (
    <Shell>
      <div className="mx-auto max-w-[1240px] px-6 py-12 md:px-12 md:py-20 lg:px-16 xl:px-24">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <a href={import.meta.env.BASE_URL} className="group inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-accent-strong">
              <span aria-hidden="true" className="transition-transform motion-reduce:transition-none group-hover:-translate-x-1">←</span>
              {profile.name}
            </a>
            <h1 className="mt-2 text-[36px] leading-[40px] sm:text-[48px] sm:leading-[48px]">All projects</h1>
            <p className="mt-2 max-w-[52ch] text-[16px] leading-[26px] text-muted-foreground">
              {rows.length} projects from {Math.min(...years)} to {Math.max(...years)}: the featured case studies and the smaller
              tools, sites and experiments around them. Click any technology to filter by it.
            </p>
          </div>
          <ThemeControl />
        </header>

        <main id="content" tabIndex={-1} className="mt-10 outline-none">
          {/* Toolbar */}
          <section aria-label="Search and filters" className="rounded-xl border border-border bg-surface p-4 md:p-5">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-center md:gap-5">
              <SearchInput
                value={query}
                onValueChange={setQuery}
                placeholder="Search by name, workplace or technology"
                aria-label="Search projects"
                shortcut="/"
                size="lg"
                className="w-full"
              />
              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-[14px] whitespace-nowrap text-muted-foreground">Sort by</label>
                <Select
                  id="sort"
                  options={sortOptions}
                  value={sort.key && sort.dir ? `${sort.key}:${sort.dir}` : 'year:desc'}
                  onChange={(v) => { const [key = 'year', dir] = v.split(':'); setSort({ key, dir: dir === 'asc' ? 'asc' : 'desc' }) }}
                  size="lg"
                  triggerClassName="min-w-[11.5rem]"
                />
              </div>
              <Switch label="Featured only" checked={featuredOnly} onCheckedChange={setFeaturedOnly} />
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <p id="tech-label" className="mb-2.5 text-[14px] font-medium">Technology</p>
              <div className="flex flex-wrap items-center gap-1.5">
                <ToggleGroup type="multiple" value={tech} onValueChange={setTech} aria-labelledby="tech-label"
                  variant="outline" size="sm" className="contents">
                  {[...shownTech, ...extraSelected].map(([t, n]) => (
                    <ToggleGroupItem key={t} value={t}
                      className="min-h-9 rounded-full px-3 text-[14px] data-[state=on]:border-accent-600 data-[state=on]:bg-accent-600 data-[state=on]:text-white aria-pressed:border-accent-600 aria-pressed:bg-accent-600 aria-pressed:text-white">
                      {t} <span className="tnum ml-1.5 font-mono text-[12.5px] opacity-75">{n}</span>
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
                {techCounts.length > TOP_TECH && (
                  <Button variant="ghost" size="sm" className="min-h-9 rounded-full text-[14px]"
                    aria-expanded={allTech} onClick={() => setAllTech((v) => !v)}>
                    {allTech ? 'Show fewer' : `Show all ${techCounts.length}`}
                  </Button>
                )}
              </div>
            </div>
          </section>

          {/* Result summary: what you are looking at, and how to undo it */}
          <div className="mt-6 flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2" aria-live="polite">
            <p className="text-[14px] font-medium">
              {filtering ? `${data.length} of ${rows.length} projects` : `${rows.length} projects`}
            </p>
            {query.trim() && <Tag size="md" onRemove={() => setQuery('')}>“{query.trim()}”</Tag>}
            {featuredOnly && <Tag size="md" onRemove={() => setFeaturedOnly(false)}>Featured</Tag>}
            {tech.map((t) => <Tag key={t} size="md" onRemove={() => toggleTech(t)}>{t}</Tag>)}
            {filtering && (
              <Button variant="link" size="sm" className="min-h-11 px-1 text-[14px]" onClick={clearAll}>Clear all</Button>
            )}
          </div>

          {data.length === 0 ? (
            <EmptyState
              className="mt-4 rounded-xl border border-dashed border-border py-14"
              title="No projects match"
              description="Try a shorter search, or remove a technology filter."
              action={<Button variant="primary" onClick={clearAll}>Clear filters</Button>}
            />
          ) : (
            <DataTable<Row>
              className="archive-table mt-2"
              ariaLabel="All projects"
              getRowLabel={(r) => r.title}
              columns={columns}
              data={data}
              hiddenColumns={hidden}
              sort={sort}
              onSortChange={setSort}
              rowClassName={(r) => (repeatYear.has(r.id) ? 'is-repeat' : 'is-group-start')}
              searchable={false}
              pageSizeOptions={false}
              defaultPageSize={200}
              density="comfortable"
            />
          )}
        </main>
      </div>
    </Shell>
  )
}

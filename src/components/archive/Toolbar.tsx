import { Button, SearchInput, Select, Switch, Tag, ToggleGroup, ToggleGroupItem } from '@bzync/rui'
import { useState } from 'react'
import { rows, sortOptions, techCounts, TOP_TECH } from './data'
import type { ArchiveState } from './useArchiveState'

/** Search, sort and technology filters: open and ruled, no boxed panel, to match the rest of the site. */
export function Toolbar({ s }: { s: ArchiveState }) {
  const [allTech, setAllTech] = useState(false)
  const shown = allTech ? techCounts : techCounts.slice(0, TOP_TECH)
  // keep selected chips visible even when collapsed
  const extra = allTech ? [] : techCounts.filter(([t]) => s.tech.includes(t) && !shown.some(([x]) => x === t))

  return (
    <section aria-label="Search and filters" className="border-y border-border py-5">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-center md:gap-6">
        <SearchInput value={s.query} onValueChange={s.setQuery} size="lg" className="w-full" shortcut="/"
          placeholder="Search by name, workplace or technology" aria-label="Search projects" />
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-[14px] whitespace-nowrap text-muted-foreground">Sort by</label>
          <Select id="sort" options={sortOptions} size="lg" triggerClassName="min-w-[11.5rem]"
            value={`${s.sort.key}:${s.sort.dir}`}
            onChange={(v) => { const [key = 'year', dir] = v.split(':'); s.setSort({ key, dir: dir === 'asc' ? 'asc' : 'desc' }) }} />
        </div>
        <Switch label="Featured only" checked={s.featuredOnly} onCheckedChange={s.setFeaturedOnly} />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-1.5">
        <p id="tech-label" className="mr-2 font-mono text-[12.5px] tracking-wide text-muted-foreground uppercase">Technology</p>
        <ToggleGroup type="multiple" value={s.tech} onValueChange={s.setTech} aria-labelledby="tech-label"
          variant="outline" size="sm" className="contents">
          {[...shown, ...extra].map(([t, n]) => (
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
    </section>
  )
}

/** What you are looking at, and how to undo each filter. */
export function ResultSummary({ s, ids }: { s: ArchiveState; ids: string[] }) {
  const count = ids.length
  const allOpen = count > 0 && ids.every((id) => s.open.includes(id))
  return (
    <div className="mt-6 flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2" aria-live="polite">
      <p className="text-[14px] font-medium">
        {s.filtering ? `${count} of ${rows.length} projects` : `${rows.length} projects`}
      </p>
      {s.query.trim() && <Tag size="md" onRemove={() => s.setQuery('')}>“{s.query.trim()}”</Tag>}
      {s.featuredOnly && <Tag size="md" onRemove={() => s.setFeaturedOnly(false)}>Featured</Tag>}
      {s.tech.map((t) => <Tag key={t} size="md" onRemove={() => s.toggleTech(t)}>{t}</Tag>)}
      {s.filtering && <Button variant="link" size="sm" className="min-h-11 px-1 text-[14px]" onClick={s.clearAll}>Clear all</Button>}
      {count > 0 && (
        <Button variant="ghost" size="sm" className="ml-auto min-h-11 text-[14px]" onClick={() => s.setOpen(allOpen ? [] : ids)}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </Button>
      )}
    </div>
  )
}

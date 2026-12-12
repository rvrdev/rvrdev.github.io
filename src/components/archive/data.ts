import type { DataTableSort } from '@bzync/rui'
import { profile, type Project } from '../../data/profile'

/** One row of the archive table: a featured project or a smaller one. */
export interface Row {
  id: string
  year: string
  title: string
  madeAt: string
  stack: string[]
  featured: boolean
  /** Featured projects only: the role and one-line summary from the home page. */
  role?: string
  summary?: string
  /** The full project, for the expanded row: highlights, every link, system outline, screenshot. */
  project?: Project
  link?: { label: string; href: string }
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** Featured projects plus the smaller ones from `profile.archive`. */
export const rows: Row[] = [
  ...profile.projects.map((p) => ({
    id: slug(p.title), year: p.year, title: p.title, madeAt: p.madeAt, stack: p.stack, featured: true, role: p.role, summary: p.summary, project: p,
    ...(p.links[0] && { link: { label: p.links[0].label, href: p.links[0].href } }),
  })),
  ...profile.archive.map((a) => ({ id: slug(a.title), ...a, featured: false })),
]

/** Every technology with its project count, most used first. */
export const techCounts = (() => {
  const m = new Map<string, number>()
  rows.forEach((r) => r.stack.forEach((s) => m.set(s, (m.get(s) ?? 0) + 1)))
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
})()
export const TOP_TECH = 8

export const sortOptions = [
  { value: 'year:desc', label: 'Newest first' },
  { value: 'year:asc', label: 'Oldest first' },
  { value: 'title:asc', label: 'Name, A to Z' },
  { value: 'madeAt:asc', label: 'Workplace, A to Z' },
]
const sortValue = (r: Row, key: string) => (key === 'year' ? Number(r.year) : key === 'madeAt' ? r.madeAt : r.title)

/** The rows that match the search and filters, in the chosen order (ties broken by title). */
export function filterAndSort({ query, tech, featuredOnly, sort }: {
  query: string; tech: string[]; featuredOnly: boolean; sort: DataTableSort
}) {
  const q = query.trim().toLowerCase()
  const list = rows.filter((r) =>
    (!featuredOnly || r.featured) &&
    tech.every((t) => r.stack.includes(t)) &&
    (!q || `${r.title} ${r.madeAt} ${r.stack.join(' ')} ${r.year} ${r.role ?? ''} ${r.summary ?? ''}`.toLowerCase().includes(q)))
  const { key, dir } = sort
  if (key && dir) {
    const sign = dir === 'asc' ? 1 : -1
    list.sort((a, b) => {
      const x = sortValue(a, key), y = sortValue(b, key)
      return (x < y ? -1 : x > y ? 1 : 0) * sign || a.title.localeCompare(b.title)
    })
  }
  return list
}

import type { DataTableSort } from '@bzync/rui'
import { useSearchParams } from 'react-router-dom'

const DEFAULT_SORT = 'year:desc'

/**
 * Search, filters, sort and expanded rows, kept in the URL (?q=…&tech=React&featured=1&sort=title:asc&open=nextsql)
 * so a filtered view can be shared or bookmarked and survives a reload. Defaults are left out of the URL.
 */
export function useArchiveState() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const tech = params.get('tech')?.split(',').filter(Boolean) ?? []
  const featuredOnly = params.get('featured') === '1'
  const open = params.get('open')?.split(',').filter(Boolean) ?? []
  const [key = 'year', dir] = (params.get('sort') ?? DEFAULT_SORT).split(':')
  const sort: DataTableSort = { key, dir: dir === 'asc' ? 'asc' : 'desc' }

  // replace, not push: typing a search should not fill the back button with one entry per letter
  const update = (changes: Record<string, string | null>) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
      return next
    }, { replace: true, preventScrollReset: true })

  const setTech = (list: string[]) => update({ tech: list.length ? list.join(',') : null })
  const setOpen = (ids: string[]) => update({ open: ids.length ? ids.join(',') : null })

  return {
    query, tech, featuredOnly, sort, open,
    filtering: query.trim() !== '' || tech.length > 0 || featuredOnly,
    setQuery: (q: string) => update({ q: q || null }),
    setTech,
    toggleTech: (t: string) => setTech(tech.includes(t) ? tech.filter((x) => x !== t) : [...tech, t]),
    setOpen,
    toggleOpen: (id: string) => setOpen(open.includes(id) ? open.filter((x) => x !== id) : [...open, id]),
    setFeaturedOnly: (on: boolean) => update({ featured: on ? '1' : null }),
    setSort: (s: DataTableSort) => {
      const v = s.key && s.dir ? `${s.key}:${s.dir}` : null
      update({ sort: v === DEFAULT_SORT ? null : v })
    },
    clearAll: () => update({ q: null, tech: null, featured: null }),
  }
}

export type ArchiveState = ReturnType<typeof useArchiveState>

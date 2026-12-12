import { useEffect, useState } from 'react'

/** The time now in an IANA time zone, as { hm: "11:25", s: "01", period: "PM" }. */
function timeIn(timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-PH', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return { hm: `${get('hour')}:${get('minute')}`, s: get('second'), period: get('dayPeriod').toUpperCase() }
}

/** Current time in a given IANA time zone, ticking on each whole second. */
export function useLocalTime(timeZone: string) {
  const [time, setTime] = useState(() => timeIn(timeZone))
  useEffect(() => {
    let id = 0
    const tick = () => {
      setTime(timeIn(timeZone))
      // schedule the next update right after the next whole second, so the clock never drifts or skips
      id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    }
    tick()
    return () => window.clearTimeout(id)
  }, [timeZone])
  return time
}

/** Which of the given section ids is currently in view, for the nav's active state. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? '')
  useEffect(() => {
    const seen = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting))
        const hit = ids.find((id) => seen.get(id))
        if (hit) setActive(hit)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ids])
  return active
}

/** Whether the viewport is at least `px` wide, updating as it resizes. */
export function useMinWidth(px: number) {
  const q = `(min-width: ${px}px)`
  const [ok, setOk] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setOk(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return ok
}

/** Sets the tab title while the calling page is shown, and puts the previous one back after. */
export function usePageTitle(title: string) {
  useEffect(() => {
    const prev = document.title
    document.title = title
    return () => { document.title = prev }
  }, [title])
}

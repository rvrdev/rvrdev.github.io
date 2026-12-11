import { motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'

/** A cobalt hairline across the top of the page that fills as you read down. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return (
    <motion.div aria-hidden="true" style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-(--z-tooltip) h-[2px] origin-left bg-accent-600 dark:bg-accent-400" />
  )
}

/**
 * A soft cobalt glow that follows the pointer (large screens with a mouse only).
 * Skipped for touch and for visitors who prefer reduced motion. Updates go straight to a
 * CSS variable once per frame, so moving the mouse never re-renders React.
 */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    const ok = window.matchMedia('(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    if (!el || !ok.matches) return
    let frame = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--x', `${e.clientX}px`)
        el.style.setProperty('--y', `${e.clientY}px`)
        el.style.opacity = '1'
      })
    }
    const leave = () => { el.style.opacity = '0' }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])
  return <div ref={ref} aria-hidden="true" className="spotlight pointer-events-none fixed inset-0 z-(--z-sticky) opacity-0 transition-opacity duration-500 max-lg:hidden" />
}

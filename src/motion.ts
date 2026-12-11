import type { Variants } from 'framer-motion'

/**
 * Shared motion settings. Content fades in and rises a few pixels; Shell's MotionConfig
 * honours "reduce motion", which drops the rise and keeps only the fade.
 */
const ease = [0.22, 1, 0.36, 1] as const

const variants: Variants = {
  hidden: { opacity: 0, y: 16 },
  // Only set a delay when one is given, so a parent's stagger still applies in the intro.
  shown: (delay?: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease, ...(delay ? { delay } : {}) } }),
}

/** Reveal on scroll: trigger a little before the element is fully on screen, and only once. */
export const inView = {
  initial: 'hidden',
  whileInView: 'shown',
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  variants,
} as const

/** The sidebar's entrance on page load: children rise in one after another. */
export const intro = {
  parent: {
    initial: 'hidden',
    animate: 'shown',
    variants: { hidden: {}, shown: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } },
  },
  child: { variants },
} as const

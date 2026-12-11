import { motion } from 'framer-motion'
import type { ComponentProps } from 'react'
import { inView } from '../motion'

/** A block that fades and rises in on first scroll into view. `delay` (seconds) staggers siblings. */
export function Reveal({ delay = 0, ...props }: ComponentProps<typeof motion.div> & { delay?: number }) {
  return <motion.div {...inView} custom={delay} {...props} />
}

/**
 * A list row that reveals on scroll. It animates its own opacity, so any hover dimming
 * belongs on an element inside it; otherwise the inline opacity left behind would override it.
 */
export function RevealLi(props: ComponentProps<typeof motion.li>) {
  return <motion.li {...inView} {...props} />
}

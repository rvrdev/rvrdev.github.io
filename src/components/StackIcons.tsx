import type { CSSProperties } from 'react'
import { stackIcons, type StackName } from '../data/stack'

/** Near-black brand colours (Next.js) would vanish in dark mode, so those fall back to the text colour. */
function brandColour(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return (r ?? 0) + (g ?? 0) + (b ?? 0) < 120 ? 'var(--color-foreground)' : `#${hex}`
}

/**
 * A row of tech logos. They sit in the muted text colour and take their brand colour on hover.
 * Each one is an image named for screen readers, with the name as a hover tooltip too.
 */
export function StackIcons({ items }: { items: StackName[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-4 p-0">
      {items.map((name) => {
        const icon = stackIcons[name]
        return (
          <li key={name} style={{ '--brand': brandColour(icon.hex) } as CSSProperties}>
            <svg role="img" aria-label={name} viewBox="0 0 24 24" fill="currentColor"
              className="size-6 text-muted-foreground transition-colors duration-200 hover:text-(--brand)">
              <title>{name}</title>
              <path d={icon.path} />
            </svg>
          </li>
        )
      })}
    </ul>
  )
}

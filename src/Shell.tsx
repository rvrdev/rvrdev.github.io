import { ThemeProvider } from '@bzync/rui'
import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

/** Cobalt accent: the page's single colour. Drives --color-primary, links, highlights and focus rings. */
const cobalt = {
  50: '#eef2ff', 100: '#dfe6ff', 200: '#c2d0ff', 300: '#93adff', 400: '#6585fb',
  500: '#4467f0', 600: '#2f52d9', 700: '#2643b3', 800: '#22398f', 900: '#203473', 950: '#161f45',
} as const

/** Graphite neutrals: grey with a slight cool cast, to sit with the cobalt. */
const neutral = {
  50: '#f6f7f9', 100: '#eef0f3', 200: '#e1e4ea', 300: '#c9ced8', 400: '#9aa1b0',
  500: '#6b7282', 600: '#4a5061', 700: '#373c4a', 800: '#23272f', 900: '#181b22', 950: '#0f1117',
} as const

/** Theme and page frame shared by every page (home and archive). */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      applyToRoot
      defaultTheme="system"
      storageKey="portfolio-theme"
      palette={{
        accent: cobalt,
        neutral,
        fonts: {
          sans: '"Inter Variable", Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          display: '"Inter Variable", Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
        },
      }}
      lightPalette={{
        tokens: { '--color-bg': '#f6f7f9', '--color-surface': '#ffffff', '--color-foreground': '#181b22', '--color-border': '#e1e4ea', '--color-muted-foreground': '#4a5061' },
      }}
      darkPalette={{
        tokens: { '--color-bg': '#0f1117', '--color-surface': '#161922', '--color-foreground': '#e6e8ee', '--color-border': '#272b36', '--color-muted-foreground': '#a9afbd' },
      }}
      className="min-h-screen bg-bg text-foreground"
    >
      <a href="#content"
        className="sr-only z-(--z-tooltip) bg-accent-700 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      {/* "user": with reduce-motion on, animations skip movement and only fade */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  )
}

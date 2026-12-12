import { CommandPalette, useCommand, useTheme, type CommandItem } from '@bzync/rui'
import { useNavigate } from 'react-router-dom'
import { profile } from '../data/profile'

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent)
const mod = isMac ? '⌘' : 'Ctrl'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
] as const

const open = (href: string) => window.open(href, '_blank', 'noopener')

/** ⌘K / Ctrl+K palette: jump to a section, open a project, switch theme, copy the email address. */
export function CommandMenu() {
  const { resolvedTheme, setTheme } = useTheme()
  const navigate = useNavigate()
  const email = profile.contact.items.find((c) => c.href.startsWith('mailto:'))
  const links = profile.contact.items.filter((c) => !c.href.startsWith('mailto:'))

  const items: CommandItem[] = [
    ...sections.map((s) => ({
      id: `go-${s.id}`, group: 'Go to', label: s.label,
      onSelect: () => { location.hash = s.id },
    })),
    ...(profile.archive.length > 0
      ? [{ id: 'go-archive', group: 'Go to', label: 'Project archive', onSelect: () => { void navigate('/archive') } }]
      : []),
    ...profile.projects.flatMap((p) => {
      const first = p.links[0]
      return first
        ? [{ id: `p-${p.title}`, group: 'Projects', label: p.title, description: p.summary, keywords: p.stack, onSelect: () => open(first.href) }]
        : []
    }),
    ...(email
      ? [{
          id: 'copy-email', group: 'Contact', label: 'Copy email address', description: email.href.replace('mailto:', ''),
          onSelect: () => void navigator.clipboard?.writeText(email.href.replace('mailto:', '')),
        }]
      : []),
    ...links.map((c) => ({ id: `c-${c.label}`, group: 'Contact', label: `Open ${c.label}`, onSelect: () => open(c.href) })),
    ...(profile.resumeUrl ? [{ id: 'resume', group: 'Contact', label: 'View résumé', onSelect: () => open(profile.resumeUrl ?? '') }] : []),
    {
      id: 'theme', group: 'Settings', keywords: ['dark', 'light', 'mode', 'theme'],
      label: resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      onSelect: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
    },
  ]

  return <CommandPalette items={items} placeholder="Jump to a section, project or link…" emptyText="Nothing matches that." />
}

/**
 * The visible way in for mouse users. Large screens only: there the sidebar stays on screen,
 * so returning focus to this button when the palette closes never scrolls the page back up.
 */
export function CommandHint() {
  const { setOpen } = useCommand()
  return (
    <button type="button" onClick={() => setOpen(true)}
      className="group mt-10 inline-flex min-h-11 items-center gap-2 text-[14px] text-muted-foreground hover:text-foreground max-lg:hidden!">
      <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[12px] leading-4 group-hover:border-foreground/40">{mod} K</kbd>
      Quick navigation
    </button>
  )
}

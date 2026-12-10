import { profile } from '../data/profile'
import { ThemeControl } from './ThemeControl'
import { Logo } from './Logo'
import { useActiveSection, useLocalTime } from '../hooks'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
] as const
const ids = sections.map((s) => s.id)

/** Left column: who, what, where to go. Pinned to the viewport on large screens. */
export function Sidebar() {
  const active = useActiveSection(ids)
  const time = useLocalTime(profile.timeZone)
  return (
    <header className="pt-12 md:pt-20 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <a href="#top" aria-label="Back to top" className="mb-8 inline-block">
          <Logo className="h-10 w-auto" />
        </a>
        <h1 className="text-[clamp(34px,4vw,44px)] leading-[1.1]">
          <a href="#top">{profile.name}</a>
        </h1>
        <p className="mt-3 text-[20px] leading-snug font-medium tracking-[-0.01em]">{profile.role}</p>
        <p className="mt-4 max-w-[32ch] text-[18px] leading-[1.6] text-muted-foreground">{profile.tagline}</p>
        <p className="mt-6 flex items-center gap-2 text-[16px]">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#16a34a] shadow-[0_0_0_4px_rgb(22_163_74/0.18)]" />
          {profile.availability}
        </p>

        <nav aria-label="Sections" className="mt-14 max-lg:hidden!">
          <ul className="m-0 list-none p-0">
            {sections.map((s) => {
              const on = active === s.id
              return (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={on ? 'location' : undefined}
                    className="group flex min-h-11 items-center gap-4 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600">
                    <span aria-hidden="true"
                      className={`h-px transition-all duration-300 motion-reduce:transition-none ${
                        on ? 'w-16 bg-foreground' : 'w-8 bg-(--nav-idle-line,var(--color-muted-foreground)) group-hover:w-16 group-hover:bg-foreground'
                      }`} />
                    <span className={`text-[16px] font-medium transition-colors ${on ? 'text-foreground' : 'text-(--nav-idle,var(--color-muted-foreground)) group-hover:text-foreground'}`}>
                      {s.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px]">
        {profile.contact.items.map((c) => (
          <a key={c.label} href={c.href}
            className="inline-flex min-h-11 items-center text-[16px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            {c.label}
          </a>
        ))}
        <ThemeControl />
        <span className="tnum basis-full font-mono text-[14px] text-muted-foreground">
          <time aria-label={`Local time ${time.hm} ${time.period}`}>
            <span className="text-foreground">{time.hm}</span> <span aria-hidden="true">{time.s}</span>{' '}
            <span className="text-foreground">{time.period}</span>
          </time>{' '}
          in the {profile.location}
        </span>
      </div>
    </header>
  )
}

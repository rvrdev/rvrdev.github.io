import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { intro } from '../motion'
import { CommandHint } from './CommandMenu'
import { ThemeControl } from './ThemeControl'
import { Logo } from './Logo'
import { useActiveSection, useLocalTime } from '../hooks'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
] as const
const ids = sections.map((s) => s.id)

/** Left column: who, what, where to go. Pinned to the viewport on large screens. */
export function Sidebar() {
  const active = useActiveSection(ids)
  const time = useLocalTime(profile.timeZone)
  return (
    <motion.header {...intro.parent} className="pt-12 md:pt-20 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
      <motion.div variants={intro.parent.variants}>
        <motion.a {...intro.child} href="#top" aria-label="Back to top" className="mb-8 inline-block">
          <Logo className="h-10 w-auto" />
        </motion.a>
        <motion.h1 {...intro.child} className="text-[36px] leading-[40px] sm:text-[48px] sm:leading-[48px]">
          <a href="#top">{profile.name}</a>
        </motion.h1>
        <motion.p {...intro.child} className="mt-3 text-[18px] leading-7 font-medium tracking-[-0.025em] sm:text-[20px]">{profile.role}</motion.p>
        <motion.p {...intro.child} className="mt-4 max-w-xs text-[16px] leading-6 text-muted-foreground">{profile.tagline}</motion.p>
        <motion.p {...intro.child} className="mt-6 flex items-center gap-2 text-[14px]">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#16a34a] shadow-[0_0_0_4px_rgb(22_163_74/0.18)]" />
          {profile.availability}
        </motion.p>

        <motion.nav {...intro.child} aria-label="Sections" className="mt-14 max-lg:hidden!">
          <ul className="m-0 list-none p-0">
            {sections.map((s) => {
              const on = active === s.id
              return (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={on ? 'location' : undefined}
                    className="group flex min-h-11 items-center gap-4 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600">
                    <span aria-hidden="true"
                      className={`h-px transition-all duration-300 motion-reduce:transition-none ${
                        on ? 'w-16 bg-foreground' : 'w-8 bg-(--nav-idle-line) group-hover:w-16 group-hover:bg-foreground'
                      }`} />
                    <span className={`text-[12px] leading-4 font-bold tracking-[0.1em] uppercase transition-colors ${on ? 'text-foreground' : 'text-(--nav-idle) group-hover:text-foreground'}`}>
                      {s.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </motion.nav>
        <motion.div {...intro.child}><CommandHint /></motion.div>
      </motion.div>

      <motion.div {...intro.child} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 text-[14px]">
        {profile.contact.items.map((c) => (
          <a key={c.label} href={c.href}
            className="inline-flex min-h-11 items-center text-[14px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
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
      </motion.div>
    </motion.header>
  )
}

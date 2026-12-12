import { Link } from '@bzync/rui'
import { Link as RouterLink } from 'react-router-dom'
import { profile } from '../data/profile'
import { Highlights, HoverPanel, StackLine } from './Entry'
import { Reveal, RevealLi } from './Reveal'
import { Section } from './Section'
import { SystemThumb } from './SystemThumb'

export function Projects() {
  const github = profile.contact.items.find((c) => c.href.includes('github.com'))
  return (
    <Section id="projects" title="Projects">
      <ol className="group/list m-0 list-none space-y-12 p-0">
        {profile.projects.map((p) => {
          const [primary, ...more] = p.links
          return (
            <RevealLi key={p.title}>
              <div className="group relative isolate grid grid-cols-[minmax(0,1fr)] gap-4 pb-1 transition-opacity motion-reduce:transition-none sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
                <HoverPanel />

                <div className="order-2 sm:order-1 sm:pt-1">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt=""
                      width={1120}
                      height={700}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full max-w-[220px] rounded-md border border-border object-cover object-top transition-colors group-hover:border-accent-300 dark:group-hover:border-accent-400/40"
                    />
                  ) : (
                    <SystemThumb project={p} />
                  )}
                </div>

                <div className="order-1 sm:order-2">
                  <h3 className="text-[16px] leading-snug font-medium tracking-normal">
                    {primary ? (
                      <a href={primary.href}
                        aria-label={`${p.title} (${primary.label}, opens link)`}
                        className="inline-flex items-baseline gap-1.5 group-hover:text-accent-strong focus-visible:text-accent-strong lg:after:absolute lg:after:-inset-x-6 lg:after:-inset-y-4 lg:after:rounded-md">
                        {p.title}
                        <span aria-hidden="true" className="text-[14px] transition-transform motion-reduce:transition-none group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                      </a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <p className="mt-1 font-mono text-[12px] leading-4 font-semibold tracking-wide text-muted-foreground uppercase">
                    <span className="tnum">{p.year}</span> · {p.role}
                  </p>
                  <p className="mt-2 text-[14px] leading-normal text-muted-foreground">{p.summary}</p>
                  <Highlights items={p.highlights} />
                  {more.length > 0 && (
                    <div className="relative z-10 mt-1 flex flex-wrap gap-x-5">
                      {more.map((l) => (
                        <Link key={l.label} href={l.href} variant="underline"
                          className="inline-flex min-h-11 items-center text-[14px] font-medium">
                          {l.label} ↗
                        </Link>
                      ))}
                    </div>
                  )}
                  <StackLine items={p.stack} />
                </div>
              </div>
            </RevealLi>
          )
        })}
      </ol>
      <Reveal className="mt-12 flex flex-wrap gap-x-8 gap-y-1">
        {profile.archive.length > 0 && (
          <RouterLink to="/archive"
            className="group inline-flex min-h-11 items-center gap-1.5 text-[16px] font-semibold hover:text-accent-strong">
            View full project archive
            <span aria-hidden="true" className="transition-transform motion-reduce:transition-none group-hover:translate-x-1">→</span>
          </RouterLink>
        )}
        {github && (
          <a href={github.href}
            className="group inline-flex min-h-11 items-center gap-1.5 text-[16px] text-muted-foreground hover:text-accent-strong">
            More on Github
            <span aria-hidden="true" className="transition-transform motion-reduce:transition-none group-hover:translate-x-1">↗</span>
          </a>
        )}
      </Reveal>
    </Section>
  )
}

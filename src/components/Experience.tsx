import { profile } from '../data/profile'
import { Entry, Highlights, StackLine } from './Entry'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="group/list m-0 list-none space-y-12 p-0">
        {profile.experience.map((j) => (
          <Entry key={j.id} when={j.when} title={`${j.title} · ${j.org}`} subtitle={j.location} href={j.href}>
            <p className="mt-2 text-[14px] leading-normal text-muted-foreground">{j.summary}</p>
            {j.highlights && j.highlights.length > 0 && (
              <Highlights items={j.highlights} />
            )}
            <StackLine items={j.stack} />
          </Entry>
        ))}
      </ol>
      {profile.resumeUrl && (
        <a href={profile.resumeUrl}
          className="mt-12 inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:text-accent-strong hover:underline">
          View full résumé <span aria-hidden="true">↗</span>
        </a>
      )}
    </Section>
  )
}

import { profile } from '../data/profile'
import { Entry } from './Entry'
import { Section } from './Section'

export function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="group/list m-0 list-none space-y-12 p-0">
        {profile.education.map((s) => (
          <Entry key={s.degree + s.school} when={s.when} title={s.degree} subtitle={s.school}>
            <p className="mt-0.5 text-[14px] text-muted-foreground">{s.location}</p>
          </Entry>
        ))}
      </ol>
    </Section>
  )
}

import { profile } from '../data/profile'
import { Section } from './Section'

export function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-[16px] leading-[26px] text-muted-foreground">
        {profile.bio.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
      <dl className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 text-[14px] leading-normal sm:grid-cols-2">
        {Object.entries(profile.skills).map(([group, items]) => (
          <div key={group}>
            <dt className="font-medium">{group}</dt>
            <dd className="m-0 mt-1 text-muted-foreground">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

import { profile } from '../data/profile'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { StackIcons } from './StackIcons'

export function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-[16px] leading-[26px] text-muted-foreground">
        {profile.bio.map((p) => (
          <Reveal key={p.slice(0, 24)}><p>{p}</p></Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        <h3 className="sr-only">Tech I work with</h3>
        <StackIcons items={profile.skills} />
      </Reveal>
    </Section>
  )
}

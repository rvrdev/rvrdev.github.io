import { profile } from '../data/profile'

const link = 'font-medium text-foreground underline decoration-border underline-offset-4 hover:text-accent-strong hover:decoration-current'

/** Closing note at the end of the content column: how to get in touch, then how the site was made. */
export function Colophon() {
  const email = profile.contact.items.find((c) => c.href.startsWith('mailto:'))
  return (
    <footer className="max-w-[52ch] pb-16 text-[14px] leading-relaxed text-muted-foreground lg:pb-0">
      {email && (
        <p className="mb-6 text-[16px] leading-[26px]">
          {profile.contact.line}{' '}
          <a href={email.href} className={link}>{email.href.replace('mailto:', '')}</a>
        </p>
      )}
      <p>
        Built with React, Vite and{' '}
        <a href="https://www.npmjs.com/package/@bzync/rui" className={link}>@bzync/rui</a>.
      </p>
    </footer>
  )
}

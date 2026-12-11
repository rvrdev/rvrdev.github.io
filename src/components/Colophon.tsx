import { useState } from 'react'
import { profile } from '../data/profile'
import { Reveal } from './Reveal'

const link = 'font-medium text-foreground underline decoration-border underline-offset-4 hover:text-accent-strong hover:decoration-current'

/** Closing note at the end of the content column: how to get in touch, then how the site was made. */
export function Colophon() {
  const email = profile.contact.items.find((c) => c.href.startsWith('mailto:'))
  return (
    <footer className="max-w-[52ch] pb-16 text-[14px] leading-relaxed text-muted-foreground lg:pb-0">
      <Reveal>
        {email && (
          <p className="mb-6 text-[16px] leading-[26px]">
            {profile.contact.line}{' '}
            <a href={email.href} className={link}>{email.href.replace('mailto:', '')}</a>{' '}
            <CopyEmail address={email.href.replace('mailto:', '')} />
          </p>
        )}
        <p>
          Built with React, Vite and{' '}
          <a href="https://rui.bzync.com" className={link}>@bzync/rui</a>.
        </p>
      </Reveal>
    </footer>
  )
}

/** Copies the address and says so for two seconds; screen readers hear "Copied" too. */
function CopyEmail({ address }: { address: string }) {
  const [copied, setCopied] = useState(false)
  if (!navigator.clipboard) return null
  const copy = () => {
    void navigator.clipboard.writeText(address).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    })
  }
  return (
    <button type="button" onClick={copy}
      className="relative ml-1 font-mono after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] text-[12px] tracking-wide text-muted-foreground uppercase hover:text-accent-strong">
      <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy'}</span>
    </button>
  )
}

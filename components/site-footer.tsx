import { ArrowUpRight } from 'lucide-react'

import { InfoTrigger } from '@/components/footer-info-dialog'
import { LogoMark } from '@/components/logo'
import { StatusDot } from '@/components/status-dot'
import { footerColumns } from '@/lib/monitoring-data'

const footerLinkClass =
  'inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60'

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface px-6 pt-16 pb-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="max-w-xs">
            <a
              href="#top"
              aria-label="PingCheck — back to top"
              className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              <LogoMark />
              <span className="text-[15px] font-semibold tracking-tight text-foreground">
                PingCheck
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Know Before They Tell You.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <StatusDot status="operational" pulse />
              All systems operational
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav
              key={column.title}
              id={column.title === 'Resources' ? 'resources' : undefined}
              aria-label={column.title}
              className="scroll-mt-24"
            >
              <h2 className="font-mono text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                {column.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.info ? (
                      <InfoTrigger topic={link.info} className={footerLinkClass} />
                    ) : (
                      <a
                        href={link.href}
                        className={footerLinkClass}
                        {...(link.external
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                      >
                        {link.label}
                        {link.external ? (
                          <ArrowUpRight
                            className="size-3.5"
                            aria-hidden="true"
                          />
                        ) : null}
                        {link.external ? (
                          <span className="sr-only">
                            {' '}
                            (opens in a new tab)
                          </span>
                        ) : null}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} PingCheck. All rights reserved.</p>
          <p className="font-mono tracking-[0.16em] uppercase">
            PingCheck. Detect. Respond.
          </p>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

import { LogoMark } from '@/components/logo'
import { StartMonitoringButton } from '@/components/start-monitoring-dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Documentation', href: '#resources' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6">
        <a
          href="#top"
          aria-label="Monitor — back to top"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          onClick={() => setOpen(false)}
        >
          <LogoMark />
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            PingCheck
          </span>
          <span className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] leading-none tracking-[0.12em] text-muted-foreground uppercase">
            Beta
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-1.5 lg:flex">
          <StartMonitoringButton
            mode="signin"
            variant="ghost"
            className="h-9 px-3 text-[13px] text-muted-foreground hover:bg-elevated hover:text-foreground"
          >
            Sign in
          </StartMonitoringButton>
          <StartMonitoringButton className="h-9 px-4 text-[13px]">
            Get started
          </StartMonitoringButton>
        </div>

        <Button
          variant="ghost"
          size="icon"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
          className="size-9 text-foreground hover:bg-elevated lg:hidden"
        >
          {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
        </Button>
      </div>

      <div
        id="mobile-nav"
        inert={!open}
        aria-hidden={!open}
        className={cn(
          'overflow-hidden border-border bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 ease-out lg:hidden',
          open ? 'max-h-[28rem] border-t opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav aria-label="Mobile" className="px-6 pt-4 pb-6">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-border/60">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-2">
            <StartMonitoringButton
              mode="signin"
              variant="outline"
              className="h-10 w-full bg-transparent text-sm"
            >
              Sign in
            </StartMonitoringButton>
            <StartMonitoringButton className="h-10 w-full text-sm">
              Get started
            </StartMonitoringButton>
          </div>
        </nav>
      </div>
    </header>
  )
}

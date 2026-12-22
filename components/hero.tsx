import { ArrowRight } from 'lucide-react'

import { DashboardPreview } from '@/components/dashboard-preview'
import { StartMonitoringButton } from '@/components/start-monitoring-dialog'
import { StatusDot } from '@/components/status-dot'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pt-16 pb-20 sm:pt-20 lg:pt-28 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] opacity-55 [mask-image:radial-gradient(ellipse_62%_62%_at_50%_0%,black,transparent)]"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted-foreground">
          <StatusDot status="operational" pulse />
          Monitoring for developers, agencies and teams
        </p>

        <h1 className="mt-7 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[4.75rem]">
          <span className="block">Know Before</span>{' '}
          <span className="block text-muted-foreground">They Tell You.</span>
        </h1>

        <p className="mt-7 flex items-center font-mono text-[11px] tracking-[0.22em] text-foreground uppercase sm:text-xs">
          Monitor
          <span
            aria-hidden="true"
            className="mx-2.5 inline-block size-1 rounded-full bg-muted-foreground align-middle"
          />
          Detect
          <span
            aria-hidden="true"
            className="mx-2.5 inline-block size-1 rounded-full bg-muted-foreground align-middle"
          />
          Respond
        </p>

        <p className="mt-6 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
          Your applications don&apos;t always tell you when something goes
          wrong. Your clients shouldn&apos;t have to either. Monitor websites
          and APIs continuously, detect failures early, and know when something
          needs your attention.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <StartMonitoringButton className="h-11 w-full px-5 text-sm sm:w-auto">
            Start monitoring
            <ArrowRight className="size-4" />
          </StartMonitoringButton>
          <a
            href="#product"
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-11 w-full bg-transparent px-5 text-sm sm:w-auto',
            )}
          >
            Explore the platform
          </a>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          No credit card required · Get started in minutes
        </p>
      </div>

      <div className="mx-auto mt-14 w-full max-w-6xl text-left sm:mt-16">
        <DashboardPreview />
      </div>
    </section>
  )
}

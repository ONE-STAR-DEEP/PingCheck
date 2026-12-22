import { ArrowRight } from 'lucide-react'

import { StartMonitoringButton } from '@/components/start-monitoring-dialog'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CtaSection() {
  return (
    <section
      id="get-started"
      className="relative overflow-hidden border-t border-border px-6 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 -z-10 opacity-45 [mask-image:radial-gradient(ellipse_55%_60%_at_50%_50%,black,transparent)]"
      />

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Start monitoring
        </p>
        <h2 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-foreground sm:text-5xl lg:text-[3.75rem]">
          {"Don't wait for someone to tell you something is broken."}
        </h2>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Start monitoring your applications and APIs. Know when something goes
          wrong and respond sooner.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <StartMonitoringButton className="h-11 w-full px-5 text-sm sm:w-auto">
            Start monitoring
            <ArrowRight className="size-4" />
          </StartMonitoringButton>
          <a
            href="#features"
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-11 w-full bg-transparent px-5 text-sm sm:w-auto',
            )}
          >
            Explore features
          </a>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          Free plan includes 5 monitors · No credit card required
        </p>
      </div>
    </section>
  )
}

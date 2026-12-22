import { Section, SectionHeading } from '@/components/section-heading'
import { principles } from '@/lib/monitoring-data'

export function PhilosophySection() {
  return (
    <Section id="philosophy">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-16">
        <SectionHeading
          eyebrow="Philosophy"
          title="Less guessing. More visibility."
          description="Checking applications manually doesn't scale, and it only works when you remember to look. Monitoring should run on its own — quietly sending requests on a schedule and telling you the moment something changes."
        />

        <div className="rounded-xl border border-border bg-card">
          {principles.map((principle, index) => {
            const Icon = principle.icon
            return (
              <article
                key={principle.title}
                className="flex gap-4 p-5 sm:gap-5 sm:p-6 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-border"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-elevated text-foreground/80">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10px] text-subtle">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[15px] font-medium tracking-tight text-foreground">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

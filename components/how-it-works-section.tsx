import { Section, SectionHeading } from '@/components/section-heading'
import { steps } from '@/lib/monitoring-data'

export function HowItWorksSection() {
  return (
    <Section id="how-it-works">
      <SectionHeading
        eyebrow="How it works"
        title="From failure to notification in seconds."
        description="Four steps between a problem in production and a message on your phone."
      />

      <ol className="mt-14 grid gap-0 md:grid-cols-4 md:gap-6">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1
          return (
            <li key={step.number} className="flex gap-4 md:block">
              <div className="flex flex-col items-center md:w-full md:flex-row">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-card font-mono text-xs text-foreground">
                  {step.number}
                </span>
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="mt-3 w-px flex-1 bg-border md:mt-0 md:ml-4 md:h-px md:w-auto md:flex-1"
                  />
                ) : null}
              </div>
              <div className="min-w-0 flex-1 pb-10 md:mt-6 md:pr-4 md:pb-0">
                <h3 className="text-[15px] font-medium tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

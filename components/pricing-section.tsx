import { Check } from 'lucide-react'

import { Section, SectionHeading } from '@/components/section-heading'
import { StartMonitoringButton } from '@/components/start-monitoring-dialog'
import { pricingTiers } from '@/lib/monitoring-data'
import { cn } from '@/lib/utils'

export function PricingSection() {
  return (
    <Section id="pricing">
      <SectionHeading
        align="center"
        eyebrow="Pricing"
        title="Simple monitoring. Start small. Scale when needed."
        description="Straightforward plans based on how many services you monitor and how often they are checked."
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-4 lg:grid-cols-3 lg:items-stretch">
        {pricingTiers.map((tier) => (
          <article
            key={tier.name}
            className={cn(
              'relative flex flex-col rounded-xl border p-6',
              tier.popular
                ? 'border-foreground/50 bg-elevated'
                : 'border-border bg-card',
            )}
          >
            {tier.popular ? (
              <span className="absolute -top-3 left-6 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-medium text-primary-foreground">
                Most popular
              </span>
            ) : null}

            <h3 className="text-sm font-medium text-foreground">
              {tier.name}
            </h3>

            <p className="mt-4 flex items-baseline gap-1.5">
              <span className="text-4xl font-semibold tracking-tight tabular-nums text-foreground">
                {tier.price}
              </span>
              <span className="text-sm text-muted-foreground">
                {tier.period}
              </span>
            </p>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tier.description}
            </p>

            <div className="mt-6 flex flex-1 flex-col border-t border-border pt-6">
              <ul className="flex flex-1 flex-col gap-3">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <StartMonitoringButton
                variant={tier.popular ? 'default' : 'outline'}
                className={cn(
                  'mt-8 h-10 w-full text-sm',
                  !tier.popular && 'bg-transparent',
                )}
              >
                {tier.cta}
              </StartMonitoringButton>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        Placeholder pricing — plan limits and prices may change before launch.
      </p>
    </Section>
  )
}

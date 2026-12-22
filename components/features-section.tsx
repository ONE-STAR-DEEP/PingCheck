import { Section, SectionHeading } from '@/components/section-heading'
import { features } from '@/lib/monitoring-data'

export function FeaturesSection() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="Features"
        title="Everything you need to stay ahead of downtime."
        description="Keep an eye on the services that matter, without constantly checking them yourself."
      />

      <div className="mt-12 overflow-hidden rounded-xl border border-border bg-border">
        <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <article
                key={feature.title}
                className="group flex flex-col bg-card p-6 transition-colors duration-200 hover:bg-elevated"
              >
                <span className="flex size-9 items-center justify-center rounded-md border border-border bg-surface text-foreground/80 transition-colors duration-200 group-hover:border-muted-foreground/40 group-hover:text-foreground">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[15px] font-medium tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

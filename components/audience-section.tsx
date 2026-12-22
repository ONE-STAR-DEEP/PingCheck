import { Section, SectionHeading } from '@/components/section-heading'
import { audiences } from '@/lib/monitoring-data'

export function AudienceSection() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Who it's for"
        title="Built for people who keep applications running."
        description="Whether you ship solo or manage a stack for other people, you need to hear about failures from your monitoring — not from your inbox."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {audiences.map((audience) => {
          const Icon = audience.icon
          return (
            <article
              key={audience.title}
              className="group rounded-lg border border-border bg-card p-6 transition-colors duration-200 hover:border-muted-foreground/40 hover:bg-elevated/60"
            >
              <span className="flex size-9 items-center justify-center rounded-md border border-border bg-elevated text-foreground/80 transition-colors group-hover:text-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-base font-medium tracking-tight text-foreground">
                {audience.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {audience.description}
              </p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

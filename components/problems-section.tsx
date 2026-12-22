import { Section, SectionHeading } from '@/components/section-heading'
import { problems } from '@/lib/monitoring-data'

export function ProblemsSection() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why PingCheck exists"
        title="Production issues don't wait for you to notice."
        description="An application can stop responding, an API can fail, or a deployment can go wrong while you're focused on something else. Often, the first notification comes from a frustrated client."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {problems.map((problem) => {
          const Icon = problem.icon
          return (
            <article
              key={problem.title}
              className="group rounded-lg border border-border bg-card p-6 transition-colors duration-200 hover:border-muted-foreground/40 hover:bg-elevated/60"
            >
              <span className="flex size-9 items-center justify-center rounded-md border border-border bg-elevated text-foreground/80 transition-colors group-hover:text-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-base font-medium tracking-tight text-foreground">
                {problem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {problem.description}
              </p>
            </article>
          )
        })}
      </div>

      <p className="mt-14 border-t border-border pt-8 text-center text-lg text-balance text-foreground sm:text-xl">
        Your applications deserve attention{' '}
        <span className="text-muted-foreground">
          even when you can&apos;t watch them.
        </span>
      </p>
    </Section>
  )
}

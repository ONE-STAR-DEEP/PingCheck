import { Section, SectionHeading } from '@/components/section-heading'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { faqs } from '@/lib/monitoring-data'

export function FaqSection() {
  return (
    <Section id="faq">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered."
            description="How monitoring works, what it checks, and what to expect when something fails."
          />
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Still unsure? Start with one URL on the Free plan — five monitors,
            five-minute checks and email alerts. No credit card required.
          </p>
        </div>

        <Accordion
          multiple
          defaultValue={[faqs[0].id]}
          className="border-t border-border"
        >
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="border-b border-border"
            >
              <AccordionTrigger className="py-5 text-[15px] text-foreground hover:no-underline sm:text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}

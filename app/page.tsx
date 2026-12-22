import { AnalyticsSection } from '@/components/analytics-section'
import { AudienceSection } from '@/components/audience-section'
import { CtaSection } from '@/components/cta-section'
import { FaqSection } from '@/components/faq-section'
import { FeaturesSection } from '@/components/features-section'
import { Hero } from '@/components/hero'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { IncidentSection } from '@/components/incident-section'
import { PhilosophySection } from '@/components/philosophy-section'
import { PricingSection } from '@/components/pricing-section'
import { ProblemsSection } from '@/components/problems-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <ProblemsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AnalyticsSection />
        <IncidentSection />
        <AudienceSection />
        <PhilosophySection />
        <PricingSection />
        <FaqSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  )
}

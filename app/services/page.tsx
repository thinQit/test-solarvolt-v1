export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import FeaturesGrid from '@/components/FeaturesGrid'
import ProcessTimeline from '@/components/ProcessTimeline'
import EstimateCTA from '@/components/EstimateCTA'
import RevealOnScroll from '@/components/RevealOnScroll'

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSpotlight
        title="Solar, storage, and EV charging—engineered for your home."
        subtitle="We design around your roof, your usage, and your goals: lower bills, outage protection, and clean charging."
        primaryCta={{ label: 'Get a Quote', href: '/contact' }}
        secondaryCta={{ label: 'Try Pricing Calculator', href: '/pricing' }}
      />

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <FeaturesGrid
          badge="WHAT WE INSTALL"
          headline="What we install (and what’s included)."
          subheadline="Clear scope, clean workmanship, and a documented handoff—so you know exactly what you’re getting."
          features={[
            {
              icon: 'Sun',
              title: 'Solar Panel Installation',
              description: 'Right-sized systems using production modeling and shade analysis with permitting and commissioning included.',
            },
            {
              icon: 'Battery',
              title: 'Battery Storage',
              description: 'Essential-load or whole-home backup designed for safe transfer, ventilation, and code compliance.',
            },
            {
              icon: 'Zap',
              title: 'EV Charger Installation',
              description: 'Level 2 charging with load calculations, dedicated circuits, clean conduit routing, and full testing.',
            },
          ]}
        />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-muted">
        <ProcessTimeline />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <EstimateCTA />
      </RevealOnScroll>
    </div>
  )
}

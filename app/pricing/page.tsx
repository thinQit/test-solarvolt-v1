'use client'


export const dynamic = 'force-dynamic';
import HeroSpotlight from '@/components/HeroSpotlight'
import PricingCalculator from '@/components/PricingCalculator'
import PricingTiers from '@/components/PricingTiers'
import PricingTable from '@/components/PricingTable'
import RevealOnScroll from '@/components/RevealOnScroll'

export default function PricingPage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSpotlight
        title="Estimate your solar cost and payback in minutes."
        subtitle="Use our quick calculator to explore system size, battery options, and estimated monthly savings."
        primaryCta={{ label: 'Request a Final Quote', href: '/contact' }}
        secondaryCta={{ label: 'See Services', href: '/services' }}
      />

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <PricingCalculator />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-muted">
        <PricingTiers />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <PricingTable
          headline="Popular build packages"
          subheadline="Three common starting points. We’ll tailor equipment and layout after your site survey."
          tiers={[
            {
              name: 'Solar Essentials',
              price: 'From $14,900',
              description: 'Best for homeowners focused on bill reduction.',
              features: [
                '6–8 kW typical sizing',
                'Monitoring app setup',
                'Permits + inspection coordination',
                '10-year workmanship warranty',
              ],
              ctaLabel: 'Choose Solar Essentials',
              ctaHref: '/contact',
            },
            {
              name: 'Solar + Backup',
              price: 'From $24,700',
              description: 'Add essential-load backup for outages.',
              features: [
                'Solar system + 10 kWh battery',
                'Automatic outage switchover',
                'Critical loads planning',
                'Commissioning report',
              ],
              ctaLabel: 'Choose Solar + Backup',
              ctaHref: '/contact',
              highlighted: true,
            },
            {
              name: 'All-Electric Ready',
              price: 'From $26,100',
              description: 'Solar plus EV charging for a future-proof home.',
              features: [
                'Solar system + Level 2 charger',
                'Load calculation + testing',
                'Clean conduit routing',
                'Optional panel upgrade assessment',
              ],
              ctaLabel: 'Choose All-Electric Ready',
              ctaHref: '/contact',
            },
          ]}
        />
      </RevealOnScroll>
    </div>
  )
}

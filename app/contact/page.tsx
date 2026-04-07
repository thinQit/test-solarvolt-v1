'use client'


export const dynamic = 'force-dynamic';
import HeroSpotlight from '@/components/HeroSpotlight'
import ContactForm from '@/components/ContactForm'
import FeaturesGrid from '@/components/FeaturesGrid'
import CTAButton from '@/components/CTAButton'
import RevealOnScroll from '@/components/RevealOnScroll'

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSpotlight
        title="Request your SolarVolt quote."
        subtitle="Tell us about your home and energy goals. We’ll reply within 1 business day with next steps and scheduling options."
        primaryCta={{ label: 'Send Quote Request', href: '/contact' }}
        secondaryCta={{ label: 'See Services', href: '/services' }}
      />

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <ContactForm
          headline="Quote request form"
          subheadline="The more details you share, the more accurate your estimate will be."
          contactInfo={[
            { icon: 'Phone', label: 'Phone', value: '(512) 555-0174' },
            { icon: 'Mail', label: 'Email', value: 'quotes@solarvolt.energy' },
            { icon: 'Clock', label: 'Hours', value: 'Mon–Fri, 8:00am–6:00pm' },
            { icon: 'MapPin', label: 'Office', value: '500 Congress Ave, Suite 1400, Austin, TX 78701' },
          ]}
        />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-muted">
        <FeaturesGrid
          badge="CONTACT DETAILS"
          headline="Prefer to call or email? We’re happy to help."
          features={[
            { icon: 'Phone', title: 'Phone', description: '(512) 555-0174' },
            { icon: 'Mail', title: 'Email', description: 'quotes@solarvolt.energy' },
            { icon: 'MapPin', title: 'Office', description: '500 Congress Ave, Suite 1400, Austin, TX 78701' },
          ]}
        />
        <div className="max-w-7xl mx-auto px-4 mt-8">
          <CTAButton />
        </div>
      </RevealOnScroll>
    </div>
  )
}

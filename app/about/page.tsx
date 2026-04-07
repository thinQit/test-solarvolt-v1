export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import FeaturesGrid from '@/components/FeaturesGrid'
import TeamGrid from '@/components/TeamGrid'
import TestimonialsAnimated from '@/components/TestimonialsAnimated'
import RevealOnScroll from '@/components/RevealOnScroll'

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSpotlight
        title="SolarVolt is built like a contractor—and powered by clean energy."
        subtitle="We started SolarVolt to make residential solar feel straightforward: clear scope, clean installs, and a team that shows up on time."
        primaryCta={{ label: 'See Services', href: '/services' }}
        secondaryCta={{ label: 'Get a Quote', href: '/contact' }}
      />

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <FeaturesGrid
          badge="MISSION & VALUES"
          headline="Our mission and values"
          subheadline="Eco-friendly doesn’t mean fragile. We build durable systems that look good and work hard."
          features={[
            {
              icon: 'ShieldCheck',
              title: 'Trustworthy guidance',
              description: 'We recommend what fits your goals without upsells.',
            },
            {
              icon: 'Wrench',
              title: 'Craftsmanship you can see',
              description: 'Straight arrays, tidy conduit, sealed penetrations, and a clean finish.',
            },
            {
              icon: 'LineChart',
              title: 'Performance you can track',
              description: 'Monitoring setup and commissioning checks for long-term confidence.',
            },
          ]}
        />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-muted">
        <TeamGrid
          headline="Meet the SolarVolt team"
          subheadline="Design, field operations, and customer success—working together so your project stays on track."
          members={[
            {
              name: 'Avery Chen',
              title: 'Co‑Founder & Head of Design',
              imageUrl:
                'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577325/site-images/team-people/10347164.jpg',
              bio: 'Specializes in production modeling, equipment selection, and plan sets that pass permitting smoothly.',
            },
            {
              name: 'Diego Martinez',
              title: 'Field Operations Lead',
              imageUrl:
                'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577335/site-images/team-people/1181734.jpg',
              bio: 'Leads installation crews with a focus on safety, roof integrity, and clean electrical work.',
            },
            {
              name: 'Priya Nair',
              title: 'Customer Success Manager',
              imageUrl:
                'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577327/site-images/team-people/12899112.jpg',
              bio: 'Coordinates scheduling, permits, and utility paperwork—keeping homeowners informed at every step.',
            },
          ]}
        />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <TestimonialsAnimated
          title="Customer reviews"
          subtitle="What homeowners say about working with SolarVolt."
          autoplay
          testimonials={[
            {
              quote:
                'The timeline was exactly what they said it would be. Permits were painless and the install crew was professional and respectful.',
              name: 'Sam T.',
              designation: 'Round Rock, TX • 7.6 kW solar',
              src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577357/site-images/team-people/1181738.jpg',
            },
            {
              quote:
                'We wanted backup for outages and they helped us choose essential loads. The system switched over instantly during a storm.',
              name: 'Nina P.',
              designation: 'Pflugerville, TX • Solar + 10 kWh battery',
              src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/10375912.jpg',
            },
            {
              quote:
                'EV charger install was clean and fast. They also checked our panel capacity and explained everything clearly.',
              name: 'Chris W.',
              designation: 'Austin, TX • Level 2 EV charger',
              src: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577351/site-images/team-people/12903244.jpg',
            },
          ]}
        />
      </RevealOnScroll>
    </div>
  )
}

export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ServicesGrid from '@/components/ServicesGrid'
import ProjectGallery from '@/components/ProjectGallery'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import EstimateCTA from '@/components/EstimateCTA'
import CertificationsBadges from '@/components/CertificationsBadges'
import TestimonialsGrid from '@/components/TestimonialsGrid'
import TeamGrid from '@/components/TeamGrid'
import ContactForm from '@/components/ContactForm'
import RevealOnScroll from '@/components/RevealOnScroll'

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <HeroSpotlight
        title="Power your home with solar you can trust."
        subtitle="SolarVolt designs and installs residential solar, battery storage, and EV charging—built to code, permitted fast, and backed by real warranties."
        primaryCta={{ label: 'Get a Free Quote', href: '/contact' }}
        secondaryCta={{ label: 'See Services', href: '/services' }}
      />

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <ServicesGrid />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-muted">
        <ProjectGallery />
        <div className="mt-10 max-w-7xl mx-auto px-4">
          <BeforeAfterSlider />
        </div>
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <EstimateCTA />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-muted">
        <CertificationsBadges />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <TestimonialsGrid />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-muted">
        <TeamGrid
          headline="A crew that treats your roof like their own."
          subheadline="We’re a clean-energy startup with construction-grade discipline—planning, safety, and craftsmanship on every job."
          members={[
            {
              name: 'Avery Chen',
              title: 'Co‑Founder & Head of Design',
              imageUrl:
                'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577363/site-images/team-people/12903169.jpg',
              bio: 'Leads system design and production modeling. Focused on right-sizing systems for ROI and reliability.',
            },
            {
              name: 'Diego Martinez',
              title: 'Field Operations Lead',
              imageUrl:
                'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/1181405.jpg',
              bio: 'Runs installs, safety, and quality checks. Known for clean conduit, tight flashing, and spotless job sites.',
            },
            {
              name: 'Priya Nair',
              title: 'Customer Success Manager',
              imageUrl:
                'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577321/site-images/team-people/1181622.jpg',
              bio: 'Your point of contact from quote to PTO. Keeps timelines clear and paperwork moving.',
            },
          ]}
        />
      </RevealOnScroll>

      <RevealOnScroll className="animate-fade-in-up py-16 md:py-20 bg-background">
        <ContactForm
          headline="Ready to lower your bill and future-proof your home?"
          subheadline="Tell us about your home and goals. We’ll respond within 1 business day to schedule a quick call or site visit."
          contactInfo={[
            { icon: 'Phone', label: 'Call', value: '(512) 555-0174' },
            { icon: 'Mail', label: 'Email', value: 'quotes@solarvolt.energy' },
            { icon: 'MapPin', label: 'Service Area', value: 'Austin Metro + surrounding suburbs' },
          ]}
        />
      </RevealOnScroll>
    </div>
  )
}

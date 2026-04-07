import './globals.css'
import type { Metadata } from 'next'
import { Oswald, Barlow_Condensed } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const headingFont = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
})

const bodyFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'SolarVolt | Residential Solar, Battery Storage & EV Charging',
  description:
    'SolarVolt installs residential solar panels, battery storage, and EV chargers with construction-grade quality. Get a fast quote, clear pricing, and a clean install.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-sans bg-background text-foreground`}>
        <Navbar
          logo="SolarVolt"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Pricing Calculator', href: '/pricing' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Get a Quote"
          ctaHref="/contact"
        />
        <main>{children}</main>
        <Footer
          brand="SolarVolt"
          description="Residential solar, storage, and EV charging—installed with construction-grade quality."
          columns={[
            {
              title: 'Company',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Services', href: '/services' },
                { label: 'Pricing Calculator', href: '/pricing' },
                { label: 'Contact', href: '/contact' },
              ],
            },
            {
              title: 'Services',
              links: [
                { label: 'Solar Installation', href: '/services' },
                { label: 'Battery Storage', href: '/services' },
                { label: 'EV Charging', href: '/services' },
              ],
            },
            {
              title: 'Details',
              links: [
                { label: 'Warranties (10-year workmanship)', href: '/about' },
                { label: 'Process (Survey → PTO)', href: '/about' },
                { label: 'Reviews', href: '/about' },
              ],
            },
          ]}
          address="SolarVolt • 500 Congress Ave, Suite 1400 • Austin, TX 78701"
          legal="© 2026 SolarVolt. All rights reserved."
          ctaLabel="Get a Quote"
          ctaHref="/contact"
        />
      </body>
    </html>
  )
}

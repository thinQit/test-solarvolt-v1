"use client";

import Link from 'next/link';
import { MapPin, Phone, Mail, SunMedium } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FooterProps {
  companyName?: string;
  address?: string;
  phone?: string;
  email?: string;
}

export default function Footer({
  companyName = 'SolarVolt',
  address = '255 Sunridge Blvd, Suite 220, Phoenix, AZ 85004',
  phone = '(602) 555-0142',
  email = 'hello@solarvolt.com',
}: Partial<FooterProps>) {
  return (
    <footer className="border-t bg-[#1B263B] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <SunMedium className="h-6 w-6 text-[#E76F51]" />
            <span className="font-['Oswald'] text-2xl uppercase">{companyName}</span>
          </div>
          <p className="font-['Barlow_Condensed'] text-lg text-white/80">
            Trusted residential solar, battery storage, and EV charging installations built for long-term savings.
          </p>
          <Button className="mt-5 rounded-lg bg-[#E76F51] px-6 py-3 font-semibold uppercase tracking-wide hover:bg-[#cf5a3e]">
            Request Free Estimate
          </Button>
        </div>

        <div>
          <h4 className="mb-4 font-['Oswald'] text-xl uppercase">Navigation</h4>
          <ul className="space-y-2 font-['Barlow_Condensed'] text-lg text-white/85">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/pricing-calculator">Pricing Calculator</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-['Oswald'] text-xl uppercase">Services & Contact</h4>
          <ul className="mb-5 space-y-2 font-['Barlow_Condensed'] text-lg text-white/85">
            <li>Solar Panel Installation</li>
            <li>Battery Storage Systems</li>
            <li>EV Charger Installation</li>
            <li>Monitoring & Maintenance</li>
          </ul>
          <div className="space-y-2 font-['Barlow_Condensed'] text-lg text-white/90">
            <p className="flex items-start gap-2"><MapPin className="mt-1 h-4 w-4 text-[#E76F51]" />{address}</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#E76F51]" />{phone}</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#E76F51]" />{email}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center font-['Barlow_Condensed'] text-base text-white/70">
        © {new Date().getFullYear()} {companyName}. All rights reserved.
      </div>
    </footer>
  );
}

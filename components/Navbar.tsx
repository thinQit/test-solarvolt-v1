'use client';

import Link from 'next/link';
import { Menu, SunMedium } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  logoText?: string;
  links?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export default function Navbar({
  logoText = 'SolarVolt',
  links = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'Pricing', href: '/pricing-calculator' },
    { label: 'About', href: '/about' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Contact', href: '/contact' },
  ],
  ctaLabel = 'Get a Quote',
  ctaHref = '/contact',
  className = '',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false);

  return (
    <header className={cn('sticky top-0 z-50 border-b bg-[#1B263B]/95 backdrop-blur', className)}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-white">
          <SunMedium className="h-6 w-6 text-[#E76F51]" />
          <span className="font-['Oswald'] text-2xl uppercase tracking-wide">{logoText}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-['Barlow_Condensed'] text-lg text-white/85 transition hover:text-[#E76F51]"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="rounded-lg bg-[#E76F51] px-6 py-3 font-semibold uppercase tracking-wide hover:bg-[#cf5a3e]">
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-white md:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#1B263B] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-['Barlow_Condensed'] text-lg text-white/90"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="mt-2 rounded-lg bg-[#E76F51] font-semibold uppercase tracking-wide">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

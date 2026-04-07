"use client";

import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EstimateCTAProps {
  title?: string;
  subtitle?: string;
  benefits?: string[];
  finePrint?: string;
}

export default function EstimateCTA({
  title = 'Get Your Free Solar Savings Estimate',
  subtitle = 'Find out your system size, monthly savings, incentives, and timeline in one quick consultation.',
  benefits = ['Custom production forecast', 'Transparent pricing options', 'Utility bill offset analysis', 'Permit & install roadmap'],
  finePrint = 'No pressure. No obligation. Most estimates delivered within 24 hours.',
}: Partial<EstimateCTAProps>) {
  return (
    <section className="bg-[#1B263B] py-16 md:py-20 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center md:px-6">
        <h2 className="font-['Oswald'] text-4xl uppercase md:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-3xl font-['Barlow_Condensed'] text-xl text-white/85">{subtitle}</p>
        <div className="mt-8 grid gap-3 text-left md:grid-cols-2">
          {benefits.map((item, idx) => (
            <p key={item + idx} className="flex items-center gap-2 rounded-lg bg-white/5 p-3 font-['Barlow_Condensed'] text-lg">
              <CheckCircle2 className="h-5 w-5 text-[#E76F51]" />
              {item}
            </p>
          ))}
        </div>
        <Button className="mt-8 rounded-lg bg-[#E76F51] px-8 py-4 font-semibold uppercase tracking-wide hover:bg-[#cf5a3e]">
          Request My Quote
        </Button>
        <p className="mt-4 font-['Barlow_Condensed'] text-base text-white/70">{finePrint}</p>
      </div>
    </section>
  );
}

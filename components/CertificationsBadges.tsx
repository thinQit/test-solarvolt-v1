"use client";

import { Award, ShieldCheck, Wrench, Zap } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface CertificationsBadgesProps {
  certifications?: { title: string; icon: string }[];
  partners?: string[];
}

const iconMap = { Award, ShieldCheck, Wrench, Zap };

export default function CertificationsBadges({
  certifications = [
    { title: 'NABCEP Certified Installers', icon: 'Award' },
    { title: 'Licensed, Bonded & Insured', icon: 'ShieldCheck' },
    { title: 'Code-Compliant Workmanship', icon: 'Wrench' },
    { title: 'Utility Interconnection Experts', icon: 'Zap' },
  ],
  partners = ['Tesla Powerwall', 'Enphase', 'SolarEdge', 'REC Panels', 'Qcells', 'SPAN'],
}: Partial<CertificationsBadgesProps>) {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-4 md:grid-cols-4">
          {certifications.map((cert, idx) => {
            const Icon = iconMap[cert.icon as keyof typeof iconMap] || Award;
            return (
              <Card key={cert.title + idx} className="rounded-xl border p-5 text-center">
                <Icon className="mx-auto h-8 w-8 text-[#E76F51]" />
                <p className="mt-3 font-['Barlow_Condensed'] text-lg text-[#1B263B]">{cert.title}</p>
              </Card>
            );
          })}
        </div>
        <div className="mt-8 rounded-xl border bg-muted/30 p-6">
          <h3 className="font-['Oswald'] text-2xl uppercase text-[#1B263B]">Equipment Partners</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {partners.map((p, idx) => (
              <span key={p + idx} className="rounded-md border bg-white px-3 py-2 font-['Barlow_Condensed'] text-base text-[#6C757D]">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

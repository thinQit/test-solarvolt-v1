"use client";

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Tier {
  name: string;
  price: string;
  features: string[];
  featured?: boolean;
}

interface PricingTiersProps {
  tiers?: Tier[];
}

export default function PricingTiers({
  tiers = [
    { name: 'Essential', price: '$12,900', features: ['6-8kW solar array', 'Standard monitoring', 'Permit handling'], featured: false },
    { name: 'Performance', price: '$18,500', features: ['8-11kW solar array', 'Premium inverter', 'Battery-ready design'], featured: true },
    { name: 'Energy Independence', price: '$27,900', features: ['11kW+ array', 'Battery storage included', 'EV charger integration'], featured: false },
  ],
}: Partial<PricingTiersProps>) {
  return (
    <section className="bg-muted/30 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3 md:px-6">
        {tiers.map((tier, idx) => (
          <Card
            key={tier.name + idx}
            className={cn(
              'rounded-xl border p-6',
              tier.featured ? 'border-[#E76F51] bg-[#1B263B] text-white shadow-lg' : 'bg-white'
            )}
          >
            <h3 className="font-['Oswald'] text-2xl uppercase">{tier.name}</h3>
            <p className={cn('mt-3 font-[' + "'Oswald'" + '] text-4xl', tier.featured ? 'text-[#E76F51]' : 'text-[#1B263B]')}>
              {tier.price}
            </p>
            <ul className="mt-5 space-y-2 font-['Barlow_Condensed'] text-lg">
              {tier.features.map((f, i) => (
                <li key={f + i} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#E76F51]" />
                  {f}
                </li>
              ))}
            </ul>
            <Button className={cn('mt-6 w-full rounded-lg font-semibold uppercase', tier.featured ? 'bg-[#E76F51] hover:bg-[#cf5a3e]' : '')}>
              Choose {tier.name}
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}

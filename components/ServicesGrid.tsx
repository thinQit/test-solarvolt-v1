"use client";

import { Card } from '@/components/ui/card';
import { BadgeDollarSign, BatteryCharging, Car, Sun } from 'lucide-react';

interface ServiceItem {
  title: string;
  description: string;
  highlight: string;
  startingPrice: string;
  icon: string;
}

interface ServicesGridProps {
  services?: ServiceItem[];
}

const iconMap = {
  Sun,
  BatteryCharging,
  Car,
  BadgeDollarSign,
};

export default function ServicesGrid({
  services = [
    {
      title: 'Solar Panel Installation',
      description: 'Custom rooftop solar arrays engineered for your home’s usage and roof geometry.',
      highlight: '25-year panel performance warranty',
      startingPrice: '$12,900',
      icon: 'Sun',
    },
    {
      title: 'Battery Storage',
      description: 'Store excess energy for nighttime use, outages, and peak-rate protection.',
      highlight: 'Whole-home backup options available',
      startingPrice: '$8,400',
      icon: 'BatteryCharging',
    },
    {
      title: 'EV Charging Setup',
      description: 'Fast, code-compliant Level 2 charger installs paired with your solar system.',
      highlight: 'Smart charging + utility scheduling',
      startingPrice: '$1,450',
      icon: 'Car',
    },
  ],
}: Partial<ServicesGridProps>) {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] || BadgeDollarSign;
            return (
              <Card
                key={service.title + idx}
                className="rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Icon className="mb-4 h-10 w-10 text-[#E76F51]" />
                <h3 className="font-['Oswald'] text-2xl uppercase text-[#1B263B]">{service.title}</h3>
                <p className="mt-3 font-['Barlow_Condensed'] text-lg text-[#6C757D]">{service.description}</p>
                <p className="mt-4 border-l-4 border-[#E76F51] pl-3 font-['Barlow_Condensed'] text-base text-[#1B263B]">
                  {service.highlight}
                </p>
                <p className="mt-5 font-['Oswald'] text-xl text-[#1B263B]">Starting at {service.startingPrice}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

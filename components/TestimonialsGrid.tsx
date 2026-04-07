"use client";

import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface Testimonial {
  name: string;
  location: string;
  projectType: string;
  rating: number;
  quote: string;
}

interface TestimonialsGridProps {
  testimonials?: Testimonial[];
  summary?: string;
}

export default function TestimonialsGrid({
  testimonials = [
    {
      name: 'Angela R.',
      location: 'Phoenix, AZ',
      projectType: 'Solar + Battery',
      rating: 5,
      quote: 'SolarVolt handled everything from permits to final inspection. Our bill dropped immediately.',
    },
    {
      name: 'Marcus T.',
      location: 'Gilbert, AZ',
      projectType: 'Solar + EV Charger',
      rating: 5,
      quote: 'Install was clean and on schedule. The team explained every step and answered all our questions.',
    },
    {
      name: 'Katrina L.',
      location: 'Chandler, AZ',
      projectType: 'Rooftop Solar',
      rating: 5,
      quote: 'Professional crew, fair pricing, and great communication. We recommend SolarVolt to neighbors.',
    },
  ],
  summary = '4.9/5 average rating across 280+ verified homeowner reviews.',
}: Partial<TestimonialsGridProps>) {
  return (
    <section className="bg-muted/30 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <Card key={item.name + idx} className="rounded-xl border p-6">
              <div className="mb-3 flex gap-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#E76F51] text-[#E76F51]" />
                ))}
              </div>
              <p className="font-['Barlow_Condensed'] text-lg text-[#1B263B]">“{item.quote}”</p>
              <p className="mt-4 font-['Oswald'] text-lg uppercase text-[#1B263B]">{item.name}</p>
              <p className="font-['Barlow_Condensed'] text-base text-[#6C757D]">{item.location} • {item.projectType}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-center font-['Barlow_Condensed'] text-xl text-[#1B263B]">{summary}</p>
      </div>
    </section>
  );
}

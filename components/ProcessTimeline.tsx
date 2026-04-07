"use client";

import { Card } from '@/components/ui/card';

interface ProcessTimelineProps {
  steps?: { title: string; detail: string }[];
}

export default function ProcessTimeline({
  steps = [
    { title: 'Site Survey', detail: 'We assess roof condition, energy usage, and solar exposure.' },
    { title: 'System Design', detail: 'Engineers build a custom system sized to your home goals.' },
    { title: 'Permits & Utility', detail: 'Our team handles HOA, city permits, and utility paperwork.' },
    { title: 'Installation', detail: 'Certified crews install panels, wiring, inverter, and optional battery.' },
    { title: 'Inspection', detail: 'City and utility inspections verify code compliance and safety.' },
    { title: 'PTO Activation', detail: 'Permission to Operate is granted and your system goes live.' },
  ],
}: Partial<ProcessTimelineProps>) {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="space-y-4">
          {steps.map((step, idx) => (
            <Card key={step.title + idx} className="rounded-xl border p-5">
              <p className="font-['Oswald'] text-sm uppercase text-[#E76F51]">Step {idx + 1}</p>
              <h3 className="font-['Oswald'] text-2xl uppercase text-[#1B263B]">{step.title}</h3>
              <p className="font-['Barlow_Condensed'] text-lg text-[#6C757D]">{step.detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

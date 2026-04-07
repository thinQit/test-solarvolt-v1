"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Hammer, HardHat, ShieldCheck, Wrench, Building2, Ruler, Sun, Zap, LineChart, Phone, Mail, MapPin } from 'lucide-react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesGridProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

export default function FeaturesGrid({
  badge = "Core Services",
  headline = "Construction Solutions Built for Performance",
  subheadline = "From pre-construction planning to final walkthrough, our team delivers dependable craftsmanship on every phase of your project.",
  features = [],
}: Partial<FeaturesGridProps>) {
  const iconMap: Record<string, React.ElementType> = { Sun, Zap, LineChart, Phone, Mail, MapPin, 
    Hammer,
    HardHat,
    ShieldCheck,
    Wrench,
    Building2,
    Ruler,
  };

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4 animate-fade-in-up">
        <div className="mx-auto max-w-2xl text-center">
          {badge && (
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>
          )}
          <h2 className="text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            const Icon = iconMap[feature.icon] || Hammer;
            return (
              <Card key={index} className="border-0 bg-background shadow-md transition-shadow card-hover">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

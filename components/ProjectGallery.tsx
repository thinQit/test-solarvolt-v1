"use client";

import Image from 'next/image';
import { Card } from '@/components/ui/card';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';

interface Project {
  title: string;
  location: string;
  projectType: string;
  imageSrc: string;
}

interface Pair {
  beforeSrc: string;
  afterSrc: string;
  label: string;
}

interface ProjectGalleryProps {
  projects?: Project[];
  beforeAfterPairs?: Pair[];
}

export default function ProjectGallery({
  projects = [
    {
      title: '8.4kW Rooftop System',
      location: 'Scottsdale, AZ',
      projectType: 'Solar + Monitoring',
      imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578015/site-images/construction/10421758.jpg',
    },
    {
      title: 'Backup-Ready Family Home',
      location: 'Mesa, AZ',
      projectType: 'Solar + Battery',
      imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578036/site-images/construction/10816119.jpg',
    },
    {
      title: 'EV + Solar Modern Retrofit',
      location: 'Tempe, AZ',
      projectType: 'Solar + EV Charger',
      imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578002/site-images/construction/10401534.jpg',
    },
  ],
  beforeAfterPairs = [
    {
      beforeSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577982/site-images/construction/10071297.jpg',
      afterSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577996/site-images/construction/11701517.jpg',
      label: 'Suburban roof upgrade',
    },
  ],
}: Partial<ProjectGalleryProps>) {
  return (
    <section className="bg-muted/30 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project, idx) => (
            <Card key={project.title + idx} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <Image src={project.imageSrc} alt={project.title} width={1200} height={800} className="h-52 w-full object-cover" unoptimized />
              <div className="p-5">
                <h3 className="font-['Oswald'] text-xl uppercase text-[#1B263B]">{project.title}</h3>
                <p className="font-['Barlow_Condensed'] text-lg text-[#6C757D]">{project.location}</p>
                <p className="mt-2 inline-block rounded bg-[#E76F51]/10 px-2 py-1 font-['Barlow_Condensed'] text-sm uppercase text-[#E76F51]">
                  {project.projectType}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {beforeAfterPairs.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {beforeAfterPairs.map((pair, idx) => (
              <BeforeAfterSlider
                key={pair.label + idx}
                beforeSrc={pair.beforeSrc}
                afterSrc={pair.afterSrc}
                label={pair.label}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

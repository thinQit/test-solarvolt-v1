"use client";

interface SectionHeadingProps {
  kicker?: string;
  title?: string;
  subtitle?: string;
}

export default function SectionHeading({
  kicker = 'SolarVolt',
  title = 'Clean Energy Built to Last',
  subtitle = 'From consultation to PTO, we deliver transparent, professional residential solar installations.',
}: Partial<SectionHeadingProps>) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="font-['Oswald'] text-sm uppercase tracking-[0.18em] text-[#E76F51]">{kicker}</p>
      <h2 className="mt-3 font-['Oswald'] text-4xl uppercase text-[#1B263B] md:text-5xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded bg-[#E76F51]" />
      <p className="mt-5 font-['Barlow_Condensed'] text-xl text-[#6C757D]">{subtitle}</p>
    </div>
  );
}

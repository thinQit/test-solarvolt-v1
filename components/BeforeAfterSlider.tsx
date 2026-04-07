'use client';

import Image from 'next/image';
import { useState } from 'react';

interface BeforeAfterSliderProps {
  beforeSrc?: string;
  afterSrc?: string;
  label?: string;
}

export default function BeforeAfterSlider({
  beforeSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578024/site-images/construction/11923926.jpg',
  afterSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578020/site-images/construction/10202865.jpg',
  label = 'Residential solar transformation',
}: Partial<BeforeAfterSliderProps>) {
  const [position, setPosition] = useState(50);

  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
      <p className="mb-3 font-['Oswald'] text-lg uppercase text-[#1B263B]">{label}</p>
      <div className="relative h-64 overflow-hidden rounded-lg md:h-80">
        <Image src={beforeSrc} alt="Before install" width={1200} height={800} className="absolute inset-0 h-full w-full object-cover" unoptimized />
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: position + '%' }}>
          <Image src={afterSrc} alt="After install" width={1200} height={800} className="h-full w-full object-cover" unoptimized />
        </div>
        <div className="pointer-events-none absolute inset-y-0" style={{ left: position + '%' }}>
          <div className="h-full w-1 bg-white shadow" />
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="mt-4 w-full accent-[#E76F51]"
      />
    </div>
  );
}

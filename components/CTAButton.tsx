'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CTAButtonProps {
  label?: string;
  href?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function CTAButton({
  label = 'Get Started',
  href = '/contact',
  variant = 'primary',
  className = '',
}: Partial<CTAButtonProps>) {
  return (
    <Button
      asChild
      className={cn(
        'group rounded-lg px-6 py-3 font-semibold uppercase tracking-wide transition-all',
        variant === 'primary' ? 'bg-[#E76F51] hover:bg-[#cf5a3e]' : 'border border-[#1B263B] bg-transparent text-[#1B263B] hover:bg-[#1B263B] hover:text-white',
        className
      )}
    >
      <Link href={href}>
        {label}
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </Button>
  );
}

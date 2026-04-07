'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface RevealOnScrollProps {
  children?: ReactNode;
  className?: string;
  delay?: number;
}

export default function RevealOnScroll({
  children = null,
  className = '',
  delay = 0,
}: Partial<RevealOnScrollProps>) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
}

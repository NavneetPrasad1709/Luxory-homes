'use client';

import { motion } from 'framer-motion';
import { maskLineParent, maskLineChild, viewportOnce } from '@/lib/utils/animations';
import { cn } from '@/lib/utils/cn';

type Tag = 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';

export function MaskText({
  lines,
  as = 'h2',
  className,
  lineClassName,
  trigger = 'inView',
  delay = 0,
  gap = 0.12,
}: {
  lines: React.ReactNode[];
  as?: Tag;
  className?: string;
  lineClassName?: string;
  trigger?: 'inView' | 'load';
  delay?: number;
  gap?: number;
}) {
  const MotionTag = motion[as];
  const animateProps =
    trigger === 'load'
      ? ({ initial: 'hidden', animate: 'show' } as const)
      : ({ initial: 'hidden', whileInView: 'show', viewport: viewportOnce } as const);

  return (
    <MotionTag
      variants={maskLineParent(gap, delay)}
      {...animateProps}
      className={className}
    >
      {lines.map((line, i) => (
        <span key={i} className={cn('block overflow-hidden pb-[0.12em]', lineClassName)}>
          <motion.span variants={maskLineChild} className="block will-change-transform">
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

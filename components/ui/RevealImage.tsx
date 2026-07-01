'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { imageClip, viewportOnce } from '@/lib/utils/animations';
import { cn } from '@/lib/utils/cn';

export function RevealImage({
  src,
  alt,
  sizes,
  priority = false,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <motion.div
      variants={imageClip}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={cn('relative overflow-hidden', className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? '100vw'}
        priority={priority}
        className={cn('object-cover', imgClassName)}
      />
    </motion.div>
  );
}

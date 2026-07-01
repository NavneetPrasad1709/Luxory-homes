'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { EASE } from '@/lib/utils/animations';

export function PropertyGallery({
  images,
  title,
  status,
  refCode,
}: {
  images: string[];
  title: string;
  status: string;
  refCode: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card bg-paper-3 sm:aspect-[16/9]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div key={active} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} className="absolute inset-0">
            <Image src={images[active]} alt={`${title} view ${active + 1}`} fill priority sizes="(max-width:1024px) 100vw, 66vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-[11px] font-semibold uppercase tracking-wide2">
          <span className="rounded-full bg-paper/90 px-3 py-1.5 text-ink backdrop-blur">{refCode}</span>
          <span className="rounded-full bg-ink/40 px-3 py-1.5 text-paper backdrop-blur">{status}</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {images.map((img, i) => (
          <button
            key={img + i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            aria-current={active === i ? 'true' : undefined}
            className={cn('relative aspect-[4/3] overflow-hidden rounded-card ring-2 transition-all duration-300', active === i ? 'ring-pine' : 'ring-transparent hover:ring-ink/30')}
          >
            <Image src={img} alt="" fill sizes="160px" className={cn('object-cover transition-opacity', active === i ? 'opacity-100' : 'opacity-70')} />
          </button>
        ))}
      </div>
    </div>
  );
}

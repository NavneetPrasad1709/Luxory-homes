'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Reveal } from '@/components/ui/Reveal';
import { MaskText } from '@/components/ui/MaskText';
import { testimonials } from '@/lib/data/content';
import { EASE } from '@/lib/utils/animations';

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <section className="bg-paper section">
      <div className="wrap">
        <p className="eyebrow mb-6">Client stories</p>
        <MaskText
          as="h2"
          lines={[<>What clients say<span className="text-pine">.</span></>]}
          className="display text-[9.5vw] text-ink sm:text-7xl lg:text-[6.25rem]"
        />

        <Reveal className="mt-16 grid items-center gap-10 lg:mt-20 lg:grid-cols-[0.7fr_1fr] lg:gap-20">
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-panel bg-paper-3 shadow-card ring-1 ring-ink/5 lg:mt-8">
            <AnimatePresence initial={false}>
              <motion.div key={i} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} className="absolute inset-0">
                <Image src={t.image} alt={t.name} fill sizes="(max-width:1024px) 100vw, 35vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative overflow-hidden rounded-xl2 bg-paper-2 p-6 shadow-card ring-1 ring-line sm:p-8 lg:p-12">
            <span className="pointer-events-none absolute -top-6 right-4 select-none font-display text-[8rem] leading-none text-pine/10 sm:-top-8 sm:right-6 sm:text-[12rem]">”</span>
            <div className="relative flex gap-1.5" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, s) => (
                <Star key={s} className="h-5 w-5 fill-pine text-pine" />
              ))}
            </div>
            <div className="relative min-h-[260px] sm:min-h-[220px]" aria-live="polite" aria-atomic="true">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.5, ease: EASE }}>
                  <blockquote className="mt-8 max-w-[20ch] font-display text-[30px] font-semibold leading-[1.08] tracking-tightest text-ink text-balance sm:text-[40px] lg:text-[44px]">
                    {t.quote}
                  </blockquote>
                  <div className="mt-9">
                    <p className="font-display text-lg font-bold uppercase tracking-tightest text-ink">{t.name}</p>
                    <p className="mt-1 text-sm text-muted">{t.role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative mt-10 flex items-center gap-3">
              <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)} className="flex h-12 w-12 items-center justify-center rounded-pill border border-line text-ink transition-colors hover:bg-ink hover:text-paper">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" aria-label="Next testimonial" onClick={() => go(1)} className="flex h-12 w-12 items-center justify-center rounded-pill bg-ink text-paper transition-colors hover:bg-pine">
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="ml-3 flex items-center gap-2">
                {testimonials.map((_, idx) => (
                  <button key={idx} type="button" aria-label={`Testimonial ${idx + 1}`} aria-current={idx === i ? 'true' : undefined} onClick={() => setI(idx)} className="flex h-8 w-8 items-center justify-center">
                    <span className={cn('h-1.5 rounded-pill transition-all duration-300', idx === i ? 'w-6 bg-pine' : 'w-1.5 bg-ink/15')} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MaskText } from '@/components/ui/MaskText';
import { Reveal } from '@/components/ui/Reveal';
import { services } from '@/lib/data/content';
import { stagger, staggerItem, viewportOnce } from '@/lib/utils/animations';

export function Services() {
  return (
    <section id="services" className="overflow-hidden bg-paper-2 section">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6">What we do</p>
            <MaskText
              as="h2"
              lines={['Services tailored', <>to your need<span className="text-pine">.</span></>]}
              className="display text-[10vw] text-ink sm:text-6xl lg:text-[5rem]"
            />
          </div>
          <Reveal className="lg:col-span-4">
            <p className="max-w-[40ch] text-pretty text-[15px] leading-[1.55] text-ink-soft">
              One studio, end to end. We turn ideas into reality with innovative,
              considered design, built on clarity, craft, and care.
            </p>
          </Reveal>
        </div>

        <motion.ul
          variants={stagger(0.09)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 border-t border-line lg:mt-20"
        >
          {services.map((s) => (
            <motion.li key={s.no} variants={staggerItem}>
              <div className="group relative border-b border-line">
                {/* White card that pops on hover */}
                <span className="pointer-events-none absolute inset-x-[-1.25rem] inset-y-0 -z-10 rounded-panel bg-paper opacity-0 shadow-lift transition-opacity duration-500 ease-smooth group-hover:opacity-100 lg:inset-x-[-2rem]" />

                {/* Floating image reveal (desktop) */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-44 w-72 -translate-x-1/2 -translate-y-1/2 scale-95 overflow-hidden rounded-card opacity-0 shadow-lift ring-1 ring-ink/10 transition-all duration-500 ease-smooth group-hover:scale-100 group-hover:opacity-100 lg:block">
                  <Image src={s.image} alt={s.title} fill sizes="288px" className="object-cover" />
                </div>

                <div className="relative grid grid-cols-[3.5rem_1fr] items-center gap-5 py-8 sm:grid-cols-[6rem_1fr_auto] sm:gap-8 lg:grid-cols-[8rem_1fr_auto] lg:py-12">
                  <span className="outline-text font-display text-5xl font-bold tabular-nums leading-none tracking-tightest transition-colors duration-500 sm:text-6xl lg:text-[5.5rem]">
                    {s.no}
                  </span>
                  <div className="max-w-md">
                    <h3 className="font-display text-2xl font-bold uppercase leading-[0.95] tracking-tightest text-ink transition-transform duration-500 ease-smooth group-hover:translate-x-1 sm:text-3xl lg:text-[2.5rem]">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-[42ch] text-[14px] leading-[1.5] text-muted sm:mt-3 sm:text-[15px]">{s.body}</p>
                  </div>
                  <div className="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 sm:justify-end">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-pill bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-wide2 text-ink shadow-card ring-1 ring-ink/5 transition-colors duration-300 group-hover:ring-pine/30">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

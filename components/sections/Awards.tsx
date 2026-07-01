'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MaskText } from '@/components/ui/MaskText';
import { Reveal } from '@/components/ui/Reveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { awards, founder } from '@/lib/data/content';
import { stagger, staggerItem, viewportOnce } from '@/lib/utils/animations';

export function Awards() {
  return (
    <section id="awards" className="overflow-hidden bg-paper section-tight">
      <div className="wrap">
        {/* Inline eyebrow + heading */}
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="eyebrow shrink-0 sm:mt-2">Awards</p>
          <MaskText
            as="h2"
            lines={['Award winning designs', <>backed by recognition<span className="text-pine">.</span></>]}
            className="display text-[9vw] text-ink sm:text-5xl lg:text-[4.5rem]"
          />
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Images */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="relative aspect-[3/5] w-[58%] overflow-hidden rounded-panel shadow-card ring-1 ring-ink/5">
                <Image src="/images/villa-cape.jpg" alt="An EverGreen coastal residence" fill sizes="(max-width:1024px) 50vw, 240px" className="object-cover" />
              </div>
              <div className="relative mt-12 aspect-[3/4] w-[42%] overflow-hidden rounded-panel shadow-card ring-1 ring-ink/5">
                <Image src="/images/estate-dusk.jpg" alt="An EverGreen residence at dusk" fill sizes="(max-width:1024px) 40vw, 180px" className="object-cover" />
              </div>
            </div>
          </Reveal>

          {/* Awards table */}
          <motion.ul
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="border-t border-line lg:col-span-7"
          >
            {awards.map((a) => (
              <motion.li
                key={a.title}
                variants={staggerItem}
                className="group relative grid grid-cols-[1fr_auto] items-center gap-3 border-b border-line py-5 transition-colors duration-300 sm:grid-cols-[1fr_5rem_7rem] sm:gap-6 lg:py-6"
              >
                <span className="absolute bottom-0 left-0 h-px w-0 bg-pine transition-[width] duration-500 ease-smooth group-hover:w-full" />
                <span className="font-display text-base font-bold uppercase leading-tight tracking-tightest text-ink transition-colors duration-300 group-hover:text-pine sm:text-lg lg:text-xl">{a.title}</span>
                <span className="text-right text-sm font-semibold tabular-nums text-ink sm:text-left">{a.year}</span>
                <span className="hidden text-sm text-muted sm:block">{a.field}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Years badge + signature */}
        <Reveal>
          <div className="mt-14 flex flex-col items-start gap-10 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
            <div className="flex items-center gap-5">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-ink sm:h-32 sm:w-32">
                <AnimatedCounter value={15} className="font-display text-5xl font-bold tabular-nums leading-none tracking-tightest text-paper sm:text-6xl" />
              </div>
              <p className="font-display text-xl font-bold uppercase leading-[0.95] tracking-tightest text-ink sm:text-2xl">
                Years of<br />experience
              </p>
            </div>
            <div className="max-w-md">
              <p className="font-script text-4xl leading-none text-ink sm:text-5xl">{founder.name}</p>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink-soft">{founder.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

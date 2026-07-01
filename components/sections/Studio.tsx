'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MaskText } from '@/components/ui/MaskText';
import { Reveal } from '@/components/ui/Reveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { stats } from '@/lib/data/content';
import { stagger, staggerItem, viewportOnce } from '@/lib/utils/animations';

export function Studio() {
  return (
    <section id="studio" className="overflow-hidden bg-paper section">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left — copy */}
          <div className="lg:col-span-4">
            <p className="eyebrow mb-6">About us</p>
            <MaskText
              as="h2"
              gap={0.1}
              lines={['We shape', 'homes that', <>hold light<span className="text-pine">.</span></>]}
              className="display text-[12vw] text-ink sm:text-6xl lg:text-[3.75rem]"
            />
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-md text-pretty text-[17px] leading-[1.55] text-ink-soft">
                EverGreen is a forward-thinking architecture and real estate studio,
                committed to homes that are not only beautiful but built to last,
                environmentally responsible, and made for how you actually live.
              </p>
              <Link
                href="/#services"
                className="ul-link mt-9 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide2 text-ink"
              >
                More about us
                <ArrowUpRight className="h-4 w-4 text-pine" />
              </Link>
            </Reveal>
          </div>

          {/* Center — overlapping images over a giant brand initial */}
          <div className="relative lg:col-span-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-0 -translate-x-1/2 -translate-y-1/2 select-none font-display font-bold leading-none text-paper-3 text-[42vw] sm:text-[32vw] lg:text-[22rem]"
            >
              E
            </span>
            <div className="relative flex items-end justify-center gap-4 pt-4 sm:gap-6">
              <Reveal className="relative z-10 hidden w-[38%] shrink-0 sm:block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-panel shadow-card ring-1 ring-ink/5">
                  <Image src="/images/agent-portrait.jpg" alt="An EverGreen design advisor" fill sizes="(max-width:1024px) 30vw, 220px" className="object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.12} className="relative z-0 w-full sm:w-[62%]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-panel shadow-card ring-1 ring-ink/5">
                  <Image src="/images/estate-dusk.jpg" alt="A contemporary EverGreen residence at dusk" fill sizes="(max-width:1024px) 100vw, 380px" className="object-cover" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right — vertical stat rail */}
          <motion.dl
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-3 gap-6 lg:col-span-3 lg:grid-cols-1 lg:gap-0"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={staggerItem}
                className={i > 0 ? 'lg:border-t lg:border-line lg:pt-7 lg:mt-7' : ''}
              >
                <AnimatedCounter
                  value={s.value}
                  suffix={s.suffix}
                  suffixClassName="text-pine"
                  className="font-display text-5xl font-bold leading-[0.9] tracking-tightest tabular-nums text-ink sm:text-6xl lg:text-[4.25rem]"
                />
                <p className="mt-2 text-[13px] font-medium leading-snug text-muted">{s.label}</p>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

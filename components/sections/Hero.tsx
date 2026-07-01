'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { VideoBackground } from '@/components/ui/VideoBackground';
import { MaskText } from '@/components/ui/MaskText';
import { Button } from '@/components/ui/Button';
import { EASE } from '@/lib/utils/animations';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-paper">
      {/* Media */}
      <motion.div style={{ y: reduce ? 0 : mediaY }} className="absolute inset-[-7%]">
        <VideoBackground src="/videos/hero-estate.mp4" poster="/images/villa-coast.jpg" alt="Aerial view of a contemporary home" priority />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-pine/10 mix-blend-multiply" />

      {/* Content */}
      <div className="wrap relative z-10 flex h-full flex-col justify-between pb-10 pt-28 lg:pb-12 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="flex items-start justify-between"
        >
          <p className="eyebrow text-paper/70">Architecture &amp; Real Estate Studio</p>
          <p className="hidden text-right text-[11px] font-semibold uppercase leading-relaxed tracking-[0.22em] text-paper/50 sm:block">
            Est. 2011<br />New York
          </p>
        </motion.div>

        <div>
          <MaskText
            as="h1"
            trigger="load"
            gap={0.12}
            lines={['Homes built', <>to last<span className="text-pine">.</span></>]}
            className="display text-[14vw] text-paper sm:text-[13vw] lg:text-[12.5vw] xl:text-[11.5rem]"
          />

          <div className="mt-8 flex flex-col gap-7 border-t border-paper/15 pt-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
              className="max-w-[40ch] text-pretty text-[16px] leading-[1.5] text-paper/80 sm:text-[17px]"
            >
              From concept to keys, we design, source, and place homes built for
              light, land, and longevity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1 }}
              className="flex items-end gap-8"
            >
              <Button href="/properties" variant="light" size="lg">Explore our work</Button>
              <div className="hidden border-l border-paper/15 pl-8 sm:block">
                <p className="font-display text-4xl font-bold leading-none tracking-tightest tabular-nums text-paper">240<span className="text-pine">+</span></p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper/50">Projects delivered</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block">
        <div className="relative h-12 w-px overflow-hidden bg-paper/20">
          <span className="absolute left-0 top-0 h-3 w-px animate-scrollcue bg-pine" />
        </div>
      </div>
    </section>
  );
}

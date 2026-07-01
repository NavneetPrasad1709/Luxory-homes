'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MaskText } from '@/components/ui/MaskText';
import { posts } from '@/lib/data/content';
import { stagger, staggerItem, viewportOnce } from '@/lib/utils/animations';

export function Journal() {
  return (
    <section id="journal" className="bg-paper section">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <p className="eyebrow shrink-0 sm:mt-2">Insights</p>
            <MaskText
              as="h2"
              lines={['Latest thought', <>from the studio<span className="text-pine">.</span></>]}
              className="display text-[10vw] text-ink sm:text-5xl lg:text-[4.75rem]"
            />
          </div>
          <Link href="/#journal" className="group inline-flex items-center gap-2 self-start text-[12px] font-semibold uppercase tracking-wide2 text-ink/60 transition-colors hover:text-ink md:self-end">
            All articles
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-y-12 sm:mt-16 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-16 lg:mt-20 lg:grid-cols-3 lg:gap-y-20"
        >
          {posts.map((p) => (
            <motion.article key={p.title} variants={staggerItem} className="group">
              <Link href="/#journal" className="block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-paper-3">
                  <Image src={p.image} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.06]" />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wide2 text-muted">
                  <span className="rounded-full border border-line px-3 py-1 text-ink">{p.category}</span>
                  <span>{p.date}</span>
                </div>
                <h3 className="mt-4 font-display text-[26px] font-bold uppercase leading-[0.98] tracking-tightest text-ink transition-colors group-hover:text-pine">
                  {p.title}
                </h3>
                <p className="mt-3 max-w-[40ch] text-[15px] leading-[1.55] text-ink-soft">{p.excerpt}</p>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { MaskText } from '@/components/ui/MaskText';
import { getFeaturedProperties } from '@/lib/data/properties';
import { stagger, staggerItem, viewportOnce } from '@/lib/utils/animations';
import { cn } from '@/lib/utils/cn';

// Scattered editorial layout — varied spans, aspect ratios and vertical offsets.
const layout = [
  { span: 'lg:col-span-3', aspect: 'aspect-[3/4]', offset: '' },
  { span: 'lg:col-span-2', aspect: 'aspect-[4/5]', offset: 'lg:mt-28' },
  { span: 'lg:col-span-4', aspect: 'aspect-[4/5]', offset: 'lg:mt-10' },
  { span: 'lg:col-span-3', aspect: 'aspect-[3/4]', offset: 'lg:mt-2' },
];

export function Portfolio() {
  const featured = getFeaturedProperties(4);

  return (
    <section id="work" className="overflow-hidden border-t border-line bg-paper section-tight">
      <div className="wrap">
        {/* Inline eyebrow + heading */}
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="eyebrow shrink-0 sm:mt-2">Portfolio</p>
          <MaskText
            as="h2"
            lines={['Explore our newest', <>projects gallery<span className="text-pine">.</span></>]}
            className="display text-center text-[9.5vw] text-ink sm:text-left sm:text-6xl lg:text-[5rem]"
          />
        </div>

        <motion.div
          variants={stagger(0.1, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 items-start gap-x-6 gap-y-12 sm:grid-cols-2 sm:gap-x-8 lg:mt-20 lg:grid-cols-12 lg:gap-x-8"
        >
          {featured.map((p, i) => {
            const l = layout[i % layout.length];
            return (
              <motion.article key={p.id} variants={staggerItem} className={cn('group', l.span, l.offset)}>
                <Link href={`/properties/${p.slug}`} className="block">
                  <div className={cn('relative w-full overflow-hidden rounded-panel bg-paper-3 shadow-card ring-1 ring-ink/5', l.aspect)}>
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width:768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.06]"
                      priority={i < 2}
                    />
                    {/* Location pin pill */}
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-pill bg-ink/65 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide2 text-paper backdrop-blur-md">
                      <MapPin className="h-3.5 w-3.5 text-pine-2" />
                      {p.city}, {p.state}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold uppercase leading-[0.98] tracking-tightest text-ink transition-colors group-hover:text-pine lg:text-2xl">
                    {p.title}
                  </h3>
                  <span className="ul-link mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide2 text-muted transition-colors group-hover:text-ink">
                    See full project
                    <ArrowUpRight className="h-3.5 w-3.5 text-pine transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="mt-16 flex justify-center lg:mt-24">
          <Link href="/properties" className="group inline-flex items-center gap-2 rounded-pill border border-ink/15 px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide2 text-ink transition-colors hover:border-pine hover:text-pine">
            View all residences
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

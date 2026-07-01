'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MaskText } from '@/components/ui/MaskText';

interface Crumb {
  label: string;
  href?: string;
}

export function PageHero({
  eyebrow,
  titleLines,
  subtitle,
  image,
  crumbs = [],
}: {
  eyebrow: string;
  titleLines: React.ReactNode[];
  subtitle?: string;
  image: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="bg-paper">
      <div className="wrap pt-28 sm:pt-32 lg:pt-40">
        <nav className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide2 text-muted">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              {c.href ? <Link href={c.href} className="transition-colors hover:text-ink">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
              {i < crumbs.length - 1 && <span className="text-pine">/</span>}
            </span>
          ))}
        </nav>

        <p className="eyebrow mb-6 mt-8">{eyebrow}</p>
        <MaskText
          as="h1"
          trigger="load"
          gap={0.1}
          lines={titleLines}
          className="display text-[13vw] text-ink sm:text-[12vw] lg:text-[8.5rem]"
        />
        {subtitle && <p className="mt-7 max-w-xl text-pretty text-[17px] leading-relaxed text-ink-soft">{subtitle}</p>}
      </div>

      <div className="relative mt-12 h-[42vh] min-h-[320px] w-full overflow-hidden">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}

import Image from 'next/image';
import { marqueeWords } from '@/lib/data/content';

function Sequence() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {marqueeWords.map((w) => (
        <span key={w} className="flex items-center">
          <span className="display whitespace-nowrap px-8 text-[12vw] text-ink lg:px-12 lg:text-[7.5rem]">{w}</span>
          <span className="font-display text-[8vw] font-bold text-pine lg:text-[5rem]">&amp;</span>
        </span>
      ))}
    </div>
  );
}

export function StripBand() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-paper py-16 lg:py-24">
      <div className="group mask-x w-full">
        <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          <Sequence />
          <Sequence />
        </div>
      </div>

      {/* Centered stacked image cards */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative h-44 w-36 sm:h-56 sm:w-44">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-6 overflow-hidden rounded-card shadow-card ring-1 ring-ink/10">
            <Image src="/images/estate-dusk.jpg" alt="" fill sizes="180px" className="object-cover" />
          </div>
          <div className="absolute inset-0 -rotate-3 overflow-hidden rounded-card shadow-lift ring-1 ring-ink/10">
            <Image src="/images/villa-coast.jpg" alt="" fill sizes="180px" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

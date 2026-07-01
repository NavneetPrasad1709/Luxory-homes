import { Hero } from '@/components/sections/Hero';
import { partners, bandTagline } from '@/lib/data/content';
import { Studio } from '@/components/sections/Studio';
import { Portfolio } from '@/components/sections/Portfolio';
import { Services } from '@/components/sections/Services';
import { Awards } from '@/components/sections/Awards';
import { Testimonials } from '@/components/sections/Testimonials';
import { StripBand } from '@/components/sections/StripBand';
import { Journal } from '@/components/sections/Journal';
import { FAQ } from '@/components/sections/FAQ';
import { CTABanner } from '@/components/sections/CTABanner';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Partner band — dark, on a subtle diagonal */}
      <section className="relative z-10 -mt-8 overflow-hidden bg-ink py-12 text-paper -skew-y-[1.4deg] lg:-mt-12 lg:py-16">
        <div className="wrap flex skew-y-[1.4deg] flex-col items-center gap-8 lg:flex-row lg:justify-between lg:gap-12">
          <p className="max-w-[20ch] text-center font-display text-sm font-bold uppercase leading-snug tracking-wide2 text-paper/85 lg:text-left">
            {bandTagline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12 lg:gap-x-10">
            {partners.map((p) => (
              <span key={p} className="font-display text-sm font-bold uppercase tracking-wide2 text-paper/45 transition-colors duration-300 hover:text-paper lg:text-base">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Studio />
      <Portfolio />
      <Services />
      <Awards />
      <Testimonials />
      <StripBand />
      <Journal />
      <FAQ />
      <CTABanner />
    </>
  );
}

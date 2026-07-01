'use client';

import { VideoBackground } from '@/components/ui/VideoBackground';
import { MaskText } from '@/components/ui/MaskText';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';

export function CTABanner() {
  return (
    <section className="relative overflow-hidden">
      <VideoBackground src="/videos/cta-aerial.mp4" poster="/images/villa-coast.jpg" alt="Designer home exterior" kenburns />
      <div className="absolute inset-0 bg-ink/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/55" />

      <div className="wrap relative z-10 flex flex-col items-center py-24 text-center sm:py-32 lg:py-44">
        <p className="eyebrow mb-8 text-paper/60">Ready when you are</p>
        <MaskText
          as="h2"
          gap={0.12}
          lines={['Make your dream', <>property real<span className="text-pine">.</span></>]}
          className="display text-[11vw] text-paper sm:text-8xl lg:text-[8rem]"
        />
        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 max-w-lg text-pretty text-[17px] leading-[1.5] text-paper/75 lg:mt-12">
            Explore a curated selection of residences that align with your vision,
            and let our advisors guide you, calmly, all the way home.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/properties" variant="light" size="lg">Get started</Button>
            <Button href="/#contact" variant="outlineLight" size="lg">Book a viewing</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

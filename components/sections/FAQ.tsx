'use client';

import { useState } from 'react';
import { AccordionItem } from '@/components/ui/AccordionItem';
import { MaskText } from '@/components/ui/MaskText';
import { Reveal } from '@/components/ui/Reveal';
import { faqs } from '@/lib/data/content';

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-paper-2 section-tight">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-6">FAQ</p>
          <MaskText
            as="h2"
            lines={['Good', <>to know<span className="text-pine">.</span></>]}
            className="display text-[11vw] text-ink sm:text-6xl lg:text-[5.5rem]"
          />
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-prose2 text-pretty text-[15px] leading-relaxed text-ink-soft">
              Everything worth knowing before you reach out. Still unsure? A short
              call clears most things up in minutes.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              index={String(i + 1).padStart(2, '0')}
              question={f.q}
              answer={f.a}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

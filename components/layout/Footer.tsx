import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { MaskText } from '@/components/ui/MaskText';
import { footerLinks, company } from '@/lib/data/content';

const socialUrls: Record<string, string> = {
  Instagram: 'https://instagram.com',
  LinkedIn: 'https://linkedin.com',
  Facebook: 'https://facebook.com',
};

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-ink text-paper">
      {/* CTA */}
      <div className="wrap pb-16 pt-24 lg:pt-32">
        <p className="eyebrow mb-8 text-paper/50">Start a conversation</p>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <MaskText
            as="h2"
            lines={['Let’s build', 'something lasting.']}
            className="display text-[9vw] text-paper sm:text-7xl lg:text-[7rem]"
          />
          <div className="flex flex-col items-start gap-5 lg:items-end lg:text-right">
            <a href={`mailto:${company.email}`} className="ul-link text-2xl font-medium tracking-tight text-paper lg:text-3xl">{company.email}</a>
            <a href={`tel:${company.phone.replace(/[^\d+]/g, '')}`} className="text-sm text-paper/60">{company.phone}</a>
            <Button href="/properties" variant="light" size="lg" className="mt-2">View residences</Button>
          </div>
        </div>
      </div>

      {/* Columns */}
      <div className="wrap grid gap-10 border-t border-paper/12 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest3 text-paper/40">Visit</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">{company.address}</p>
          <p className="mt-5 text-sm text-paper/70">{company.tagline}</p>
        </div>
        {footerLinks.map((g) => (
          <div key={g.title}>
            <p className="text-[11px] font-semibold uppercase tracking-widest3 text-paper/40">{g.title}</p>
            <ul className="mt-4 space-y-3">
              {g.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="ul-link text-sm text-paper/70 transition-colors hover:text-paper">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Giant wordmark */}
      <div className="wrap pb-10 pt-10 lg:pt-14">
        <p className="display select-none text-[17vw] leading-[0.78] text-paper/95 lg:text-[19rem]">EVERGREEN<span className="text-pine">.</span></p>
      </div>

      <div className="border-t border-paper/12">
        <div className="wrap flex flex-col items-center justify-between gap-3 py-6 text-[11px] font-semibold uppercase tracking-wide2 text-paper/45 sm:flex-row">
          <p>© 2026 EverGreen. All rights reserved</p>
          <div className="flex items-center gap-6">
            {company.socials.map((s) => (
              <a key={s} href={socialUrls[s] ?? '#'} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

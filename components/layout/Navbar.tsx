'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Phone, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { getLenis } from '@/lib/SmoothScroll';
import { navLinks, company } from '@/lib/data/content';

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) { document.body.style.overflow = 'hidden'; lenis?.stop(); }
    else { document.body.style.overflow = ''; lenis?.start(); }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; lenis?.start(); window.removeEventListener('keydown', onKey); };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : href.startsWith('/#') ? false : pathname.startsWith(href);

  // Light overlay over the dark hero (home, before scroll); solid paper otherwise.
  const overlay = isHome && !scrolled;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth',
        overlay
          ? 'border-b border-transparent py-5'
          : scrolled
            ? 'border-b border-line bg-paper/85 py-4 backdrop-blur-xl'
            : 'border-b border-transparent bg-paper py-5',
      )}
    >
      <nav className="wrap flex items-center justify-between">
        <Logo tone={overlay ? 'light' : 'dark'} />

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                data-active={isActive(l.href)}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={cn(
                  'ul-link text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors',
                  overlay ? 'text-paper/75 hover:text-paper' : 'text-ink/55 hover:text-ink',
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${company.phone.replace(/[^\d+]/g, '')}`}
            aria-label={`Phone us at ${company.phone}`}
            className="group hidden items-center gap-3 md:flex"
          >
            <span className="relative flex items-center">
              <span className={cn('flex h-11 w-11 items-center justify-center rounded-full transition-colors', overlay ? 'bg-paper/15 text-paper backdrop-blur-md' : 'bg-paper-3 text-ink')}>
                <Phone className="h-4 w-4" />
              </span>
              <span className={cn('-ml-3 flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5', overlay ? 'bg-paper text-ink' : 'bg-pine text-paper')}>
                <ChevronRight className="h-4 w-4" />
              </span>
            </span>
            <span className="leading-tight">
              <span className={cn('block text-[10px] font-semibold uppercase tracking-wide2 transition-colors', overlay ? 'text-paper/60' : 'text-muted')}>Phone us</span>
              <span className={cn('block font-display text-sm font-bold tracking-tighter2 transition-colors', overlay ? 'text-paper' : 'text-ink')}>{company.phone}</span>
            </span>
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span className={cn('h-0.5 w-6 transition-all duration-300', overlay ? 'bg-paper' : 'bg-ink', open && 'translate-y-[3.5px] rotate-45')} />
            <span className={cn('h-0.5 w-6 transition-all duration-300', overlay ? 'bg-paper' : 'bg-ink', open && '-translate-y-[3.5px] -rotate-45')} />
          </button>
        </div>
      </nav>

      {scrolled && (
        <motion.span style={{ scaleX: scrollYProgress }} className="absolute bottom-0 left-0 h-px w-full origin-left bg-pine" />
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 -z-10 flex h-[100dvh] flex-col justify-center bg-paper px-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.li key={l.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="display block py-1 text-[16vw] text-ink sm:text-7xl">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href="/#contact" variant="solid" size="lg" className="w-full" magnetic={false}>Let’s talk</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

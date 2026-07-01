import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

export function Logo({
  tone = 'dark',
  className,
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="EverGreen home"
      className={cn(
        'font-display text-xl font-extrabold uppercase tracking-tighter2',
        tone === 'dark' ? 'text-ink' : 'text-paper',
        className,
      )}
    >
      EVERGREEN<span className="text-pine">.</span>
    </Link>
  );
}

'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Magnetic } from './Magnetic';

type Variant = 'solid' | 'pine' | 'outline' | 'light' | 'outlineLight';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}
type Props =
  | (BaseProps & { href: string; onClick?: () => void; 'aria-label'?: string })
  | (BaseProps & { href?: undefined; onClick?: () => void; type?: 'button' | 'submit'; 'aria-label'?: string });

const variants: Record<Variant, string> = {
  solid: 'bg-ink text-paper hover:bg-pine',
  pine: 'bg-pine text-paper hover:bg-pine-2',
  outline: 'border border-ink/25 text-ink hover:border-pine hover:bg-pine hover:text-paper',
  light: 'bg-paper text-ink hover:bg-pine hover:text-paper',
  outlineLight: 'border border-paper/40 text-paper hover:bg-paper hover:text-ink',
};
const sizes: Record<Size, string> = {
  sm: 'h-10 px-5 text-[11px]',
  md: 'h-12 px-7 text-[12px]',
  lg: 'h-14 px-9 text-[13px]',
};

export function Button({
  variant = 'solid',
  size = 'md',
  withArrow = true,
  magnetic = true,
  className,
  children,
  ...props
}: Props) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 rounded-pill font-semibold uppercase tracking-wide2',
    'transition-[gap,background-color,color,border-color] duration-300 ease-smooth active:scale-[0.97] group-hover:gap-3 hover:gap-3',
    variants[variant],
    sizes[size],
    className,
  );

  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  const el =
    'href' in props && props.href ? (
      <Link href={props.href} onClick={props.onClick} aria-label={props['aria-label']} className={classes}>
        {inner}
      </Link>
    ) : (
      <button type={(props as { type?: 'button' | 'submit' }).type ?? 'button'} onClick={props.onClick} aria-label={props['aria-label']} className={classes}>
        {inner}
      </button>
    );

  return magnetic ? <Magnetic className="inline-flex" strength={0.25}>{el}</Magnetic> : el;
}

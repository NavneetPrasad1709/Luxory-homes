import { cn } from '@/lib/utils/cn';

export function Marquee({
  items,
  className,
  itemClassName,
  fast = false,
  separator = '✦',
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
  fast?: boolean;
  separator?: string;
}) {
  const Row = () => (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((item, i) => (
        <span key={i} className={cn('flex items-center', itemClassName)}>
          <span className="px-6">{item}</span>
          <span className="text-pine">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cn('group mask-x w-full overflow-hidden', className)}>
      <div className={cn('flex w-max group-hover:[animation-play-state:paused]', fast ? 'animate-marquee-fast' : 'animate-marquee')}>
        <Row />
        <Row />
      </div>
    </div>
  );
}

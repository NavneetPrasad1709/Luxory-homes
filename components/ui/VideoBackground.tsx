'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

/**
 * Poster-first cinematic background. The high-res poster paints immediately
 * (good LCP); the muted looping video fades in on top once it can play.
 * Disabled under reduced-motion, the poster stays as a still image.
 *
 * Autoplay note: the `muted` DOM *property* must be set imperatively (React
 * only sets the attribute) and play() called explicitly, or Chrome blocks
 * autoplay on a client-mounted <video>.
 */
export function VideoBackground({
  src,
  poster,
  alt = '',
  priority = false,
  kenburns = false,
  className,
}: {
  src: string;
  poster: string;
  alt?: string;
  priority?: boolean;
  kenburns?: boolean;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Hero loads immediately; below-the-fold videos defer until near viewport
    // so they don't compete for bandwidth/decode on first paint (mobile especially).
    if (priority) {
      setEnabled(true);
      return;
    }
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setEnabled(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [priority]);

  useEffect(() => {
    const v = videoRef.current;
    if (!enabled || !v) return;
    v.muted = true;
    v.defaultMuted = true;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    v.addEventListener('canplay', tryPlay, { once: true });
    return () => v.removeEventListener('canplay', tryPlay);
  }, [enabled]);

  return (
    <div ref={wrapRef} className={cn('absolute inset-0 overflow-hidden', className)}>
      <Image
        src={poster}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={cn('object-cover', kenburns && !ready && 'animate-kenburns')}
      />
      {enabled && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          onPlaying={() => setReady(true)}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-smooth',
            ready ? 'opacity-100' : 'opacity-0',
          )}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { staggerItem } from '@/lib/utils/animations';
import { formatPrice, type Property } from '@/lib/data/properties';

export function PropertyCard({
  property,
  priority = false,
  className,
}: {
  property: Property;
  priority?: boolean;
  className?: string;
}) {
  return (
    <motion.article variants={staggerItem} className={cn('group', className)}>
      <Link href={`/properties/${property.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-paper-3 shadow-card transition-[transform,box-shadow] duration-500 ease-smooth will-change-transform group-hover:-translate-y-1.5 group-hover:shadow-lift">
          <Image
            src={property.image}
            alt={property.title}
            fill
            priority={priority}
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1100ms] ease-smooth group-hover:scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-pine/15 opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-0 rounded-card ring-1 ring-inset ring-pine/0 transition-all duration-500 group-hover:ring-pine/45" />

          {/* Top row */}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 lg:p-5">
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-paper/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink ring-1 ring-ink/5">
              <MapPin className="h-3 w-3 text-pine" />
              {property.city}
            </span>
            <span className="rounded-pill bg-ink/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-paper ring-1 ring-paper/15 backdrop-blur-md">
              {property.status}
            </span>
          </div>

          {/* Bottom */}
          <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
            <div className="transition-transform duration-500 ease-smooth group-hover:-translate-y-1">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-[22px] font-bold uppercase leading-[0.92] tracking-tightest text-paper">
                    {property.title}
                  </h3>
                  <p className="mt-1.5 font-display text-lg font-bold tracking-tighter2 tabular-nums text-paper">
                    {formatPrice(property.price)}
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 translate-y-2 items-center justify-center rounded-pill bg-paper text-ink opacity-0 transition-all duration-500 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-4 flex items-center gap-4 border-t border-paper/20 pt-4 text-[11px] font-semibold uppercase tracking-[0.12em] tabular-nums text-paper/75">
                <span>{property.beds} Bd</span>
                <span>{property.baths} Ba</span>
                <span>{property.sqft.toLocaleString()} Sqft</span>
                <span className="ml-auto text-paper/90">{property.ref}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

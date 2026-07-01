import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import {
  properties,
  getPropertyBySlug,
  getRelatedProperties,
  formatPrice,
} from '@/lib/data/properties';
import { testimonials } from '@/lib/data/content';
import { PropertyGallery } from '@/components/ui/PropertyGallery';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { Button } from '@/components/ui/Button';

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPropertyBySlug(params.slug);
  if (!p) return { title: 'Not found' };
  return { title: p.title, description: p.description, openGraph: { title: p.title, description: p.description, images: [p.image] } };
}

export default function PropertyDetailPage({ params }: { params: { slug: string } }) {
  const property = getPropertyBySlug(params.slug);
  if (!property) notFound();

  const related = getRelatedProperties(property.slug, 3);
  const agent = testimonials[0];

  const specs = [
    { label: 'Bedrooms', value: property.beds },
    { label: 'Bathrooms', value: property.baths },
    { label: 'Interior', value: `${property.sqft.toLocaleString()} ft²` },
    { label: 'Garage', value: property.garage },
    { label: 'Year built', value: property.yearBuilt },
    { label: 'Lot', value: property.lot },
  ];

  return (
    <div className="bg-paper">
      <div className="wrap pb-10 pt-32 lg:pt-40">
        <nav className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide2 text-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span className="text-pine">/</span>
          <Link href="/properties" className="hover:text-ink">Residences</Link>
          <span className="text-pine">/</span>
          <span className="text-ink">{property.ref}</span>
        </nav>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-6">{property.status} · {property.type}</p>
            <h1 className="display max-w-3xl text-[9vw] text-ink sm:text-6xl lg:text-7xl">{property.title}</h1>
            <p className="mt-5 text-[12px] font-semibold uppercase tracking-wide2 text-muted">
              {property.address}, {property.city}, {property.state} · {property.coords}
            </p>
          </div>
          <div className="lg:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-wide2 text-muted">Guide price</p>
            <p className="font-display text-4xl font-extrabold tracking-tighter2 text-ink lg:text-5xl">{formatPrice(property.price)}</p>
          </div>
        </div>
      </div>

      <div className="wrap">
        <PropertyGallery images={property.gallery} title={property.title} status={property.status} refCode={property.ref} />
      </div>

      <div className="wrap mt-16 grid gap-12 pb-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-8">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
            {specs.map((s) => (
              <div key={s.label} className="bg-paper p-6">
                <dd className="font-display text-2xl font-extrabold tracking-tighter2 text-ink">{s.value}</dd>
                <dt className="mt-1 text-[10px] font-semibold uppercase tracking-wide2 text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-12">
            <p className="eyebrow mb-5">About this residence</p>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">{property.description}</p>
          </div>

          <div className="mt-12">
            <p className="eyebrow mb-6">Features &amp; amenities</p>
            <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
              {property.features.map((f) => (
                <li key={f} className="flex items-center gap-3 bg-paper px-5 py-4 text-sm text-ink-soft">
                  <span className="h-1.5 w-1.5 rounded-full bg-pine" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-card border border-line bg-paper-2 p-7 lg:sticky lg:top-24">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full">
                <Image src={agent.image} alt={agent.name} fill sizes="56px" className="object-cover" />
              </div>
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-tighter2 text-ink">{agent.name}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">Listing advisor</p>
              </div>
            </div>
            <div className="mt-7 flex flex-col gap-3">
              <Button href="/#contact" variant="solid" size="lg" className="w-full" magnetic={false}>Schedule a tour</Button>
              <Button href="/#contact" variant="outline" size="lg" className="w-full" magnetic={false} withArrow={false}>Call advisor</Button>
            </div>
            <p className="mt-7 border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">
              Request a private showing or a live virtual walkthrough. We typically respond within one business hour.
            </p>
          </div>
        </aside>
      </div>

      <div className="wrap border-t border-line section-tight">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display text-4xl text-ink sm:text-5xl">Similar residences</h2>
          <Link href="/properties" className="text-[12px] font-semibold uppercase tracking-wide2 text-ink/60 hover:text-ink">View all</Link>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
        <Link href="/properties" className="mt-12 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide2 text-muted hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Back to all residences
        </Link>
      </div>
    </div>
  );
}

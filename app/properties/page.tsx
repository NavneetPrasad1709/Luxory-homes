import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { PropertiesExplorer, type InitialFilters } from '@/components/sections/PropertiesExplorer';

export const metadata: Metadata = {
  title: 'Residences',
  description: 'Browse EverGreen’s collection of architectural houses, villas, and apartments. Filter by type, city, price, and bedrooms.',
};

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const initial: InitialFilters = {
    q: typeof searchParams.q === 'string' ? searchParams.q : undefined,
    type: typeof searchParams.type === 'string' ? searchParams.type : undefined,
    location: typeof searchParams.location === 'string' ? searchParams.location : undefined,
    price: typeof searchParams.price === 'string' ? searchParams.price : undefined,
  };

  return (
    <>
      <PageHero
        eyebrow="The collection"
        titleLines={['Selected', <>residences<span className="text-pine">.</span></>]}
        subtitle="Each listing is chosen for light, materials, and longevity. A small, exacting collection rather than an endless feed."
        image="/images/villa-coast.jpg"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Residences' }]}
      />
      <PropertiesExplorer initial={initial} />
    </>
  );
}

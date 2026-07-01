'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { properties, propertyTypes, cities, type PropertyType } from '@/lib/data/properties';
import { stagger } from '@/lib/utils/animations';

export interface InitialFilters {
  q?: string;
  type?: string;
  location?: string;
  price?: string;
}

const priceRanges = [
  { label: 'Any price', value: '' },
  { label: 'Up to $1.5M', value: '0-1500000' },
  { label: '$1.5M to $3M', value: '1500000-3000000' },
  { label: '$3M to $4.5M', value: '3000000-4500000' },
  { label: '$4.5M plus', value: '4500000-99000000' },
];
const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price low to high', value: 'price-asc' },
  { label: 'Price high to low', value: 'price-desc' },
  { label: 'Newest', value: 'newest' },
];
const validPrices = priceRanges.map((r) => r.value);

const selectClass =
  'w-full appearance-none rounded-full border border-line bg-paper py-3 pl-4 pr-9 text-sm font-medium text-ink outline-none transition-colors hover:border-ink/40 focus-visible:border-pine';

function SelectWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </div>
  );
}

export function PropertiesExplorer({ initial }: { initial: InitialFilters }) {
  const [search, setSearch] = useState(initial.q ?? '');
  const [type, setType] = useState(initial.type && propertyTypes.includes(initial.type as PropertyType) ? initial.type : 'All');
  const [city, setCity] = useState(initial.location ?? 'All');
  const [price, setPrice] = useState(initial.price && validPrices.includes(initial.price) ? initial.price : '');
  const [beds, setBeds] = useState(0);
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    let list = properties.filter((p) => {
      if (type !== 'All' && p.type !== type) return false;
      if (city !== 'All' && p.city !== city) return false;
      if (beds && p.beds < beds) return false;
      if (price) {
        const [min, max] = price.split('-').map(Number);
        if (p.price < min || p.price > max) return false;
      }
      if (search && !`${p.title} ${p.address} ${p.city} ${p.state} ${p.type}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'newest': return b.yearBuilt - a.yearBuilt;
        default: return Number(b.featured) - Number(a.featured);
      }
    });
    return list;
  }, [type, city, beds, price, search, sort]);

  const hasFilters = Boolean(search || type !== 'All' || city !== 'All' || price || beds);
  const reset = () => { setSearch(''); setType('All'); setCity('All'); setPrice(''); setBeds(0); setSort('featured'); };

  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-5 rounded-card border border-line bg-paper-2 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, city, or address" className="w-full rounded-full border border-line bg-paper py-3 pl-11 pr-4 text-sm text-ink outline-none transition-colors focus-visible:border-pine" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex">
              <SelectWrap><select aria-label="Type" value={type} onChange={(e) => setType(e.target.value)} className={selectClass}><option value="All">All types</option>{propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}</select></SelectWrap>
              <SelectWrap><select aria-label="City" value={city} onChange={(e) => setCity(e.target.value)} className={selectClass}><option value="All">All cities</option>{cities.map((c) => <option key={c} value={c}>{c}</option>)}</select></SelectWrap>
              <SelectWrap><select aria-label="Price" value={price} onChange={(e) => setPrice(e.target.value)} className={selectClass}>{priceRanges.map((r) => <option key={r.label} value={r.value}>{r.label}</option>)}</select></SelectWrap>
              <SelectWrap><select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>{sortOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></SelectWrap>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide2 text-muted">Beds</span>
            {[0, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" onClick={() => setBeds(n)} className={cn('inline-flex min-h-[44px] items-center rounded-full border px-4 text-xs font-semibold uppercase tracking-wide2 transition-colors duration-300', beds === n ? 'border-pine bg-pine text-paper' : 'border-line text-ink/70 hover:border-ink/40')}>
                {n === 0 ? 'Any' : `${n}+`}
              </button>
            ))}
            {hasFilters && (
              <button type="button" onClick={reset} className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide2 text-pine hover:text-ink">
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            )}
          </div>
        </div>

        <p className="mt-8 text-[11px] font-semibold uppercase tracking-wide2 text-muted">
          {String(filtered.length).padStart(2, '0')} / {String(properties.length).padStart(2, '0')} residences
        </p>

        {filtered.length > 0 ? (
          <motion.div key={`${type}-${city}-${price}-${beds}-${sort}-${search}`} variants={stagger(0.07)} initial="hidden" animate="show" className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => <PropertyCard key={p.id} property={p} priority={i < 3} />)}
          </motion.div>
        ) : (
          <div className="mt-10 rounded-card border border-dashed border-line p-14 text-center">
            <p className="font-display text-2xl font-extrabold uppercase tracking-tighter2 text-ink">No residences match those filters</p>
            <p className="mt-2 text-sm text-ink-soft">Try widening your search or clearing a filter.</p>
            <button type="button" onClick={reset} className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wide2 text-paper transition-colors hover:bg-ink-soft">Reset filters</button>
          </div>
        )}
      </div>
    </section>
  );
}

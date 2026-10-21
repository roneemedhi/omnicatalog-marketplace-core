import { useMemo, useState } from 'react';
import { Sparkles, Store, TrendingUp, Truck } from 'lucide-react';
import {
  brands,
  categories,
  products,
  type CategoryId,
} from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { FilterBar, type FilterState } from '@/components/FilterBar';

export default function App() {
  const [activeCat, setActiveCat] = useState<CategoryId>('all');
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    brand: '',
    sort: 'featured',
    inStockOnly: false,
  });

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (activeCat !== 'all' && p.category !== activeCat) return false;
      if (filters.brand && p.brand !== filters.brand) return false;
      if (filters.inStockOnly && !p.stores.some((s) => s.stock > 0)) return false;
      if (filters.query) {
        const q = filters.query.toLowerCase();
        const hay = `${p.name} ${p.brand} ${p.material} ${p.colorway} ${p.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (filters.sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        list = [...list].sort(
          (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp,
        );
        break;
    }
    return list;
  }, [activeCat, filters]);

  const maxPrice = useMemo(
    () => Math.max(...products.map((p) => p.price)),
    [],
  );

  const activeCategory = categories.find((c) => c.id === activeCat)!;

  return (
    <div className="min-h-screen bg-sand-50 text-ink-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-sand-50/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 text-white">
                <Store className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">
                OmniCatalog
              </span>
            </a>
            <nav className="hidden items-center gap-6 text-sm text-ink-600 md:flex">
              <a href="#catalog" className="transition hover:text-ink-900">Catalog</a>
              <a href="#brands" className="transition hover:text-ink-900">Brands</a>
              <a href="#locator" className="transition hover:text-ink-900">Store Locator</a>
              <a href="#" className="transition hover:text-ink-900">Trade Program</a>
            </nav>
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full bg-sage-100 px-2.5 py-1 text-xs font-medium text-sage-700 sm:inline-flex sm:items-center sm:gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500 animate-pulse-soft" />
                {brands.length * 412} brands live
              </span>
              <button
                className="rounded-lg bg-clay-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-clay-600"
                type="button"
              >
                Sign in
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-100">
        <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900" />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #d17c4f 0, transparent 40%), radial-gradient(circle at 80% 70%, #7d9a70 0, transparent 40%)' }} />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-sand-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Multi-Tab Retail Matrix · {brands.length} featured brands
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">
              One catalog. Every home brand. Total price transparency.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-sand-200">
              Compare thousands of products across Pepperfry, Home Centre and more —
              real dimensions, verified reviews, and live brick-and-mortar stock
              at a store near you.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                className="rounded-lg bg-clay-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-clay-600"
                type="button"
              >
                Browse the catalog
              </button>
              <button
                className="rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                type="button"
              >
                How stock locator works
              </button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-sand-300">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-sage-300" /> White-glove delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-sage-300" /> Real-time price tracking
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Store className="h-4 w-4 text-sage-300" /> 1,200+ partner stores
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Brand rail */}
      <section id="brands" className="border-b border-ink-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
              Featured brands
            </p>
            <p className="text-xs text-ink-400">{brands.length} of thousands</p>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            {brands.map((b) => {
              const active = filters.brand === b.name;
              return (
                <button
                  key={b.id}
                  onClick={() => setFilters({ ...filters, brand: active ? '' : b.name })}
                  className={`shrink-0 rounded-xl border px-4 py-3 text-left transition ${
                    active
                      ? 'border-clay-500 bg-clay-50 shadow-card'
                      : 'border-ink-100 bg-sand-50 hover:border-ink-200 hover:bg-white'
                  }`}
                  type="button"
                >
                  <p className="font-display text-sm font-semibold text-ink-900">{b.name}</p>
                  <p className="text-[11px] text-ink-500">{b.origin}</p>
                  <p className="mt-0.5 max-w-[140px] text-[11px] leading-snug text-ink-400">{b.ethos}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main */}
      <main id="catalog" className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Category tabs — top layer of the matrix */}
        <div className="mb-1">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                Retail Matrix · Tab Layer
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-ink-900">
                {activeCategory.label}
              </h2>
              <p className="text-sm text-ink-500">{activeCategory.blurb}</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((c) => {
              const active = c.id === activeCat;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCat(c.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'bg-ink-900 text-white shadow-card'
                      : 'border border-ink-200 bg-white text-ink-600 hover:border-ink-300 hover:text-ink-900'
                  }`}
                  type="button"
                >
                  {c.icon}
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <FilterBar
          value={filters}
          onChange={setFilters}
          resultCount={filtered.length}
          maxPrice={maxPrice}
        />

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white py-20 text-center">
            <p className="font-display text-lg font-semibold text-ink-700">No products match your filters</p>
            <p className="mt-1 text-sm text-ink-500">Try clearing the search or switching tabs.</p>
            <button
              onClick={() =>
                setFilters({ query: '', brand: '', sort: 'featured', inStockOnly: false })
              }
              className="mt-4 rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-800"
              type="button"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Locator callout */}
        <section id="locator" className="mt-12 overflow-hidden rounded-2xl border border-clay-200 bg-gradient-to-br from-clay-50 via-sand-50 to-sage-50">
          <div className="grid gap-0 md:grid-cols-2">
            <div className="p-6 sm:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-clay-500 px-3 py-1 text-xs font-medium text-white">
                <Store className="h-3.5 w-3.5" /> Store Locator
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink-900">
                Find a store holding stock near you
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                Tap the <span className="font-medium text-clay-700">"Find a Store Holding Stock Near Me"</span>{' '}
                banner on any product card to reveal exact brick-and-mortar merchant
                details — address, distance, live unit count, today's hours, and a
                direct phone line.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink-600">
                <li className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage-500" /> Live inventory across 1,200+ partner stores
                </li>
                <li className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage-500" /> Distance-sorted, in-stock locations first
                </li>
                <li className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage-500" /> Direct directions &amp; click-to-call
                </li>
              </ul>
            </div>
            <div className="relative min-h-[220px] bg-ink-900 p-6 sm:p-8">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 60% 40%, #d17c4f 0, transparent 50%)' }} />
              <div className="relative flex h-full flex-col justify-center">
                <p className="font-display text-xl font-semibold text-white">Live merchant snapshot</p>
                <div className="mt-3 space-y-2">
                  {[
                    { n: 'Pepperfry Studio — Bandra', d: '2.4 km · 4 units', s: true },
                    { n: 'Home Centre — Cyber Hub', d: '3.3 km · restocking', s: false },
                    { n: 'IKEA — Whitefield', d: '14.0 km · 9 units', s: true },
                  ].map((row) => (
                    <div key={row.n} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs">
                      <span className="font-medium text-white">{row.n}</span>
                      <span className={`inline-flex items-center gap-1 ${row.s ? 'text-sage-300' : 'text-sand-300'}`}>
                        {row.d}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-sand-300">Mock data · refreshes locally in your browser</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-ink-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 text-white">
                <Store className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-semibold">OmniCatalog</span>
            </div>
            <p className="text-xs text-ink-500">
              Interactive prototype · mock catalog · all data is illustrative and stored locally in your browser.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

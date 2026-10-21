import { Search, SlidersHorizontal, X } from 'lucide-react';
import { brands } from '@/data/catalog';

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

export interface FilterState {
  query: string;
  brand: string;
  sort: SortKey;
  inStockOnly: boolean;
}

export function FilterBar({
  value,
  onChange,
  resultCount,
  maxPrice,
}: {
  value: FilterState;
  onChange: (next: FilterState) => void;
  resultCount: number;
  maxPrice: number;
}) {
  const set = <K extends keyof FilterState>(k: K, v: FilterState[K]) =>
    onChange({ ...value, [k]: v });

  return (
    <div className="sticky top-[120px] z-30 -mx-4 mb-5 border-b border-ink-100 bg-sand-50/95 px-4 py-3 backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            value={value.query}
            onChange={(e) => set('query', e.target.value)}
            placeholder="Search products, materials, colors…"
            className="w-full rounded-lg border border-ink-200 bg-white py-2 pl-9 pr-3 text-sm text-ink-800 placeholder:text-ink-400 focus:border-clay-400 focus:outline-none focus:ring-2 focus:ring-clay-100"
          />
        </div>

        {/* Brand select */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-ink-400" />
          <select
            value={value.brand}
            onChange={(e) => set('brand', e.target.value)}
            className="rounded-lg border border-ink-200 bg-white py-2 pl-3 pr-8 text-sm text-ink-800 focus:border-clay-400 focus:outline-none focus:ring-2 focus:ring-clay-100"
          >
            <option value="">All brands</option>
            {brands.map((b) => (
              <option key={b.id} value={b.name}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <select
          value={value.sort}
          onChange={(e) => set('sort', e.target.value as SortKey)}
          className="rounded-lg border border-ink-200 bg-white py-2 pl-3 pr-8 text-sm text-ink-800 focus:border-clay-400 focus:outline-none focus:ring-2 focus:ring-clay-100"
        >
          <option value="featured">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="discount">Biggest Discount</option>
        </select>

        {/* In-stock toggle */}
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm text-ink-700">
          <input
            type="checkbox"
            checked={value.inStockOnly}
            onChange={(e) => set('inStockOnly', e.target.checked)}
            className="h-4 w-4 accent-clay-500"
          />
          In stock near me
        </label>

        <span className="ml-auto text-xs text-ink-500">
          {resultCount} result{resultCount !== 1 && 's'}
        </span>

        {(value.query || value.brand || value.inStockOnly) && (
          <button
            onClick={() => onChange({ ...value, query: '', brand: '', inStockOnly: false })}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-clay-700 hover:bg-clay-50"
            type="button"
          >
            <X className="h-3.5 w-3.5" /> Clear
          </button>
        )}
      </div>
      <p className="mt-1.5 text-[11px] text-ink-400">
        Prices up to ₹{maxPrice.toLocaleString('en-IN')} · mock catalog, updated live in your browser
      </p>
    </div>
  );
}

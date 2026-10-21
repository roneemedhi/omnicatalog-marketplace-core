import { useState } from 'react';
import { MapPin, Star, Ruler, Box, Shield, Truck, ChevronRight } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { formatPrice } from '@/data/catalog';
import { StarRating } from '@/components/StarRating';
import { StoreLocator } from '@/components/StoreLocator';

const tagStyles: Record<string, string> = {
  new: 'bg-sage-100 text-sage-700',
  bestseller: 'bg-clay-100 text-clay-700',
  'fair-trade': 'bg-ink-100 text-ink-600',
  value: 'bg-sand-200 text-sand-800',
  handcrafted: 'bg-clay-100 text-clay-700',
};

export function ProductCard({ product }: { product: Product }) {
  const [locatorOpen, setLocatorOpen] = useState(false);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover animate-fade-up">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-50">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.tags.map((t) => (
            <span
              key={t}
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tagStyles[t] ?? 'bg-ink-100 text-ink-600'}`}
            >
              {t}
            </span>
          ))}
        </div>
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-ink-900 px-2 py-0.5 text-[11px] font-semibold text-white">
            {discount}% off
          </span>
        )}
        <div className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-ink-600 backdrop-blur-sm">
          {product.brand}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold leading-snug text-ink-900">
            {product.name}
          </h3>
        </div>

        <div className="mt-1.5 flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-ink-500">
            {product.rating.toFixed(1)} · {product.reviewCount} reviews
          </span>
        </div>

        <div className="mt-3 flex items-end gap-2">
          <span className="font-display text-xl font-semibold text-ink-900">
            {formatPrice(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-sm text-ink-400 line-through">{formatPrice(product.mrp)}</span>
          )}
          <span className="ml-auto inline-flex items-center gap-0.5 text-[11px] font-medium text-sage-600">
            <Star className="h-3 w-3 fill-sage-500 text-sage-500" />
            Verified price
          </span>
        </div>

        {/* Dimensions strip */}
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-ink-500">
          <div className="flex items-center gap-1.5">
            <Ruler className="h-3.5 w-3.5 text-ink-400" />
            <span className="truncate">{product.dimensions}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Box className="h-3.5 w-3.5 text-ink-400" />
            <span className="truncate">{product.material}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-ink-400" />
            <span className="truncate">{product.warranty}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-ink-400" />
            <span className="truncate">{product.delivery}</span>
          </div>
        </dl>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-sand-100 px-2 py-0.5 text-[11px] text-sand-700">{product.colorway}</span>
          <span className="rounded-md bg-sand-100 px-2 py-0.5 text-[11px] text-sand-700">{product.weight}</span>
        </div>

        {/* Store locator banner */}
        <div className="mt-4 pt-3 border-t border-ink-100">
          <button
            onClick={() => setLocatorOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-2 rounded-lg bg-clay-500 px-3 py-2.5 text-white transition hover:bg-clay-600"
            type="button"
          >
            <span className="inline-flex items-center gap-2 text-sm font-medium">
              <MapPin className="h-4 w-4" />
              Find a Store Holding Stock Near Me
            </span>
            <ChevronRight className={`h-4 w-4 transition ${locatorOpen ? 'rotate-90' : ''}`} />
          </button>
          <StoreLocator stores={product.stores} open={locatorOpen} />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            className="flex-1 rounded-lg bg-ink-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-ink-800"
            type="button"
          >
            Add to cart
          </button>
          <button
            className="rounded-lg border border-ink-200 px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-50"
            type="button"
            aria-label="Save to wishlist"
          >
            ♥
          </button>
        </div>
      </div>
    </article>
  );
}

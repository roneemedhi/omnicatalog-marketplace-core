import { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Package, ChevronDown, Check, X } from 'lucide-react';
import type { Store } from '@/data/catalog';

export function StoreLocator({
  stores,
  open,
}: {
  stores: Store[];
  open: boolean;
}) {
  const [showAll, setShowAll] = useState(false);
  const inStock = stores.filter((s) => s.stock > 0);
  const outStock = stores.filter((s) => s.stock === 0);
  const ordered = [...inStock, ...outStock];
  const visible = showAll ? ordered : ordered.slice(0, 3);

  return (
    <div
      className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
        open ? 'max-h-[700px] opacity-100' : 'max-h-0 opacity-0'
      }`}
    >
      <div className="mt-3 rounded-xl border border-clay-200 bg-gradient-to-br from-clay-50 to-sand-50 p-4 shadow-inset">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-clay-500 text-white">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-ink-900">
                Stores Holding Stock Near You
              </p>
              <p className="text-xs text-ink-500">
                {inStock.length} of {stores.length} locations currently in stock
              </p>
            </div>
          </div>
          <span className="hidden sm:block rounded-full bg-sage-100 px-2.5 py-1 text-xs font-medium text-sage-700">
            Live inventory
          </span>
        </div>

        <ul className="space-y-2.5">
          {visible.map((s) => {
            const has = s.stock > 0;
            return (
              <li
                key={s.name}
                className={`group rounded-lg border bg-white p-3 transition hover:shadow-card ${
                  has ? 'border-sage-200' : 'border-ink-100'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-semibold text-ink-900">{s.name}</p>
                      {has ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-sage-100 px-1.5 py-0.5 text-[10px] font-medium text-sage-700">
                          <Check className="h-2.5 w-2.5" /> In stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-ink-100 px-1.5 py-0.5 text-[10px] font-medium text-ink-500">
                          <X className="h-2.5 w-2.5" /> Out
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-ink-500">
                      {s.address}, {s.city} · {s.distanceKm} km away
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-500">
                      <span className="inline-flex items-center gap-1">
                        <Package className="h-3 w-3" /> {has ? `${s.stock} units` : 'Restocking soon'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {s.openToday}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" /> {s.phone}
                      </span>
                    </div>
                  </div>
                  <button
                    className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                      has
                        ? 'bg-clay-500 text-white hover:bg-clay-600'
                        : 'bg-ink-100 text-ink-400 hover:bg-ink-200'
                    }`}
                    type="button"
                  >
                    <Navigation className="mr-1 inline h-3 w-3" />
                    Directions
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        {ordered.length > 3 && (
          <button
            onClick={() => setShowAll((v) => !v)}
            className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg border border-clay-200 bg-white py-2 text-xs font-medium text-clay-700 transition hover:bg-clay-50"
            type="button"
          >
            {showAll ? 'Show fewer' : `View all ${ordered.length} locations`}
            <ChevronDown className={`h-3.5 w-3.5 transition ${showAll ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, SlidersHorizontal, Check } from "lucide-react";
import clsx from "clsx";
import { AMENITY_POOL } from "@/lib/amenities";

export type SortOption =
  | "recommended"
  | "price-asc"
  | "price-desc"
  | "rating-desc";

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  minRating: number;
  amenities: string[];
  sort: SortOption;
}

const RATING_OPTIONS = [
  { label: "Any rating", value: 0 },
  { label: "3+ stars", value: 3 },
  { label: "4+ stars", value: 4 },
  { label: "4.5+ stars", value: 4.5 },
];

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating: High to Low", value: "rating-desc" },
];

export const PRICE_FLOOR = 0;
export const PRICE_CEIL = 12000;

function useOutsideClose(onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);
  return ref;
}

export default function FiltersBar({
  filters,
  onChange,
  resultCount,
}: {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  resultCount: number;
}) {
  const [amenityOpen, setAmenityOpen] = useState(false);
  const amenityRef = useOutsideClose(() => setAmenityOpen(false));

  function toggleAmenity(key: string) {
    const has = filters.amenities.includes(key);
    onChange({
      ...filters,
      amenities: has
        ? filters.amenities.filter((a) => a !== key)
        : [...filters.amenities, key],
    });
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-ink-700 bg-ink-850 p-4 sm:p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-gold-300">
        <SlidersHorizontal size={16} />
        Filters &amp; Sorting
        <span className="ml-auto text-xs font-normal text-cream-dim">
          {resultCount} stays found
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Price range */}
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-wide text-cream-dim">
            Price / night: ₹{filters.minPrice.toLocaleString("en-IN")} – ₹
            {filters.maxPrice.toLocaleString("en-IN")}
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={PRICE_FLOOR}
              max={PRICE_CEIL}
              step={100}
              value={filters.minPrice}
              onChange={(e) => {
                const v = Math.min(Number(e.target.value), filters.maxPrice - 100);
                onChange({ ...filters, minPrice: Math.max(PRICE_FLOOR, v) });
              }}
              className="w-full accent-gold-500"
            />
            <input
              type="range"
              min={PRICE_FLOOR}
              max={PRICE_CEIL}
              step={100}
              value={filters.maxPrice}
              onChange={(e) => {
                const v = Math.max(Number(e.target.value), filters.minPrice + 100);
                onChange({ ...filters, maxPrice: Math.min(PRICE_CEIL, v) });
              }}
              className="w-full accent-gold-500"
            />
          </div>
        </div>

        {/* Rating */}
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-wide text-cream-dim">
            Star rating
          </label>
          <div className="flex flex-wrap gap-1.5">
            {RATING_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onChange({ ...filters, minRating: opt.value })}
                className={clsx(
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  filters.minRating === opt.value
                    ? "border-gold-500 bg-gold-500/15 text-gold-300"
                    : "border-ink-600 text-cream-dim hover:border-gold-500/40"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div ref={amenityRef} className="relative flex flex-col gap-2">
          <label className="text-xs uppercase tracking-wide text-cream-dim">
            Amenities
          </label>
          <button
            onClick={() => setAmenityOpen((o) => !o)}
            className="flex items-center justify-between rounded-xl border border-ink-600 bg-ink-900 px-3 py-2 text-sm text-cream-dim hover:border-gold-500/40"
          >
            {filters.amenities.length
              ? `${filters.amenities.length} selected`
              : "Any amenity"}
            <ChevronDown size={15} />
          </button>
          {amenityOpen && (
            <div className="absolute top-full z-30 mt-1 max-h-64 w-full min-w-[220px] overflow-auto rounded-xl border border-ink-600 bg-ink-900 p-2 shadow-xl">
              {AMENITY_POOL.map((a) => {
                const checked = filters.amenities.includes(a.key);
                return (
                  <button
                    key={a.key}
                    onClick={() => toggleAmenity(a.key)}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-cream-dim hover:bg-ink-800"
                  >
                    <span
                      className={clsx(
                        "flex h-4 w-4 items-center justify-center rounded border",
                        checked
                          ? "border-gold-500 bg-gold-500 text-ink-950"
                          : "border-ink-600"
                      )}
                    >
                      {checked && <Check size={11} strokeWidth={3} />}
                    </span>
                    <a.icon size={14} className="text-gold-500" />
                    {a.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Sort */}
        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-wide text-cream-dim">
            Sort by
          </label>
          <select
            value={filters.sort}
            onChange={(e) =>
              onChange({ ...filters, sort: e.target.value as SortOption })
            }
            className="rounded-xl border border-ink-600 bg-ink-900 px-3 py-2 text-sm text-cream-dim focus:border-gold-500/60 focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

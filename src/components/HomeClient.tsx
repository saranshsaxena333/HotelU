"use client";

import { useMemo, useState } from "react";
import { Hotel } from "@/lib/types";
import Hero from "./Hero";
import FeaturesSection from "./FeaturesSection";
import HotelCard from "./HotelCard";
import FiltersBar, { FilterState, PRICE_CEIL, PRICE_FLOOR } from "./FiltersBar";
import { getAmenitiesForHotel } from "@/lib/amenities";
import { SearchX } from "lucide-react";

const PAGE_SIZE = 12;

export default function HomeClient({ hotels }: { hotels: Hotel[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filters, setFilters] = useState<FilterState>({
    minPrice: PRICE_FLOOR,
    maxPrice: PRICE_CEIL,
    minRating: 0,
    amenities: [],
    sort: "recommended",
  });

  const featured = useMemo(
    () => [...hotels].sort((a, b) => b.rating - a.rating).slice(0, 6),
    [hotels]
  );

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    let list = hotels.filter((h) => {
      const matchesTerm =
        !term ||
        h.name.toLowerCase().includes(term) ||
        h.location.toLowerCase().includes(term);

      const price = parseFloat(h.price);
      const matchesPrice = price >= filters.minPrice && price <= filters.maxPrice;
      const matchesRating = h.rating >= filters.minRating;

      const matchesAmenities =
        filters.amenities.length === 0 ||
        (() => {
          const hotelAmenityKeys = getAmenitiesForHotel(h.id, h.rating).map(
            (a) => a.key
          );
          return filters.amenities.every((a) => hotelAmenityKeys.includes(a));
        })();

      return matchesTerm && matchesPrice && matchesRating && matchesAmenities;
    });

    switch (filters.sort) {
      case "price-asc":
        list = [...list].sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case "price-desc":
        list = [...list].sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case "rating-desc":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
    }

    return list;
  }, [hotels, searchTerm, filters]);

  const visible = filtered.slice(0, visibleCount);

  function handleSearch(query: string) {
    setSearchTerm(query);
    setVisibleCount(PAGE_SIZE);
  }

  function handleFilterChange(next: FilterState) {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      <Hero onSearch={handleSearch} />

      <section id="featured" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">
              Handpicked
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-cream sm:text-4xl">
              Featured Hotels
            </h2>
          </div>
          <p className="max-w-sm text-sm text-cream-dim">
            Our top-rated stays this season, chosen for exceptional comfort
            and standout reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </section>

      <FeaturesSection />

      <section id="explore" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">
            Explore all stays
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-cream sm:text-4xl">
            Find your match
          </h2>
        </div>

        <FiltersBar
          filters={filters}
          onChange={handleFilterChange}
          resultCount={filtered.length}
        />

        {visible.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-3 text-center text-cream-dim">
            <SearchX size={40} className="text-gold-600" />
            <p>No hotels match your filters. Try widening your search.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}

        {visibleCount < filtered.length && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="rounded-full border border-gold-500/50 bg-ink-850 px-8 py-3 text-sm font-semibold text-gold-300 transition-colors hover:bg-gold-500/10"
            >
              Load more stays
            </button>
          </div>
        )}
      </section>
    </>
  );
}

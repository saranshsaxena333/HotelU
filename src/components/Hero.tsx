"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, MapPin } from "lucide-react";

export default function Hero({
  onSearch,
}: {
  onSearch: (query: string) => void;
}) {
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch(query.trim());
    document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80"
        alt="Luxury hotel"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/70 to-ink-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,9,8,0.6)_100%)]" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-ink-950/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-300 backdrop-blur">
          Premium stays, curated for you
        </span>

        <h1 className="font-display text-4xl font-bold leading-tight text-cream sm:text-5xl md:text-6xl">
          Discover Your Next
          <span className="block text-gold-gradient">Unforgettable Stay</span>
        </h1>

        <p className="mt-5 max-w-xl text-balance text-base text-cream-dim sm:text-lg">
          Search hundreds of hand-picked hotels across the world&apos;s most
          desirable destinations — and book a stay that feels like you.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-gold-500/20 bg-ink-900/70 p-2.5 shadow-2xl shadow-black/50 backdrop-blur sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-2 rounded-xl bg-ink-850 px-4 py-3">
            <MapPin size={18} className="shrink-0 text-gold-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by destination or hotel name..."
              className="w-full bg-transparent text-sm text-cream placeholder:text-cream-dim/60 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02] active:scale-95"
          >
            <Search size={16} strokeWidth={2.5} />
            Search
          </button>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-cream-dim">
          <span>499+ curated hotels</span>
          <span className="h-1 w-1 rounded-full bg-gold-500/60" />
          <span>Global destinations</span>
          <span className="h-1 w-1 rounded-full bg-gold-500/60" />
          <span>Instant price breakdown</span>
        </div>
      </div>
    </section>
  );
}

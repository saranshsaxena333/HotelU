"use client";

import { useState } from "react";
import { MapPin, CalendarCheck } from "lucide-react";
import { Hotel } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { getAmenitiesForHotel } from "@/lib/amenities";
import StarRating from "./StarRating";
import Gallery from "./Gallery";
import BookingModal from "./BookingModal";

export default function HotelDetailClient({ hotel }: { hotel: Hotel }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const amenities = getAmenitiesForHotel(hotel.id, hotel.rating);

  const images = Array.from(new Set([hotel.thumbnail, ...hotel.photos]));

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <div className="mb-6 flex flex-col gap-2">
        <h1 className="font-display text-3xl font-bold text-cream sm:text-4xl">
          {hotel.name}
        </h1>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm text-cream-dim">
            <MapPin size={15} className="text-gold-500" />
            {hotel.location}
          </div>
          <div className="flex items-center gap-2">
            <StarRating rating={hotel.rating} size={16} />
            <span className="text-sm text-cream-dim">{hotel.rating.toFixed(1)} / 5</span>
          </div>
        </div>
      </div>

      <Gallery images={images} alt={hotel.name} />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-cream">
              About this hotel
            </h2>
            <p className="mt-3 leading-relaxed text-cream-dim">{hotel.description}</p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-cream">
              Amenities
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {amenities.map((a) => (
                <div
                  key={a.key}
                  className="flex items-center gap-2.5 rounded-xl border border-ink-700 bg-ink-850 px-3.5 py-3 text-sm text-cream-dim"
                >
                  <a.icon size={17} className="shrink-0 text-gold-400" />
                  {a.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 flex flex-col gap-4 rounded-2xl border border-gold-500/25 bg-ink-850 p-6 shadow-xl shadow-black/30">
            <div>
              <span className="text-xs uppercase tracking-wide text-cream-dim">
                Starting from
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-gold-gradient">
                  {formatPrice(hotel.price)}
                </span>
                <span className="text-sm text-cream-dim">/ night</span>
              </div>
            </div>

            <div className="gold-divider" />

            <p className="text-sm text-cream-dim">
              Pick your dates and party size to see an instant, transparent
              price breakdown before you commit.
            </p>

            <button
              onClick={() => setBookingOpen(true)}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02] active:scale-95"
            >
              <CalendarCheck size={17} />
              Book Now
            </button>
          </div>
        </aside>
      </div>

      {bookingOpen && (
        <BookingModal hotel={hotel} onClose={() => setBookingOpen(false)} />
      )}
    </div>
  );
}

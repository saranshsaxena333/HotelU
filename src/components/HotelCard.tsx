import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Hotel } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import StarRating from "./StarRating";

export default function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <Link
      href={`/hotels/${hotel.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-700 bg-ink-850 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-[0_20px_40px_-15px_rgba(201,162,74,0.35)]"
    >
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={hotel.thumbnail}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
        <div className="absolute right-3 top-3 rounded-full border border-gold-500/40 bg-ink-950/70 px-3 py-1 text-xs font-semibold text-gold-300 backdrop-blur">
          {formatPrice(hotel.price)}
          <span className="text-cream-dim"> / night</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight text-cream group-hover:text-gold-200">
            {hotel.name}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-cream-dim">
          <MapPin size={13} className="text-gold-500" />
          {hotel.location}
        </div>

        <div className="mt-1 flex items-center gap-2">
          <StarRating rating={hotel.rating} />
          <span className="text-xs text-cream-dim">{hotel.rating.toFixed(1)}</span>
        </div>

        <p className="mt-1 line-clamp-2 text-sm text-cream-dim/90">
          {hotel.description}
        </p>

        <div className="mt-auto pt-3">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-gold-400 transition-all group-hover:gap-2">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}

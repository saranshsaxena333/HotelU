import Link from "next/link";
import { Crown } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-5 py-32 text-center">
      <Crown className="h-10 w-10 text-gold-400" strokeWidth={1.5} />
      <h1 className="font-display text-3xl font-bold text-cream">
        This stay doesn&apos;t exist
      </h1>
      <p className="max-w-sm text-cream-dim">
        The hotel you&apos;re looking for may have been removed or the link
        is incorrect.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
      >
        Back to HotelU
      </Link>
    </div>
  );
}

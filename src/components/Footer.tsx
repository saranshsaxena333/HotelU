import { Crown } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-ink-700 bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-gold-400" strokeWidth={1.75} />
            <span className="font-display text-xl font-bold text-gold-gradient">HotelU</span>
          </div>
          <p className="max-w-md text-center text-sm text-cream-dim sm:text-right">
            Curated luxury stays, discovered and booked in minutes. A concept
            experience — no account, no signup, just the search.
          </p>
        </div>
        <div className="gold-divider my-6" />
        <p className="text-center text-xs text-ink-500">
          © {new Date().getFullYear()} HotelU. All hotel data is provided for
          demonstration purposes only.
        </p>
      </div>
    </footer>
  );
}

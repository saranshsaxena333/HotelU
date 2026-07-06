import { SlidersHorizontal, GalleryHorizontal, CalendarRange, ShieldCheck, Search, Sparkles } from "lucide-react";

const FEATURES = [
  {
    icon: Search,
    title: "Smart Search",
    description: "Find hotels instantly by destination or name, right from the hero banner.",
  },
  {
    icon: SlidersHorizontal,
    title: "Powerful Filters",
    description: "Narrow results by price range, star rating, and amenities — sorted your way.",
  },
  {
    icon: GalleryHorizontal,
    title: "Rich Galleries",
    description: "Explore every hotel through a clean, immersive photo gallery before you decide.",
  },
  {
    icon: CalendarRange,
    title: "Live Price Calculator",
    description: "Pick your dates and guests to see an instant, transparent total cost.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Details",
    description: "Clear descriptions, locations and amenities — no hidden surprises at checkout.",
  },
  {
    icon: Sparkles,
    title: "Premium Experience",
    description: "A refined, distraction-free interface designed for effortless browsing.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative border-y border-ink-700 bg-ink-900 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">
            Why HotelU
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-cream sm:text-4xl">
            Everything you need, <span className="text-gold-gradient">nothing you don&apos;t</span>
          </h2>
          <p className="mt-4 text-cream-dim">
            HotelU brings a premium hotel-shopping experience to the front end
            — fast search, meaningful filters, and a booking flow that feels
            complete.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-ink-700 bg-ink-850 p-6 transition-colors hover:border-gold-500/50"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 text-gold-400 transition-transform group-hover:scale-110">
                <f.icon size={20} strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-lg font-semibold text-cream">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-cream-dim">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

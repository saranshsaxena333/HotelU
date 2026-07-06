"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import clsx from "clsx";

export default function Gallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  function prev() {
    setActive((i) => (i - 1 + images.length) % images.length);
  }
  function next() {
    setActive((i) => (i + 1) % images.length);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-ink-700 sm:h-[460px]">
        <Image
          src={images[active]}
          alt={`${alt} photo ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 800px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent" />

        <button
          onClick={prev}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-gold-500/30 bg-ink-950/60 p-2 text-gold-300 backdrop-blur hover:bg-ink-950/90"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={next}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-gold-500/30 bg-ink-950/60 p-2 text-gold-300 backdrop-blur hover:bg-ink-950/90"
        >
          <ChevronRight size={18} />
        </button>

        <button
          onClick={() => setLightbox(true)}
          className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-ink-950/60 px-3 py-1.5 text-xs font-medium text-gold-300 backdrop-blur hover:bg-ink-950/90"
        >
          <Expand size={13} />
          View full
        </button>

        <div className="absolute bottom-3 right-3 rounded-full bg-ink-950/70 px-3 py-1 text-xs text-cream-dim backdrop-blur">
          {active + 1} / {images.length}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setActive(i)}
            className={clsx(
              "relative h-16 overflow-hidden rounded-lg border-2 transition-colors sm:h-20",
              active === i ? "border-gold-500" : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            <Image src={src} alt={`${alt} thumbnail ${i + 1}`} fill sizes="120px" className="object-cover" />
          </button>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/95 p-4 backdrop-blur">
          <button
            onClick={() => setLightbox(false)}
            className="absolute right-5 top-5 rounded-full border border-gold-500/30 p-2 text-gold-300 hover:bg-ink-900"
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <button
            onClick={prev}
            className="absolute left-4 rounded-full border border-gold-500/30 p-2 text-gold-300 hover:bg-ink-900 sm:left-8"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="relative h-[70vh] w-full max-w-4xl">
            <Image src={images[active]} alt={`${alt} full photo ${active + 1}`} fill sizes="90vw" className="object-contain" />
          </div>
          <button
            onClick={next}
            className="absolute right-4 rounded-full border border-gold-500/30 p-2 text-gold-300 hover:bg-ink-900 sm:right-8"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}

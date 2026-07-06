"use client";

import Link from "next/link";
import { useState } from "react";
import { Crown, Menu, X } from "lucide-react";

const LINKS = [
  { href: "/#featured", label: "Featured" },
  { href: "/#explore", label: "Explore" },
  { href: "/#features", label: "Why HotelU" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-700/80 bg-ink-950/85 backdrop-blur supports-[backdrop-filter]:bg-ink-950/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <Crown className="h-6 w-6 text-gold-400 transition-transform group-hover:scale-110" strokeWidth={1.75} />
          <span className="font-display text-2xl font-bold tracking-wide text-gold-gradient">
            HotelU
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream-dim transition-colors hover:text-gold-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="rounded-md p-2 text-gold-300 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink-700 bg-ink-950 px-5 py-3 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-sm font-medium text-cream-dim hover:bg-ink-800 hover:text-gold-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

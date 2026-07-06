# HotelU

HotelU is a premium, black-and-gold themed hotel discovery experience built with Next.js (App Router) and TypeScript. It integrates the [Demo Hotels API](https://demohotelsapi.pythonanywhere.com/) to let visitors search, filter, and simulate booking a stay — no signup or login required.

## Features

- **Landing / Search Page** — hero banner with destination/name search, a featured hotels grid, and interactive filters (price range, star rating, amenities) with sorting (price, rating).
- **Hotel Detail Page** — dynamic route per hotel (`/hotels/[id]`) with an image gallery/lightbox, full description, location, and amenity icons.
- **Booking Simulation** — a modal with check-in/check-out date pickers, an adults/children guest counter, and a live-calculated price breakdown (nightly rate × nights + taxes).

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Server Components)
- TypeScript
- Tailwind CSS v4
- [lucide-react](https://lucide.dev/) for icons
- [react-datepicker](https://reactdatepicker.com/) for date selection

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/
    page.tsx              # Landing page (server component, fetches /hotels/)
    hotels/[id]/page.tsx  # Hotel detail page
    layout.tsx, globals.css
  components/              # UI components (client + server)
  lib/
    api.ts                # Fetch helpers for the Demo Hotels API
    types.ts               # Shared TypeScript types
    amenities.ts           # Deterministic amenity generator (API has no amenities field)
    format.ts               # Price + date formatting helpers
```

## Notes

- The Demo Hotels API does not return an `amenities` field, so amenities shown per hotel are deterministically derived from the hotel's id/rating (same hotel always shows the same amenities).
- Booking is a frontend simulation only — no payment or backend persistence occurs.

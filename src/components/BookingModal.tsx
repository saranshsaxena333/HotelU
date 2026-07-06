"use client";

import { useMemo, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { X, Minus, Plus, Users, CalendarDays, CheckCircle2 } from "lucide-react";
import { Hotel } from "@/lib/types";
import { formatPrice, nightsBetween } from "@/lib/format";

export default function BookingModal({
  hotel,
  onClose,
}: {
  hotel: Hotel;
  onClose: () => void;
}) {
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  const nightlyRate = parseFloat(hotel.price);
  const nights = nightsBetween(checkIn, checkOut);
  const subtotal = nights * nightlyRate;
  const taxesAndFees = subtotal * 0.12;
  const total = subtotal + taxesAndFees;

  const canBook = nights > 0 && adults > 0;

  const guestSummary = useMemo(() => {
    const parts = [`${adults} adult${adults !== 1 ? "s" : ""}`];
    if (children > 0) parts.push(`${children} child${children !== 1 ? "ren" : ""}`);
    return parts.join(", ");
  }, [adults, children]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-gold-500/20 bg-ink-900 shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-ink-700 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-cream">
              {confirmed ? "Booking Confirmed" : "Reserve Your Stay"}
            </h2>
            <p className="text-xs text-cream-dim">{hotel.name}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close booking modal"
            className="rounded-full p-2 text-cream-dim hover:bg-ink-800 hover:text-gold-300"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmed ? (
            <div className="flex flex-col items-center gap-4 py-6 text-center">
              <CheckCircle2 size={56} className="text-gold-400" />
              <h3 className="font-display text-xl font-semibold text-cream">
                You&apos;re all set!
              </h3>
              <p className="max-w-xs text-sm text-cream-dim">
                Your simulated reservation at {hotel.name} for {nights} night
                {nights !== 1 ? "s" : ""} ({guestSummary}) has been recorded.
              </p>
              <div className="w-full rounded-xl border border-ink-700 bg-ink-850 p-4 text-left text-sm">
                <div className="flex justify-between py-1 text-cream-dim">
                  <span>Check-in</span>
                  <span className="text-cream">{checkIn?.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between py-1 text-cream-dim">
                  <span>Check-out</span>
                  <span className="text-cream">{checkOut?.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between py-1 font-semibold text-gold-300">
                  <span>Total paid</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.01]"
              >
                Done
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-cream-dim">
                    <CalendarDays size={13} className="text-gold-500" />
                    Check-in
                  </label>
                  <DatePicker
                    selected={checkIn}
                    onChange={(date: Date | null) => {
                      setCheckIn(date);
                      if (checkOut && date && date >= checkOut) setCheckOut(null);
                    }}
                    selectsStart
                    startDate={checkIn}
                    endDate={checkOut}
                    minDate={new Date()}
                    placeholderText="Select date"
                    className="w-full rounded-xl border border-ink-600 bg-ink-850 px-3 py-2.5 text-sm text-cream focus:border-gold-500/60 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-cream-dim">
                    <CalendarDays size={13} className="text-gold-500" />
                    Check-out
                  </label>
                  <DatePicker
                    selected={checkOut}
                    onChange={(date: Date | null) => setCheckOut(date)}
                    selectsEnd
                    startDate={checkIn}
                    endDate={checkOut}
                    minDate={checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()}
                    placeholderText="Select date"
                    className="w-full rounded-xl border border-ink-600 bg-ink-850 px-3 py-2.5 text-sm text-cream focus:border-gold-500/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-cream-dim">
                  <Users size={13} className="text-gold-500" />
                  Guests
                </label>
                <div className="flex items-center justify-between rounded-xl border border-ink-600 bg-ink-850 px-4 py-3">
                  <div>
                    <p className="text-sm text-cream">Adults</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setAdults((a) => Math.max(1, a - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-ink-600 text-cream-dim hover:border-gold-500/60 hover:text-gold-300"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-4 text-center text-sm text-cream">{adults}</span>
                    <button
                      onClick={() => setAdults((a) => Math.min(10, a + 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-ink-600 text-cream-dim hover:border-gold-500/60 hover:text-gold-300"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-ink-600 bg-ink-850 px-4 py-3">
                  <p className="text-sm text-cream">Children</p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setChildren((c) => Math.max(0, c - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-ink-600 text-cream-dim hover:border-gold-500/60 hover:text-gold-300"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-4 text-center text-sm text-cream">{children}</span>
                    <button
                      onClick={() => setChildren((c) => Math.min(10, c + 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-ink-600 text-cream-dim hover:border-gold-500/60 hover:text-gold-300"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-ink-700 bg-ink-850 p-4 text-sm">
                <div className="flex justify-between py-1 text-cream-dim">
                  <span>
                    {formatPrice(nightlyRate)} x {nights || 0} night
                    {nights !== 1 ? "s" : ""}
                  </span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between py-1 text-cream-dim">
                  <span>Taxes &amp; fees (12%)</span>
                  <span>{formatPrice(taxesAndFees)}</span>
                </div>
                <div className="gold-divider my-2" />
                <div className="flex justify-between py-1 text-base font-semibold text-gold-300">
                  <span>Total</span>
                  <span>{formatPrice(total || 0)}</span>
                </div>
              </div>

              <button
                disabled={!canBook}
                onClick={() => setConfirmed(true)}
                className="w-full rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 py-3.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
              >
                {canBook ? "Confirm Booking" : "Select check-in & check-out dates"}
              </button>
              <p className="text-center text-[11px] text-ink-500">
                This is a simulated booking flow — no payment is processed.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

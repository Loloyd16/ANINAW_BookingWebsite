import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Inbox,
  MapPin,
  Radio,
} from 'lucide-react';
import { formatPHP, useBooking } from '../context/BookingContext';

export const BookingConfirmedPage: React.FC = () => {
  const { latestOrder } = useBooking();

  if (!latestOrder) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center text-white">
        <p className="font-sans text-xl font-semibold">
          No Recent Booking Found
        </p>
        <Link
          to="/book/services"
          className="mt-5 inline-block rounded-xl bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]"
        >
          Start Session Builder
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 text-white">
      <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#18181B] p-6 shadow-card sm:p-9">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#D4AF37]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <span className="mt-4 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Booking Reference • {latestOrder.referenceId}
            </span>
            <h1 className="mt-3 font-sans text-3xl font-semibold text-white">
              Production Confirmed &amp; Dispatched
            </h1>
            <p className="mt-2 max-w-lg text-sm text-[#A1A1AA]">
              Each assigned photographer and videographer has received their
              dedicated role segment, call-sheet parameters, and add-on brief.
            </p>
          </div>

          {/* Event Summary Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#121212] px-5 py-4 text-xs">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                Event
              </span>
              <span className="font-semibold text-white">
                {latestOrder.eventDetails.eventType}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
              <Calendar className="h-4 w-4 text-[#D4AF37]" />
              {latestOrder.eventDetails.eventDate}
            </div>
            <div className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
              <MapPin className="h-4 w-4 text-[#C0C0C0]" />
              {latestOrder.eventDetails.venue}
            </div>
            <div className="text-right">
              <span className="block text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                Grand Total Paid
              </span>
              <span className="font-sans text-base font-semibold tabular-nums text-[#D4AF37]">
                {formatPHP(latestOrder.grandTotal)}
              </span>
            </div>
          </div>

          {/* Live Dispatch Status per Assigned Talent */}
          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Live Talent Dispatch Status
            </h2>
            <div className="mt-3 space-y-3">
              {latestOrder.segments.map((seg) => (
                <div
                  key={seg.slotId}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#121212] p-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                      {seg.role}
                    </span>
                    <p className="font-sans text-base font-semibold text-white">
                      {seg.creator.name}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      {seg.addOns.length > 0
                        ? `Add-ons: ${seg.addOns.map((a) => a.name).join(', ')}`
                        : 'Standard role package'}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                      <Radio className="h-3 w-3" />
                      {seg.dispatchStatus}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#D4D4D8]">
                      Segment Value: {formatPHP(seg.slotTotal)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Demo Switcher CTA to Creator Order View */}
          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/book/services"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#121212] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#D4D4D8] hover:text-white"
            >
              Build Another Session
            </Link>

            <Link
              to="/creator-orders"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] shadow-gold transition-colors hover:bg-[#E5C158]"
            >
              <Inbox className="h-4 w-4" />
              <span>Preview Creator Order View (Demo)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

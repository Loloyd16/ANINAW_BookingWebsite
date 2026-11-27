import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Inbox,
  MapPin,
  Wallet,
} from 'lucide-react';
import { formatPHP, useBooking } from '../context/BookingContext';

export const CreatorOrdersPage: React.FC = () => {
  const { confirmedOrders, acceptSegmentOrder } = useBooking();

  // Flatten all dispatched segments across orders so user can switch between any creator
  const allSegments = useMemo(() => {
    return confirmedOrders.flatMap((order) =>
      order.segments.map((seg) => ({
        order,
        segment: seg,
      }))
    );
  }, [confirmedOrders]);

  const uniqueCreators = useMemo(() => {
    const map = new Map<string, string>();
    allSegments.forEach(({ segment }) => {
      map.set(segment.creator.id, segment.creator.name);
    });
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [allSegments]);

  const [selectedCreatorId, setSelectedCreatorId] = useState<string>(
    uniqueCreators[0]?.id ?? ''
  );

  const creatorSegments = allSegments.filter(
    ({ segment }) => segment.creator.id === selectedCreatorId
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 text-white">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Demo Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/35 bg-[#18181B] p-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              <Inbox className="h-4 w-4" />
              Toggleable Demo View • Talent Order Inbox
            </div>
            <h1 className="mt-1 font-sans text-2xl font-semibold text-white">
              How Assigned Creatives Receive Their Order Segment
            </h1>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Switch between creators below to inspect the exact brief, role,
              add-ons, and net payout dispatched to each individual studio or
              freelancer.
            </p>
          </div>
          <Link
            to="/book/services"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#D4D4D8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Client Builder
          </Link>
        </div>

        {/* Creator Switcher Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {uniqueCreators.map((c) => {
            const active = c.id === selectedCreatorId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCreatorId(c.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]'
                    : 'border-white/15 bg-[#18181B] text-[#D4D4D8] hover:border-[#D4AF37]/50'
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Dispatched Order Segments for Selected Creator */}
        <div className="mt-6 space-y-5">
          {creatorSegments.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#18181B] p-12 text-center">
              <p className="font-sans text-lg font-semibold text-white">
                No dispatched orders for this creator yet.
              </p>
            </div>
          ) : (
            creatorSegments.map(({ order, segment }) => (
              <div
                key={`${order.referenceId}-${segment.slotId}`}
                className="rounded-2xl border border-white/10 bg-[#18181B] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                        {order.referenceId}
                      </span>
                      <span className="text-xs text-[#A1A1AA]">
                        Dispatched {order.createdAt}
                      </span>
                    </div>
                    <h2 className="mt-2 font-sans text-xl font-semibold text-white">
                      Assigned Role: {segment.role}
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A1A1AA]">
                      <span className="font-semibold text-[#D4D4D8]">
                        {order.eventDetails.eventType}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                        {order.eventDetails.eventDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#C0C0C0]" />
                        {order.eventDetails.venue}
                      </span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121212] px-3 py-1 text-[11px] font-semibold text-[#D4D4D8]">
                      <BadgeCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {segment.dispatchStatus}
                    </span>
                    <div className="mt-2">
                      <span className="block text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Net Talent Payout
                      </span>
                      <span className="font-sans text-2xl font-semibold tabular-nums text-[#D4AF37]">
                        {formatPHP(segment.slotTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Segment Breakdown */}
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-[#121212] p-4 text-xs">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Base Session Scope
                    </span>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-semibold text-white">
                        {segment.role}
                      </span>
                      <span className="font-semibold tabular-nums text-white">
                        {formatPHP(segment.baseRate)}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#121212] p-4 text-xs">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Client-Selected Add-Ons for Your Slot
                    </span>
                    {segment.addOns.length === 0 ? (
                      <p className="mt-2 text-[#A1A1AA]">
                        No extra add-ons requested.
                      </p>
                    ) : (
                      <ul className="mt-2 space-y-1.5">
                        {segment.addOns.map((a) => (
                          <li
                            key={a.id}
                            className="flex items-center justify-between"
                          >
                            <span className="text-white">{a.name}</span>
                            <span className="font-semibold tabular-nums text-[#D4AF37]">
                              +{formatPHP(a.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Talent Action */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                    <Wallet className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Platform fees &amp; logistics are billed separately to the
                    client; your full rate is protected.
                  </span>

                  {segment.dispatchStatus === 'Accepted by Talent' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Order Accepted
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        acceptSegmentOrder(order.referenceId, segment.slotId)
                      }
                      className="rounded-xl bg-[#D4AF37] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#E5C158]"
                    >
                      Accept Order Segment
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

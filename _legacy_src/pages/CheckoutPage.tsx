import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  MapPin,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { BookingStepper } from '../components/BookingStepper';
import { ADD_ONS_CATALOG, mockCreators } from '../data/mockCreators';
import { formatPHP, useBooking } from '../context/BookingContext';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    eventDetails,
    selectedServices,
    totals,
    platformFeeRate,
    confirmAndDispatchBooking,
  } = useBooking();

  const allAssigned =
    selectedServices.length > 0 &&
    selectedServices.every((s) => Boolean(s.assignedCreatorId));

  const handleConfirm = () => {
    if (!allAssigned) return;
    confirmAndDispatchBooking();
    navigate('/booking-confirmed');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 text-white">
      <BookingStepper currentStep={4} />

      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/15 bg-[#18181B] p-6 shadow-card sm:p-8">
          {/* Invoice Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                <Receipt className="h-4 w-4" />
                Itemized Production Invoice
              </div>
              <h1 className="mt-1.5 font-sans text-2xl font-semibold text-white sm:text-3xl">
                Booking &amp; Checkout Summary
              </h1>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#121212] px-4 py-2.5 text-xs">
              <span className="block font-semibold text-white">
                {eventDetails.eventType}
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1.5 text-[#A1A1AA]">
                <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                {eventDetails.eventDate}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 text-[#C0C0C0]" />
                {eventDetails.venue}
              </span>
            </div>
          </div>

          {/* 1. Assigned Creatives & Base Session Rates */}
          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              1. Assigned Creatives &amp; Base Session Rates
            </h2>
            <div className="mt-3 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#121212]">
              {selectedServices.map((slot, idx) => {
                const creator = mockCreators.find(
                  (c) => c.id === slot.assignedCreatorId
                );
                const baseRate = creator?.roleRates[slot.role] ?? 0;

                return (
                  <div
                    key={slot.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-sm"
                  >
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                        Slot {idx + 1} • {slot.role}
                      </span>
                      <span className="font-semibold text-white">
                        {creator ? creator.name : 'Unassigned'}
                      </span>
                      {creator && (
                        <span className="ml-2 text-xs text-[#A1A1AA]">
                          ({creator.tier})
                        </span>
                      )}
                    </div>
                    <span className="font-sans text-base font-semibold tabular-nums text-white">
                      {formatPHP(baseRate)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Selected Add-Ons */}
          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              2. Selected Add-Ons
            </h2>
            <div className="mt-3 rounded-xl border border-white/10 bg-[#121212]">
              {totals.addOnsTotal === 0 ? (
                <p className="px-4 py-3.5 text-xs text-[#A1A1AA]">
                  No optional add-ons selected.
                </p>
              ) : (
                <div className="divide-y divide-white/10">
                  {selectedServices.flatMap((slot) =>
                    slot.selectedAddOnIds.map((addOnId) => {
                      const addon = ADD_ONS_CATALOG.find(
                        (a) => a.id === addOnId
                      );
                      if (!addon) return null;
                      return (
                        <div
                          key={`${slot.id}-${addon.id}`}
                          className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                        >
                          <div>
                            <span className="font-semibold text-white">
                              {addon.name}
                            </span>
                            <span className="block text-[#A1A1AA]">
                              Applied to: {slot.role}
                            </span>
                          </div>
                          <span className="font-semibold tabular-nums text-white">
                            {formatPHP(addon.price)}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 3. Platform & Operational Fees */}
          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              3. Platform &amp; Operational Fees (Transparent Breakdown)
            </h2>
            <div className="mt-3 space-y-2.5 rounded-xl border border-white/10 bg-[#121212] p-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#D4D4D8]">
                  Session Subtotal (Creatives + Add-Ons)
                </span>
                <span className="font-semibold tabular-nums text-white">
                  {formatPHP(totals.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A1A1AA]">
                  Platform Service Fee ({Math.round(platformFeeRate * 100)}% —
                  Escrow, Dispatch &amp; Contract Protection)
                </span>
                <span className="tabular-nums text-[#D4D4D8]">
                  {formatPHP(totals.platformFee)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A1A1AA]">
                  Operational &amp; Logistics Expense (Multi-Crew Coordination
                  &amp; Transport)
                </span>
                <span className="tabular-nums text-[#D4D4D8]">
                  {formatPHP(totals.operationalExpense)}
                </span>
              </div>
            </div>
          </div>

          {/* 4. Grand Total */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-5">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                4. Grand Total (All-Inclusive)
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-xs text-[#D4D4D8]">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                Protected by ANINAW Escrow until final file delivery
              </span>
            </div>
            <span className="font-sans text-3xl font-semibold tabular-nums text-[#D4AF37]">
              {formatPHP(totals.grandTotal)}
            </span>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => navigate('/book/addons')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#D4D4D8] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Add-Ons
            </button>

            <button
              type="button"
              disabled={!allAssigned}
              onClick={handleConfirm}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] shadow-gold transition-colors hover:bg-[#E5C158] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCircle2 className="h-4 w-4" />
              Confirm &amp; Dispatch Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

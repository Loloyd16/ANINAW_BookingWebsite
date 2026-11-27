import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Plus, Sparkles } from 'lucide-react';
import { BookingStepper } from '../components/BookingStepper';
import { ADD_ONS_CATALOG, mockCreators } from '../data/mockCreators';
import { formatPHP, useBooking } from '../context/BookingContext';

export const AddOnsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    eventDetails,
    selectedServices,
    toggleAddOnForSlot,
    totals,
    platformFeeRate,
  } = useBooking();

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 text-white">
      <BookingStepper currentStep={3} />

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Per-Slot Add-Ons */}
          <div className="space-y-6 lg:col-span-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Service-Specific Enhancements
              </span>
              <h1 className="mt-1 font-sans text-2xl font-semibold text-white sm:text-3xl">
                Customize Add-Ons per Session
              </h1>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Optional upgrades tailored to each assigned creative role.
              </p>
            </div>

            {selectedServices.map((slot, idx) => {
              const creator = mockCreators.find(
                (c) => c.id === slot.assignedCreatorId
              );
              const eligibleAddOns = ADD_ONS_CATALOG.filter((a) =>
                a.applicableRoles.includes(slot.role)
              );

              return (
                <section
                  key={slot.id}
                  className="rounded-2xl border border-white/10 bg-[#18181B] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                        Slot {idx + 1} • {slot.role}
                      </span>
                      <h2 className="mt-0.5 font-sans text-lg font-semibold text-white">
                        {creator ? creator.name : 'Unassigned Talent'}
                      </h2>
                    </div>
                    {creator && (
                      <span className="font-sans text-sm font-semibold tabular-nums text-[#D4D4D8]">
                        Base: {formatPHP(creator.roleRates[slot.role] ?? 0)}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {eligibleAddOns.map((addon) => {
                      const active = slot.selectedAddOnIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddOnForSlot(slot.id, addon.id)}
                          className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                              : 'border-white/10 bg-[#121212] hover:border-white/25'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-sans text-sm font-semibold text-white">
                                {addon.name}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                              {addon.description}
                            </p>
                            <span className="mt-2 inline-block text-xs font-semibold tabular-nums text-[#D4AF37]">
                              +{formatPHP(addon.price)}{' '}
                              <span className="font-normal text-[#A1A1AA]">
                                ({addon.unitLabel})
                              </span>
                            </span>
                          </div>

                          <div
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]'
                                : 'border-white/20 bg-[#18181B] text-[#A1A1AA]'
                            }`}
                          >
                            {active ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Plus className="h-3.5 w-3.5" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            <button
              type="button"
              onClick={() => navigate('/book/select-talent')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#18181B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#D4D4D8] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Talent Selection
            </button>
          </div>

          {/* Right: Sticky Real-Time Subtotal Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#D4AF37]/30 bg-[#18181B] p-6 shadow-card">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                <Sparkles className="h-4 w-4" />
                Live Production Estimate
              </div>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                {eventDetails.eventType} • {eventDetails.eventDate}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#A1A1AA]">
                    Base Session Rates ({selectedServices.length} slots)
                  </span>
                  <span className="font-semibold tabular-nums text-white">
                    {formatPHP(totals.baseServicesTotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A1A1AA]">Selected Add-Ons</span>
                  <span className="font-semibold tabular-nums text-white">
                    {formatPHP(totals.addOnsTotal)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2.5">
                  <span className="font-semibold text-[#D4D4D8]">
                    Session Subtotal
                  </span>
                  <span className="font-semibold tabular-nums text-white">
                    {formatPHP(totals.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A1A1AA]">
                    Platform Service Fee ({Math.round(platformFeeRate * 100)}%)
                  </span>
                  <span className="tabular-nums text-[#D4D4D8]">
                    {formatPHP(totals.platformFee)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A1A1AA]">
                    Operational &amp; Logistics Expense
                  </span>
                  <span className="tabular-nums text-[#D4D4D8]">
                    {formatPHP(totals.operationalExpense)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-white">
                  Estimated Total
                </span>
                <span className="font-sans text-2xl font-semibold tabular-nums text-[#D4AF37]">
                  {formatPHP(totals.grandTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate('/book/checkout')}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] shadow-gold transition-colors hover:bg-[#E5C158]"
              >
                <span>Review Checkout Summary</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

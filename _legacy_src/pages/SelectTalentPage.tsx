import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Camera,
  Check,
  Eye,
  Star,
} from 'lucide-react';
import { BookingStepper } from '../components/BookingStepper';
import { CredentialModal } from '../components/CredentialModal';
import { mockCreators } from '../data/mockCreators';
import { formatPHP, useBooking } from '../context/BookingContext';
import type { Creator } from '../types';

export const SelectTalentPage: React.FC = () => {
  const navigate = useNavigate();
  const { eventDetails, selectedServices, assignCreatorToSlot } = useBooking();

  const [activeSlotIdx, setActiveSlotIdx] = useState(0);
  const [inspectCreator, setInspectCreator] = useState<Creator | null>(null);

  const activeSlot = selectedServices[activeSlotIdx];

  // Automatic Date & Capability Filtering
  const eligibleCreators = useMemo(() => {
    if (!activeSlot) return [];
    return mockCreators
      .filter((creator) => {
        const supportsRole =
          typeof creator.roleRates[activeSlot.role] === 'number';
        const isAvailableOnDate = !creator.unavailableDates.includes(
          eventDetails.eventDate
        );
        return supportsRole && isAvailableOnDate;
      })
      .sort((a, b) => b.rating - a.rating);
  }, [activeSlot, eventDetails.eventDate]);

  const allSlotsAssigned =
    selectedServices.length > 0 &&
    selectedServices.every((s) => Boolean(s.assignedCreatorId));

  const handleAssign = (creatorId: string) => {
    if (!activeSlot) return;
    assignCreatorToSlot(activeSlot.id, creatorId);

    // Smoothly advance to the next unassigned slot if one exists
    const nextUnassigned = selectedServices.findIndex(
      (s, idx) => idx !== activeSlotIdx && !s.assignedCreatorId
    );
    if (nextUnassigned !== -1) {
      setActiveSlotIdx(nextUnassigned);
    }
  };

  if (!activeSlot) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white">
        <BookingStepper currentStep={2} />
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <p className="font-sans text-xl font-semibold">
            No Session Slots Initialized
          </p>
          <button
            type="button"
            onClick={() => navigate('/book/services')}
            className="mt-5 rounded-xl bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]"
          >
            Go to Step 1: Select Services
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-24 text-white">
      <BookingStepper currentStep={2} />

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Top Session Slot Tabs (Mix-and-Match Stepper) */}
        <div className="rounded-2xl border border-white/10 bg-[#18181B] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Mix-and-Match Talent Assignment
              </span>
              <h1 className="mt-1 font-sans text-xl font-semibold text-white sm:text-2xl">
                Assign Specialists for {eventDetails.eventDate}
              </h1>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <CalendarCheck className="h-3.5 w-3.5" />
              Filtered for {eventDetails.eventDate} availability
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            {selectedServices.map((slot, idx) => {
              const isCurrent = idx === activeSlotIdx;
              const assignedCreator = mockCreators.find(
                (c) => c.id === slot.assignedCreatorId
              );
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setActiveSlotIdx(idx)}
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-left transition-all ${
                    isCurrent
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-white'
                      : assignedCreator
                      ? 'border-emerald-400/35 bg-[#121212] text-white hover:border-[#D4AF37]/50'
                      : 'border-white/10 bg-[#121212] text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold ${
                      assignedCreator
                        ? 'bg-emerald-400 text-[#0A0A0A]'
                        : isCurrent
                        ? 'bg-[#D4AF37] text-[#0A0A0A]'
                        : 'bg-white/10 text-[#A1A1AA]'
                    }`}
                  >
                    {assignedCreator ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Slot {idx + 1}
                    </span>
                    <span className="block text-xs font-semibold">
                      {slot.role}
                    </span>
                    {assignedCreator && (
                      <span className="block text-[11px] text-[#D4AF37]">
                        {assignedCreator.name}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Eligible Creators Grid */}
        <div className="mt-7 flex items-center justify-between">
          <p className="text-sm text-[#A1A1AA]">
            Showing{' '}
            <span className="font-semibold tabular-nums text-white">
              {eligibleCreators.length}
            </span>{' '}
            verified creatives equipped for{' '}
            <span className="font-semibold text-[#D4AF37]">
              {activeSlot.role}
            </span>
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {eligibleCreators.map((creator) => {
            const roleRate = creator.roleRates[activeSlot.role] ?? 0;
            const isAssigned = activeSlot.assignedCreatorId === creator.id;

            return (
              <article
                key={creator.id}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-[#18181B] transition-all ${
                  isAssigned
                    ? 'border-[#D4AF37] shadow-gold'
                    : 'border-white/10 hover:border-[#D4AF37]/45'
                }`}
              >
                {/* Portfolio Thumbnails */}
                <div className="grid grid-cols-3 gap-0.5 bg-[#0A0A0A]">
                  {creator.portfolio.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="aspect-[4/3] overflow-hidden bg-[#121212]"
                    >
                      <img
                        src={item.url}
                        alt={item.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          creator.tier === 'Gold Verified'
                            ? 'border-[#D4AF37]/45 bg-[#D4AF37]/15 text-[#D4AF37]'
                            : 'border-[#C0C0C0]/40 bg-white/10 text-[#C0C0C0]'
                        }`}
                      >
                        <BadgeCheck className="h-3 w-3" />
                        {creator.tier}
                      </span>
                      <h2 className="mt-2 font-sans text-lg font-semibold text-white">
                        {creator.name}
                      </h2>
                      <p className="text-xs text-[#A1A1AA]">
                        {creator.entityType} • {creator.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#121212] px-2 py-1 text-xs font-semibold tabular-nums text-white">
                      <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                      {creator.rating.toFixed(2)}
                    </div>
                  </div>

                  {/* Credentials Summary */}
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#121212] p-3 text-xs">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Experience
                      </span>
                      <span className="font-semibold tabular-nums text-white">
                        {creator.yearsExperience} yrs •{' '}
                        {creator.completedEvents} events
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Role Rate
                      </span>
                      <span className="font-sans text-base font-semibold tabular-nums text-[#D4AF37]">
                        {formatPHP(roleRate)}
                      </span>
                    </div>
                  </div>

                  {/* Key Equipment */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {creator.equipment.slice(0, 2).map((gear) => (
                      <span
                        key={gear}
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#121212] px-2 py-1 text-[11px] text-[#D4D4D8]"
                      >
                        <Camera className="h-3 w-3 text-[#D4AF37]" />
                        {gear}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => handleAssign(creator.id)}
                      className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                        isAssigned
                          ? 'bg-emerald-400 text-[#0A0A0A]'
                          : 'bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#E5C158]'
                      }`}
                    >
                      {isAssigned ? 'Assigned ✓' : 'Assign to Slot'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectCreator(creator)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#121212] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#D4D4D8] transition-colors hover:border-[#D4AF37]/50 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Credentials
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Navigation Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => navigate('/book/services')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#18181B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#D4D4D8] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </button>

          <button
            type="button"
            disabled={!allSlotsAssigned}
            onClick={() => navigate('/book/addons')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] shadow-gold transition-colors hover:bg-[#E5C158] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>
              {allSlotsAssigned
                ? 'Proceed to Add-Ons Customization'
                : 'Assign All Slots to Continue'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <CredentialModal
        creator={inspectCreator}
        activeRole={activeSlot.role}
        isAssigned={activeSlot.assignedCreatorId === inspectCreator?.id}
        onAssign={handleAssign}
        onClose={() => setInspectCreator(null)}
      />
    </div>
  );
};

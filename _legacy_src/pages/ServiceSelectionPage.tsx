import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { BookingStepper } from '../components/BookingStepper';
import { SERVICE_CATALOG } from '../data/mockCreators';
import { formatPHP, useBooking } from '../context/BookingContext';
import type { EventType, SessionRoleType } from '../types';

const EVENT_TYPES: EventType[] = [
  'Wedding',
  'Debut',
  'Corporate Gala',
  'Concert / Event',
  'Brand Shoot',
];

export const ServiceSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    eventDetails,
    setEventDetails,
    selectedServices,
    initializeSessionSlots,
  } = useBooking();

  const [chosenRoles, setChosenRoles] = useState<SessionRoleType[]>(
    selectedServices.map((s) => s.role)
  );

  const toggleRole = (role: SessionRoleType) => {
    setChosenRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (chosenRoles.length === 0) return;
    initializeSessionSlots(chosenRoles);
    navigate('/book/select-talent');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 text-white">
      <BookingStepper currentStep={1} />

      <form
        onSubmit={handleProceed}
        className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Event Setup + Multi-Service Selection */}
          <div className="space-y-8 lg:col-span-8">
            {/* Event & Date Setup */}
            <section className="rounded-2xl border border-white/10 bg-[#18181B] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                <Sparkles className="h-4 w-4" />
                1. Event &amp; Date Parameters
              </div>
              <h1 className="mt-1.5 font-sans text-2xl font-semibold text-white">
                Set Your Production Details
              </h1>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Event Type
                  </label>
                  <select
                    value={eventDetails.eventType}
                    onChange={(e) =>
                      setEventDetails((prev) => ({
                        ...prev,
                        eventType: e.target.value as EventType,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#121212] px-3.5 py-3 text-sm font-medium text-white outline-none focus:border-[#D4AF37]"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#121212]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Event Date
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
                    <input
                      type="date"
                      required
                      value={eventDetails.eventDate}
                      onChange={(e) =>
                        setEventDetails((prev) => ({
                          ...prev,
                          eventDate: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#121212] py-3 pl-10 pr-3.5 text-sm font-medium text-white outline-none focus:border-[#D4AF37] [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Venue / Location
                  </label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C0C0C0]" />
                    <input
                      type="text"
                      required
                      placeholder="e.g., Shangri-La The Fort, BGC"
                      value={eventDetails.venue}
                      onChange={(e) =>
                        setEventDetails((prev) => ({
                          ...prev,
                          venue: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#121212] py-3 pl-10 pr-3.5 text-sm font-medium text-white placeholder-[#A1A1AA]/50 outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Multi-Service Mix-and-Match Triggers */}
            <section className="rounded-2xl border border-white/10 bg-[#18181B] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    <Layers className="h-4 w-4" />
                    2. Mix-and-Match Session Roles
                  </div>
                  <h2 className="mt-1.5 font-sans text-xl font-semibold text-white">
                    Choose One or Multiple Session Slots
                  </h2>
                </div>
                <span className="rounded-full border border-[#C0C0C0]/25 bg-[#121212] px-3 py-1 text-xs font-semibold tabular-nums text-[#D4D4D8]">
                  {chosenRoles.length} Selected
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {SERVICE_CATALOG.map((service) => {
                  const selected = chosenRoles.includes(service.role);
                  return (
                    <button
                      key={service.role}
                      type="button"
                      onClick={() => toggleRole(service.role)}
                      className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                        selected
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 shadow-gold'
                          : 'border-white/10 bg-[#121212] hover:border-white/25'
                      }`}
                    >
                      <div className="flex w-full items-start justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C0C0C0]">
                            {service.typicalHours}
                          </span>
                          <h3 className="mt-1 font-sans text-base font-semibold text-white">
                            {service.shortTitle}
                          </h3>
                        </div>
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]'
                              : 'border-white/20 bg-[#18181B] text-transparent'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </div>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {service.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                        <span className="text-[#A1A1AA]">Base Rates From</span>
                        <span className="font-semibold tabular-nums text-[#D4AF37]">
                          {formatPHP(service.startingFrom)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Sticky Builder Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#D4AF37]/30 bg-[#18181B] p-6 shadow-card">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Session Blueprint
              </span>
              <h3 className="mt-1 font-sans text-lg font-semibold text-white">
                {eventDetails.eventType} Production
              </h3>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                {eventDetails.eventDate} • {eventDetails.venue || 'Venue TBD'}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Active Session Slots ({chosenRoles.length})
                </span>
                {chosenRoles.length === 0 ? (
                  <p className="rounded-xl border border-white/10 bg-[#121212] p-3 text-xs text-[#A1A1AA]">
                    Select at least one service role to initialize your talent
                    slots.
                  </p>
                ) : (
                  chosenRoles.map((role, idx) => (
                    <div
                      key={role}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121212] px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-semibold text-white">
                        Slot {idx + 1}: {role}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <button
                type="submit"
                disabled={chosenRoles.length === 0}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] shadow-gold transition-all hover:bg-[#E5C158] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Proceed to Talent Selection</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </aside>
        </div>
      </form>
    </div>
  );
};

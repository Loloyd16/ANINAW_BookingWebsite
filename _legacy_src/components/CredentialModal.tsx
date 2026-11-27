import React from 'react';
import {
  Award,
  BadgeCheck,
  Briefcase,
  Camera,
  Check,
  Clock,
  MapPin,
  Star,
  X,
} from 'lucide-react';
import type { Creator, SessionRoleType } from '../types';
import { formatPHP } from '../context/BookingContext';

interface CredentialModalProps {
  creator: Creator | null;
  activeRole: SessionRoleType;
  isAssigned: boolean;
  onAssign: (creatorId: string) => void;
  onClose: () => void;
}

export const CredentialModal: React.FC<CredentialModalProps> = ({
  creator,
  activeRole,
  isAssigned,
  onAssign,
  onClose,
}) => {
  if (!creator) return null;

  const rate = creator.roleRates[activeRole] ?? 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#18181B] shadow-card">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close credentials"
          className="sticky right-4 top-4 z-10 float-right m-4 rounded-lg border border-white/15 bg-[#121212]/90 p-2 text-[#A1A1AA] transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Portfolio Gallery Strip */}
        <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-3">
          {creator.portfolio.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#121212]"
            >
              <img
                src={item.url}
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2.5 right-2.5 truncate text-[11px] font-medium text-white">
                {item.title}
              </span>
            </div>
          ))}
        </div>

        <div className="px-6 pb-6 pt-2">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    creator.tier === 'Gold Verified'
                      ? 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#D4AF37]'
                      : 'border-[#C0C0C0]/40 bg-white/10 text-[#C0C0C0]'
                  }`}
                >
                  <BadgeCheck className="h-3 w-3" />
                  {creator.tier}
                </span>
                <span className="rounded-full border border-white/15 bg-[#121212] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  {creator.entityType}
                </span>
              </div>

              <h3 className="mt-2 font-sans text-2xl font-semibold text-white">
                {creator.name}
              </h3>
              <p className="text-sm text-[#A1A1AA]">{creator.tagline}</p>
            </div>

            <div className="rounded-xl border border-[#D4AF37]/35 bg-[#121212] px-4 py-3 text-left sm:text-right">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                {activeRole}
              </span>
              <span className="font-sans text-2xl font-semibold tabular-nums text-[#D4AF37]">
                {formatPHP(rate)}
              </span>
            </div>
          </div>

          {/* Key Credential Metrics */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-[#121212] p-3">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                <Briefcase className="h-3.5 w-3.5 text-[#D4AF37]" />
                Experience
              </div>
              <p className="mt-1 font-sans text-base font-semibold tabular-nums text-white">
                {creator.yearsExperience} Years
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#121212] p-3">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
                Completed
              </div>
              <p className="mt-1 font-sans text-base font-semibold tabular-nums text-white">
                {creator.completedEvents} Events
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#121212] p-3">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                <Star className="h-3.5 w-3.5 text-[#D4AF37]" />
                Client Rating
              </div>
              <p className="mt-1 font-sans text-base font-semibold tabular-nums text-white">
                {creator.rating.toFixed(2)} ({creator.reviewCount})
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#121212] p-3">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                Base Location
              </div>
              <p className="mt-1 truncate font-sans text-sm font-semibold text-white">
                {creator.location}
              </p>
            </div>
          </div>

          {/* Bio & Turnaround */}
          <p className="mt-5 text-sm leading-relaxed text-[#D4D4D8]">
            {creator.bio}
          </p>
          <div className="mt-3 inline-flex items-center gap-2 text-xs text-[#A1A1AA]">
            <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Standard Turnaround: {creator.turnaround}</span>
          </div>

          {/* Equipment Arsenal */}
          <div className="mt-6">
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
              <Camera className="h-4 w-4 text-[#D4AF37]" />
              Verified Equipment &amp; Rigs
            </h4>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {creator.equipment.map((gear) => (
                <div
                  key={gear}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#121212] px-3 py-2 text-xs text-[#D4D4D8]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                  <span>{gear}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Recent Client Feedback
            </h4>
            <div className="mt-2.5 space-y-2.5">
              {creator.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-white/10 bg-[#121212] p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">
                      {rev.author} •{' '}
                      <span className="font-normal text-[#A1A1AA]">
                        {rev.event}
                      </span>
                    </span>
                    <span className="font-semibold tabular-nums text-[#D4AF37]">
                      ★ {rev.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[#D4D4D8]">“{rev.comment}”</p>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Action */}
          <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 bg-[#121212] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#D4D4D8] hover:text-white"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onAssign(creator.id);
                onClose();
              }}
              className="rounded-xl bg-[#D4AF37] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] shadow-gold transition-colors hover:bg-[#E5C158]"
            >
              {isAssigned
                ? 'Assigned to Current Slot'
                : `Assign to ${activeRole}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

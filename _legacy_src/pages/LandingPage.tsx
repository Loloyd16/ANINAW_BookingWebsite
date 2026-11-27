import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Layers,
  Receipt,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { SERVICE_CATALOG } from '../data/mockCreators';
import { formatPHP } from '../context/BookingContext';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#18181B] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
              <Sparkles className="h-3.5 w-3.5" />
              Mix-and-Match Luxury Production Builder
            </div>

            <h1 className="mt-6 font-sans text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl">
              Curate Your Dream Crew,{' '}
              <span className="text-[#D4AF37]">Role by Role.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Select the exact photography, cinema, SDE, and aerial sessions
              your event requires. Scan verified credentials, pair independent
              specialists on one date, and check out with a transparent,
              itemized invoice.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to="/book/services"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#D4AF37] px-7 py-4 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] shadow-gold transition-all hover:bg-[#E5C158] sm:w-auto"
              >
                <span>Start Session Builder</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/creator-orders"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#C0C0C0]/30 bg-[#18181B] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] sm:w-auto"
              >
                View Creator Order Demo
              </Link>
            </div>
          </div>

          {/* 4-Step Architecture Strip */}
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                icon: Layers,
                title: 'Select Event & Roles',
                desc: 'Pick your date, venue, and the exact production slots you need.',
              },
              {
                step: '02',
                icon: BadgeCheck,
                title: 'Mix & Match Talent',
                desc: 'Filter date-available creators and inspect gear, experience & portfolios.',
              },
              {
                step: '03',
                icon: Sliders,
                title: 'Customize Add-Ons',
                desc: 'Tailor extra hours, RAW SSDs, rush edits, or heirloom albums per slot.',
              },
              {
                step: '04',
                icon: Receipt,
                title: 'Transparent Checkout',
                desc: 'Clear line-item rates, platform fee & logistics—dispatched directly to talent.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#18181B] p-5 transition-colors hover:border-[#D4AF37]/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <span className="font-sans text-xs font-semibold tracking-widest text-[#C0C0C0]">
                    {item.step}
                  </span>
                </div>
                <h2 className="mt-4 font-sans text-base font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Session Roles Preview */}
      <section className="bg-[#121212] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Modular Production Slots
              </span>
              <h2 className="mt-1.5 font-sans text-2xl font-semibold text-white sm:text-3xl">
                Sessions You Can Combine
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-[#A1A1AA]">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              <span>Date-verified availability &amp; itemized pricing</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {SERVICE_CATALOG.map((srv) => (
              <div
                key={srv.role}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#18181B] p-5"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C0C0C0]">
                    {srv.typicalHours}
                  </span>
                  <h3 className="mt-2 font-sans text-base font-semibold text-white">
                    {srv.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {srv.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-white/10 pt-3">
                  <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                    Starting From
                  </span>
                  <p className="font-sans text-base font-semibold tabular-nums text-[#D4AF37]">
                    {formatPHP(srv.startingFrom)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Aperture, Inbox, Layers, Menu, X } from 'lucide-react';
import { formatPHP, useBooking } from '../context/BookingContext';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { eventDetails, selectedServices, totals, confirmedOrders } =
    useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Overview' },
    { to: '/book/services', label: 'Session Builder' },
    {
      to: '/creator-orders',
      label: 'Creator Inbox',
      badge: confirmedOrders.reduce((acc, o) => acc + o.segments.length, 0),
    },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/book/services') return location.pathname.startsWith('/book');
    return (
      location.pathname.startsWith('/creator-orders') ||
      location.pathname.startsWith('/creator-inbox')
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0A]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#18181B] text-[#D4AF37] transition-colors group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/10">
            <Aperture className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-base font-semibold tracking-[0.22em] text-white">
              ANINAW
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A1A1AA]">
              Session Builder
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                isActive(link.to)
                  ? 'text-[#D4AF37]'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              {link.label}
              {typeof link.badge === 'number' && link.badge > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-1.5 text-[11px] font-semibold tabular-nums text-[#D4AF37]">
                  {link.badge}
                </span>
              )}
              {isActive(link.to) && (
                <span className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-[#D4AF37]" />
              )}
            </Link>
          ))}
        </nav>

        {/* Active Session Pill & Creator Inbox Quick Switch */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/book/services"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-[#18181B] px-3.5 py-1.5 text-xs transition-colors hover:border-[#D4AF37]/50"
          >
            <Layers className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span className="text-[#D4D4D8]">
              {eventDetails.eventType} • {selectedServices.length} Slots
            </span>
            {totals.grandTotal > 0 && (
              <>
                <span className="text-white/20">|</span>
                <span className="font-semibold tabular-nums text-[#D4AF37]">
                  {formatPHP(totals.grandTotal)}
                </span>
              </>
            )}
          </Link>

          <Link
            to="/creator-orders"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C0C0C0]/25 bg-[#18181B] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
          >
            <Inbox className="h-3.5 w-3.5 text-[#D4AF37]" />
            Talent View
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#18181B] text-[#D4D4D8] md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#121212] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-wider ${
                  isActive(link.to)
                    ? 'bg-[#D4AF37]/15 text-[#D4AF37]'
                    : 'text-[#D4D4D8] hover:bg-white/5'
                }`}
              >
                <span>{link.label}</span>
                {typeof link.badge === 'number' && link.badge > 0 && (
                  <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[11px] tabular-nums text-[#D4AF37]">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

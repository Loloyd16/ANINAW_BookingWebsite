import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Camera, MapPin } from 'lucide-react';
import { getPhotographer } from '../data/photographers';
import { useBookings } from '../lib/bookings';
import { cn, formatDate, formatTime, peso, todayISO } from '../lib/format';
import type { Booking, BookingStatus } from '../types';

const statusStyle: Record<BookingStatus, string> = {
  Pending: 'bg-gold-soft text-gold-deep',
  Confirmed: 'bg-emerald-50 text-emerald-700',
  Cancelled: 'bg-mist text-ink-muted',
};

function BookingRow({ b, index }: { b: Booking; index: number }) {
  const { cancelBooking } = useBookings();
  const [confirming, setConfirming] = useState(false);
  const p = getPhotographer(b.photographerId);
  const pkg = p?.packages.find((x) => x.id === b.packageId);
  const canCancel = b.status !== 'Cancelled' && b.date >= todayISO();

  return (
    <li
      className="animate-fade-up overflow-hidden rounded-3xl border border-line bg-white transition-shadow duration-500 ease-fluid hover:shadow-soft"
      style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}
    >
      <div className="flex flex-col sm:flex-row">
        <div className="aspect-[16/9] shrink-0 overflow-hidden bg-mist sm:aspect-auto sm:w-48">
          {p && <img src={p.cover} alt="" loading="lazy" className={cn('h-full w-full object-cover', b.status === 'Cancelled' && 'grayscale')} />}
        </div>
        <div className="flex min-w-0 flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-semibold">{p?.name ?? 'Photographer'}</p>
              <p className="truncate text-sm text-ink-muted">{b.eventType} · {pkg?.name ?? 'Package'} ({pkg?.hours ?? '–'} hrs)</p>
            </div>
            <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-xs font-medium', statusStyle[b.status])}>{b.status}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-soft">
            <span className="flex items-center gap-1.5"><CalendarDays size={14} className="text-ink-muted" />{formatDate(b.date)} · {formatTime(b.startTime)}</span>
            <span className="flex min-w-0 items-center gap-1.5"><MapPin size={14} className="shrink-0 text-ink-muted" /><span className="truncate">{b.venue}</span></span>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="text-sm">
              <span className="font-semibold">{peso(b.total)}</span>
              <span className="ml-2 font-mono text-xs text-ink-faint">{b.ref}</span>
            </div>
            {confirming ? (
              <div className="flex animate-fade-in items-center gap-2">
                <span className="text-sm text-ink-muted">Cancel this booking?</span>
                <button type="button" onClick={() => setConfirming(false)} className="btn-ghost !px-3 !py-1.5">Keep</button>
                <button type="button" onClick={() => { cancelBooking(b.ref); setConfirming(false); }} className="btn !bg-red-600 !px-3 !py-1.5 text-white hover:!bg-red-700">
                  Yes, cancel
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {canCancel && (
                  <button type="button" onClick={() => setConfirming(true)} className="btn-ghost !px-4 !py-1.5">Cancel</button>
                )}
                <Link to={`/bookings/${b.ref}`} className="btn-primary !px-4 !py-1.5">View</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export function MyBookings() {
  const { bookings } = useBookings();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const today = todayISO();

  const sorted = [...bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const upcoming = sorted.filter((b) => b.status !== 'Cancelled' && b.date >= today);
  const past = sorted.filter((b) => b.status === 'Cancelled' || b.date < today);
  const list = tab === 'upcoming' ? upcoming : past;

  return (
    <div className="pt-28 sm:pt-32">
      <div className="container-page max-w-4xl">
        <p className="eyebrow animate-fade-up">Your account</p>
        <h1 className="mt-2 animate-fade-up text-2xl font-semibold tracking-tight sm:text-3xl" style={{ animationDelay: '60ms' }}>My bookings</h1>

        <div className="mt-6 inline-flex rounded-full border border-line bg-mist p-1" role="tablist">
          {([
            ['upcoming', `Upcoming (${upcoming.length})`],
            ['past', `Past & cancelled (${past.length})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm transition-all duration-300 ease-fluid',
                tab === key ? 'bg-white font-medium text-ink shadow-soft' : 'text-ink-muted hover:text-ink',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <div key={tab} className="mt-8 animate-fade-up rounded-3xl border border-dashed border-line px-6 py-16 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-tint text-gold-deep">
              <Camera size={20} />
            </span>
            <p className="mt-4 font-semibold">{tab === 'upcoming' ? 'No upcoming bookings yet' : 'Nothing here yet'}</p>
            <p className="mt-1 text-sm text-ink-muted">Find a photographer for your next event and send a request in minutes.</p>
            <Link to="/photographers" className="btn-primary mt-6">Browse photographers</Link>
          </div>
        ) : (
          <ul key={tab} className="mt-8 space-y-4">
            {list.map((b, i) => <BookingRow key={b.ref} b={b} index={i} />)}
          </ul>
        )}
      </div>
    </div>
  );
}

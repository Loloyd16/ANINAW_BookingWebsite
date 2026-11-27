import { Link, useParams } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { getPhotographer } from '../data/photographers';
import { useBookings } from '../lib/bookings';
import { cn, formatDate, formatTime, peso } from '../lib/format';

export function Confirmation() {
  const { ref } = useParams();
  const { getBooking } = useBookings();
  const [copied, setCopied] = useState(false);
  const b = getBooking(ref);
  const p = b && getPhotographer(b.photographerId);
  const pkg = p?.packages.find((x) => x.id === b?.packageId);

  if (!b || !p) {
    return (
      <div className="container-page pt-36 text-center">
        <h1 className="text-2xl font-semibold">Booking not found</h1>
        <p className="mt-2 text-ink-muted">We couldn’t find that reference on this device.</p>
        <Link to="/bookings" className="btn-primary mt-6">Go to my bookings</Link>
      </div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(b.ref);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const cancelled = b.status === 'Cancelled';
  const steps = [
    { title: `${p.name.split(' ')[0]} reviews your request`, text: `Most photographers reply ${p.responseTime}. We’ll email ${b.client.email}.` },
    { title: 'Confirm and pay the deposit', text: 'Once accepted, settle the deposit directly with your photographer to lock the date.' },
    { title: 'Plan the shoot together', text: 'Share your schedule and shot list. Your gallery arrives after the event.' },
  ];

  return (
    <div className="pt-28 sm:pt-32">
      <div className="container-page max-w-2xl">
        <div className="text-center">
          <div className="relative mx-auto flex h-16 w-16 animate-scale-in items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-gold/25 [animation-iteration-count:2]" />
            <span className={cn('relative flex h-16 w-16 items-center justify-center rounded-full ring-4', cancelled ? 'bg-mist text-ink-muted ring-line' : 'bg-ink text-gold ring-gold/40')}>
              <Check size={28} strokeWidth={2.5} />
            </span>
          </div>
          <h1 className="mt-6 animate-fade-up text-2xl font-semibold tracking-tight sm:text-3xl" style={{ animationDelay: '120ms' }}>
            {cancelled ? 'This booking was cancelled' : 'Booking request sent'}
          </h1>
          <p className="mx-auto mt-2 max-w-md animate-fade-up text-ink-muted" style={{ animationDelay: '180ms' }}>
            {cancelled ? 'You can book again any time.' : `We’ve sent your request to ${p.name}. Keep your reference for any follow-ups.`}
          </p>
          <button
            type="button"
            onClick={copy}
            className="mt-5 inline-flex animate-fade-up items-center gap-2 rounded-full border border-line bg-white px-4 py-2 font-mono text-sm tracking-wider transition hover:border-ink/20"
            style={{ animationDelay: '240ms' }}
          >
            {b.ref}
            {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} className="text-ink-muted" />}
          </button>
        </div>

        <div className="glass mt-10 animate-fade-up rounded-3xl p-5 sm:p-6" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-3">
            <img src={p.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
            <div className="min-w-0">
              <p className="truncate font-semibold">{p.name}</p>
              <p className="truncate text-sm text-ink-muted">{pkg?.name} package · {pkg?.hours} hours</p>
            </div>
            <span className={cn('ml-auto shrink-0 rounded-full px-2.5 py-1 text-xs font-medium', cancelled ? 'bg-mist text-ink-muted' : 'bg-gold-soft text-gold-deep')}>
              {b.status}
            </span>
          </div>
          <dl className="mt-5 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
            <div><dt className="text-ink-muted">Event</dt><dd className="font-medium">{b.eventType}</dd></div>
            <div><dt className="text-ink-muted">Date & time</dt><dd className="font-medium">{formatDate(b.date)} · {formatTime(b.startTime)}</dd></div>
            <div className="sm:col-span-2"><dt className="text-ink-muted">Venue</dt><dd className="font-medium">{b.venue}</dd></div>
            <div><dt className="text-ink-muted">Contact</dt><dd className="font-medium">{b.client.name}</dd><dd className="text-ink-muted">{b.client.phone}</dd></div>
            <div><dt className="text-ink-muted">Total</dt><dd className="text-lg font-semibold">{peso(b.total)}</dd></div>
          </dl>
        </div>

        {!cancelled && (
          <div className="mt-10 animate-fade-up" style={{ animationDelay: '380ms' }}>
            <h2 className="text-lg font-semibold">What happens next</h2>
            <ol className="mt-4 space-y-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/50 text-xs font-semibold text-gold-deep">{i + 1}</span>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="text-sm text-ink-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/bookings" className="btn-primary">View my bookings</Link>
          <Link to="/" className="btn-ghost">Back to home</Link>
        </div>
      </div>
    </div>
  );
}

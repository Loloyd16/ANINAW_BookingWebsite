import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Check, Clock, Loader2, ShieldCheck } from 'lucide-react';
import { getPhotographer } from '../data/photographers';
import { useBookings } from '../lib/bookings';
import { cn, formatDate, formatTime, peso, todayISO } from '../lib/format';
import type { EventType } from '../types';

type Fields = {
  eventType: EventType;
  startTime: string;
  venue: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  agree: boolean;
};

const validate = (f: Fields) => {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.startTime) e.startTime = 'Choose a start time.';
  if (f.venue.trim().length < 3) e.venue = 'Enter the venue or address.';
  if (f.guests && !/^\d{1,5}$/.test(f.guests.trim())) e.guests = 'Use a number, e.g. 120.';
  if (f.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter a valid email address.';
  const digits = f.phone.replace(/\D/g, '');
  if (!/^(09\d{9}|639\d{9})$/.test(digits)) e.phone = 'Enter a PH mobile number, e.g. 0917 123 4567.';
  if (!f.agree) e.agree = 'Please confirm to continue.';
  return e;
};

function Field({ label, error, children, optional }: { label: string; error?: string; children: ReactNode; optional?: boolean }) {
  return (
    <label className="block">
      <span className="field-label">
        {label} {optional && <span className="font-normal text-ink-faint">(optional)</span>}
      </span>
      {children}
      <span className={cn('grid transition-all duration-300 ease-fluid', error ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
        <span className="overflow-hidden">
          <span className="block pt-1.5 text-xs text-red-600">{error}</span>
        </span>
      </span>
    </label>
  );
}

export function Book() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { addBooking, bookedDatesFor } = useBookings();

  const p = getPhotographer(id);
  const pkg = p?.packages.find((x) => x.id === params.get('package'));
  const date = params.get('date') ?? '';

  const [f, setF] = useState<Fields>({
    eventType: p?.eventTypes[0] ?? 'Wedding',
    startTime: '14:00',
    venue: '',
    guests: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
    agree: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const errors = useMemo(() => validate(f), [f]);
  const show = (k: keyof Fields) => (submitted ? errors[k] : undefined);

  if (!p) return <Navigate to="/photographers" replace />;
  const dateInvalid =
    !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < todayISO() || p.unavailableDates.includes(date) || bookedDatesFor(p.id).includes(date);
  // `loading` guards against redirecting once our own booking marks the date as taken.
  if (!pkg || (dateInvalid && !loading)) return <Navigate to={`/photographers/${p.id}`} replace />;

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => setF((prev) => ({ ...prev, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const booking = addBooking({
        photographerId: p.id,
        packageId: pkg.id,
        eventType: f.eventType,
        date,
        startTime: f.startTime,
        venue: f.venue.trim(),
        guests: f.guests.trim(),
        notes: f.notes.trim(),
        client: { name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim() },
        total: pkg.price,
      });
      navigate(`/bookings/${booking.ref}`);
    }, 700);
  };

  const inv = (k: keyof Fields) => ({ 'aria-invalid': Boolean(show(k)) || undefined });
  const fieldCls = (k: keyof Fields) => cn('field', show(k) && 'border-red-300 focus:border-red-400 focus:ring-red-100');

  return (
    <div className="pt-24 sm:pt-28">
      <div className="container-page">
        <Link to={`/photographers/${p.id}?date=${date}`} className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition hover:text-ink">
          <ArrowLeft size={15} /> Back to {p.name}
        </Link>
        <h1 className="mt-4 animate-fade-up text-2xl font-semibold tracking-tight sm:text-3xl">Request to book</h1>
        <p className="mt-1 animate-fade-up text-ink-muted" style={{ animationDelay: '60ms' }}>
          Tell {p.name.split(' ')[0]} about your event. You’ll hear back {p.responseTime}.
        </p>

        <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0 animate-fade-up space-y-10" style={{ animationDelay: '120ms' }}>
            <section>
              <h2 className="text-lg font-semibold">Event details</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Event type">
                  <select className="field" value={f.eventType} onChange={(e) => set('eventType', e.target.value as EventType)}>
                    {p.eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label="Start time" error={show('startTime')}>
                  <input type="time" className={fieldCls('startTime')} value={f.startTime} onChange={(e) => set('startTime', e.target.value)} {...inv('startTime')} />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Venue or address" error={show('venue')}>
                    <input className={fieldCls('venue')} placeholder="e.g. The Manila Hotel, Ermita" value={f.venue} onChange={(e) => set('venue', e.target.value)} {...inv('venue')} />
                  </Field>
                </div>
                <Field label="Approx. guests" optional error={show('guests')}>
                  <input inputMode="numeric" className={fieldCls('guests')} placeholder="120" value={f.guests} onChange={(e) => set('guests', e.target.value)} {...inv('guests')} />
                </Field>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold">Your details</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Full name" error={show('name')}>
                    <input autoComplete="name" className={fieldCls('name')} value={f.name} onChange={(e) => set('name', e.target.value)} {...inv('name')} />
                  </Field>
                </div>
                <Field label="Email" error={show('email')}>
                  <input type="email" autoComplete="email" className={fieldCls('email')} placeholder="you@email.com" value={f.email} onChange={(e) => set('email', e.target.value)} {...inv('email')} />
                </Field>
                <Field label="Mobile number" error={show('phone')}>
                  <input type="tel" autoComplete="tel" className={fieldCls('phone')} placeholder="0917 123 4567" value={f.phone} onChange={(e) => set('phone', e.target.value)} {...inv('phone')} />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Notes for your photographer" optional>
                    <textarea rows={4} className="field resize-none" placeholder="Shot list, schedule, dress code, anything they should know…" value={f.notes} onChange={(e) => set('notes', e.target.value)} />
                  </Field>
                </div>
              </div>
            </section>

            <div>
              <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
                <input
                  type="checkbox"
                  checked={f.agree}
                  onChange={(e) => set('agree', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#111111]"
                  {...inv('agree')}
                />
                I understand this is a booking request. {p.name.split(' ')[0]} will confirm availability, and the deposit is paid directly to the photographer.
              </label>
              {show('agree') && <p className="mt-1.5 animate-fade-in pl-7 text-xs text-red-600">{show('agree')}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full !py-3 sm:w-auto sm:px-8">
              {loading ? <><Loader2 size={16} className="animate-spin" /> Sending request…</> : 'Send booking request'}
            </button>
          </div>

          {/* Summary */}
          <aside className="order-first animate-fade-up lg:order-last" style={{ animationDelay: '180ms' }}>
            <div className="glass rounded-3xl p-5 lg:sticky lg:top-24">
              <div className="flex items-center gap-3">
                <img src={p.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{p.name}</p>
                  <p className="truncate text-sm text-ink-muted">{p.city}</p>
                </div>
                <Link to={`/photographers/${p.id}?date=${date}`} className="text-sm font-medium text-gold-deep hover:underline">Change</Link>
              </div>
              <div className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
                <p className="flex items-center gap-2.5"><CalendarDays size={15} className="text-ink-muted" /> {formatDate(date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                <p className="flex items-center gap-2.5"><Clock size={15} className="text-ink-muted" /> {f.startTime ? `${formatTime(f.startTime)} · ` : ''}{pkg.hours} hours</p>
              </div>
              <div className="mt-5 rounded-2xl border border-line bg-white p-4">
                <p className="text-sm font-semibold">{pkg.name} package</p>
                <ul className="mt-2 space-y-1.5">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-sm text-ink-soft"><Check size={14} className="mt-0.5 shrink-0 text-gold-deep" />{inc}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span className="font-medium">Total</span>
                <span className="text-lg font-semibold">{peso(pkg.price)}</span>
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs text-ink-muted">
                <ShieldCheck size={14} className="mt-0.5 shrink-0 text-gold-deep" /> No payment now. You’ll only pay once your photographer confirms.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}

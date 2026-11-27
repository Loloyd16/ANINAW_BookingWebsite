import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Camera, Check, ChevronLeft, ChevronRight, Clock, MapPin, Package as PackageIcon, Star, X } from 'lucide-react';
import { getPhotographer } from '../data/photographers';
import { useBookings } from '../lib/bookings';
import { cn, formatDate, peso, todayISO } from '../lib/format';
import { Calendar } from '../components/Calendar';
import { Reveal } from '../components/Reveal';

function Lightbox({ images, index, onClose, onMove }: { images: string[]; index: number; onClose: () => void; onMove: (i: number) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onMove((index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, images.length, onClose, onMove]);

  return (
    <div className="fixed inset-0 z-[60] flex animate-fade-in items-center justify-center bg-black/85 p-4" onClick={onClose} role="dialog" aria-modal="true">
      <img
        key={index}
        src={images[index]}
        alt={`Photo ${index + 1} of ${images.length}`}
        className="max-h-[82vh] max-w-full animate-scale-in rounded-2xl object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <button type="button" onClick={onClose} className="glass-dark absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full" aria-label="Close">
        <X size={18} />
      </button>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onMove((index - 1 + images.length) % images.length); }}
        className="glass-dark absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full transition hover:bg-black/50"
        aria-label="Previous photo"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onMove((index + 1) % images.length); }}
        className="glass-dark absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full transition hover:bg-black/50"
        aria-label="Next photo"
      >
        <ChevronRight size={20} />
      </button>
      <span className="glass-dark absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs">
        {index + 1} / {images.length}
      </span>
    </div>
  );
}

export function Profile() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { bookedDatesFor } = useBookings();
  const p = getPhotographer(id);
  const bookingRef = useRef<HTMLDivElement>(null);

  const blocked = useMemo(
    () => (p ? Array.from(new Set([...p.unavailableDates, ...bookedDatesFor(p.id)])) : []),
    [p, bookedDatesFor],
  );

  const initialDate = useMemo(() => {
    const d = params.get('date') ?? '';
    return /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= todayISO() && !blocked.includes(d) ? d : '';
  }, [params, blocked]);

  const [date, setDate] = useState(initialDate);
  const [pkgId, setPkgId] = useState(() => (p?.packages.find((x) => x.popular) ?? p?.packages[0])?.id ?? '');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  if (!p) {
    return (
      <div className="container-page pt-36 text-center">
        <h1 className="text-2xl font-semibold">Photographer not found</h1>
        <p className="mt-2 text-ink-muted">This profile may have moved or no longer exists.</p>
        <Link to="/photographers" className="btn-primary mt-6">Browse photographers</Link>
      </div>
    );
  }

  const pkg = p.packages.find((x) => x.id === pkgId) ?? p.packages[0];
  const goBook = () => date && navigate(`/book/${p.id}?package=${pkg.id}&date=${date}`);
  const scrollToBooking = () => bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="pb-28 pt-24 lg:pb-0 sm:pt-28">
      <div className="container-page">
        <Link to="/photographers" className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition hover:text-ink">
          <ArrowLeft size={15} /> All photographers
        </Link>

        {/* Gallery */}
        <div className="mt-5 animate-fade-up">
          <div className="hidden h-[440px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-3xl md:grid">
            {p.gallery.slice(0, 5).map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setLightbox(i)}
                className={cn('zoom relative overflow-hidden bg-mist', i === 0 && 'col-span-2 row-span-2')}
                aria-label={`Open photo ${i + 1}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
              </button>
            ))}
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 md:hidden">
            {p.gallery.map((src, i) => (
              <button key={src + i} type="button" onClick={() => setLightbox(i)} className="aspect-[4/3] w-[85%] shrink-0 snap-center overflow-hidden rounded-2xl bg-mist">
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        {/* Header */}
        <div className="mt-8 flex animate-fade-up items-start gap-4" style={{ animationDelay: '80ms' }}>
          <img src={p.avatar} alt="" className="h-16 w-16 shrink-0 rounded-full object-cover shadow-soft" />
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h1>
            <p className="mt-0.5 text-ink-muted">{p.headline}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
              <span className="flex items-center gap-1"><Star size={14} className="fill-gold text-gold" />{p.rating.toFixed(1)} <span className="text-ink-faint">({p.reviewCount} reviews)</span></span>
              <span className="flex items-center gap-1"><MapPin size={14} />{p.city}</span>
              <span>{p.yearsExperience} yrs experience</span>
              <span>{p.eventsCovered}+ events</span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
          {/* Left */}
          <div className="min-w-0 space-y-12">
            <Reveal as="section">
              <h2 className="text-lg font-semibold">About</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{p.bio}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: Clock, label: 'Responds', value: p.responseTime },
                  { icon: PackageIcon, label: 'Delivery', value: p.delivery },
                  { icon: Camera, label: 'Gear', value: p.gear[0] },
                ].map((f) => (
                  <div key={f.label} className="rounded-2xl border border-line p-4">
                    <f.icon size={16} className="text-gold-deep" />
                    <p className="mt-2 text-xs text-ink-muted">{f.label}</p>
                    <p className="text-sm font-medium">{f.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.eventTypes.map((t) => (
                  <Link key={t} to={`/photographers?event=${t}`} className="chip">{t}</Link>
                ))}
              </div>
            </Reveal>

            <Reveal as="section">
              <h2 className="text-lg font-semibold">Packages</h2>
              <p className="mt-1 text-sm text-ink-muted">Pick the coverage that fits your event.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {p.packages.map((x) => {
                  const selected = x.id === pkg.id;
                  return (
                    <button
                      key={x.id}
                      type="button"
                      onClick={() => setPkgId(x.id)}
                      aria-pressed={selected}
                      className={cn(
                        'relative rounded-2xl border p-5 text-left transition-all duration-300 ease-fluid',
                        selected ? 'border-ink bg-gold-tint shadow-soft' : 'border-line bg-white hover:border-ink/25',
                      )}
                    >
                      {x.popular && (
                        <span className="absolute right-4 top-4 rounded-full bg-gold-soft px-2 py-0.5 text-[11px] font-medium text-gold-deep">Most popular</span>
                      )}
                      <p className="font-semibold">{x.name}</p>
                      <p className="text-sm text-ink-muted">{x.hours} hours</p>
                      <p className="mt-3 text-xl font-semibold">{peso(x.price)}</p>
                      <ul className="mt-4 space-y-1.5">
                        {x.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2 text-sm text-ink-soft">
                            <Check size={15} className="mt-0.5 shrink-0 text-gold-deep" />{inc}
                          </li>
                        ))}
                      </ul>
                      <span className={cn('mt-4 flex h-5 w-5 items-center justify-center rounded-full border transition', selected ? 'border-ink bg-ink text-white' : 'border-line')}>
                        {selected && <Check size={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal as="section">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Star size={17} className="fill-gold text-gold" /> {p.rating.toFixed(1)} · {p.reviewCount} reviews
              </h2>
              <div className="mt-5 space-y-4">
                {p.reviews.map((r) => (
                  <div key={r.author + r.date} className="rounded-2xl border border-line p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium">{r.author}</p>
                        <p className="text-xs text-ink-muted">{r.event} · {r.date}</p>
                      </div>
                      <span className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={13} className={i < Math.round(r.rating) ? 'fill-gold text-gold' : 'text-line'} />
                        ))}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">“{r.text}”</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: booking card */}
          <div ref={bookingRef} className="scroll-mt-24">
            <div className="glass rounded-3xl p-5 lg:sticky lg:top-24">
              <div className="flex items-baseline justify-between">
                <p><span className="text-xl font-semibold">{peso(pkg.price)}</span> <span className="text-sm text-ink-muted">· {pkg.name}</span></p>
                <span className="text-xs text-ink-muted">{pkg.hours} hrs</span>
              </div>
              <div className="mt-5 rounded-2xl border border-line bg-white p-4">
                <Calendar value={date} onChange={setDate} blocked={blocked} />
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Date</span>
                  <span className={date ? 'font-medium' : 'text-ink-faint'}>{date ? formatDate(date) : 'Select a date'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Package</span>
                  <span className="font-medium">{pkg.name} · {pkg.hours} hrs</span>
                </div>
                <div className="flex justify-between border-t border-line pt-3">
                  <span className="font-medium">Total</span>
                  <span className="font-semibold">{peso(pkg.price)}</span>
                </div>
              </div>
              <button type="button" disabled={!date} onClick={goBook} className="btn-primary mt-5 w-full !py-3">
                {date ? 'Continue to book' : 'Choose a date to continue'}
              </button>
              <p className="mt-3 text-center text-xs text-ink-muted">You won’t be charged yet</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 p-3 lg:hidden">
        <div className="glass flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold">{peso(pkg.price)} <span className="font-normal text-ink-muted">· {pkg.name}</span></p>
            <p className="truncate text-xs text-ink-muted">{date ? formatDate(date) : 'No date selected'}</p>
          </div>
          {date ? (
            <button type="button" onClick={goBook} className="btn-primary shrink-0">Book now</button>
          ) : (
            <button type="button" onClick={scrollToBooking} className="btn-primary shrink-0">Check availability</button>
          )}
        </div>
      </div>

      {lightbox !== null && <Lightbox images={p.gallery} index={lightbox} onClose={closeLightbox} onMove={setLightbox} />}
    </div>
  );
}

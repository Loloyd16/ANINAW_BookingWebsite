import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX, X } from 'lucide-react';
import { CITIES, EVENT_TYPES, photographers, startingPrice } from '../data/photographers';
import { PhotographerCard } from '../components/PhotographerCard';
import { Reveal } from '../components/Reveal';
import { cn, formatDate, todayISO } from '../lib/format';
import type { EventType } from '../types';

const SORTS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'reviews', label: 'Most reviewed' },
];

export function Photographers() {
  const [params, setParams] = useSearchParams();
  const event = params.get('event') ?? '';
  const date = params.get('date') ?? '';
  const city = params.get('city') ?? '';
  const sort = params.get('sort') ?? 'recommended';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const hasFilters = Boolean(event || date || city);
  const clear = () => setParams(sort !== 'recommended' ? { sort } : {}, { replace: true });

  const results = useMemo(() => {
    const list = photographers.filter(
      (p) => (!event || p.eventTypes.includes(event as EventType)) && (!city || p.city === city),
    );
    const cmp = (a: (typeof list)[number], b: (typeof list)[number]) => {
      switch (sort) {
        case 'price-asc':
          return startingPrice(a) - startingPrice(b);
        case 'price-desc':
          return startingPrice(b) - startingPrice(a);
        case 'reviews':
          return b.reviewCount - a.reviewCount;
        default:
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
      }
    };
    return list.sort((a, b) => {
      if (date) {
        const av = a.unavailableDates.includes(date) ? 1 : 0;
        const bv = b.unavailableDates.includes(date) ? 1 : 0;
        if (av !== bv) return av - bv;
      }
      return cmp(a, b);
    });
  }, [event, city, date, sort]);

  const availableCount = date ? results.filter((p) => !p.unavailableDates.includes(date)).length : results.length;

  return (
    <div className="pt-28 sm:pt-32">
      <div className="container-page">
        <div className="animate-fade-up">
          <p className="eyebrow">Photographers</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {event ? `${event} photographers` : 'Find your photographer'}
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            {results.length} {results.length === 1 ? 'photographer' : 'photographers'}
            {city && ` in ${city}`}
            {date && ` · ${availableCount} available on ${formatDate(date, { weekday: 'short', month: 'short', day: 'numeric' })}`}
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-20 z-30 mt-6">
        <div className="container-page">
          <div className="glass animate-fade-up rounded-3xl p-3" style={{ animationDelay: '80ms' }}>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              <button type="button" onClick={() => update('event', '')} className={cn('chip shrink-0', !event && 'chip-active')}>
                All
              </button>
              {EVENT_TYPES.map((t) => (
                <button
                  key={t.type}
                  type="button"
                  onClick={() => update('event', event === t.type ? '' : t.type)}
                  className={cn('chip shrink-0', event === t.type && 'chip-active')}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center">
              <input
                type="date"
                aria-label="Event date"
                className="field !py-2"
                min={todayISO()}
                value={date}
                onChange={(e) => update('date', e.target.value)}
              />
              <select aria-label="City" className="field !py-2" value={city} onChange={(e) => update('city', e.target.value)}>
                <option value="">Any city</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select
                aria-label="Sort"
                className="field col-span-2 !py-2 sm:col-span-1"
                value={sort}
                onChange={(e) => update('sort', e.target.value === 'recommended' ? '' : e.target.value)}
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              {hasFilters && (
                <button type="button" onClick={clear} className="col-span-2 inline-flex items-center justify-center gap-1 rounded-full px-3 py-2 text-sm text-ink-muted transition hover:bg-white/70 hover:text-ink sm:col-span-1">
                  <X size={14} /> Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page mt-8">
        {results.length === 0 ? (
          <div className="mx-auto max-w-sm animate-scale-in py-20 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mist text-ink-muted">
              <SearchX size={20} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">No photographers match</h2>
            <p className="mt-1 text-sm text-ink-muted">Try another event type or city.</p>
            <button type="button" onClick={clear} className="btn-primary mt-6">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p, i) => (
              <Reveal key={`${p.id}-${event}-${city}-${date}-${sort}`} delay={(i % 3) * 80}>
                <PhotographerCard p={p} date={date || undefined} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

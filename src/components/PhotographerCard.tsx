import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import type { Photographer } from '../types';
import { startingPrice } from '../data/photographers';
import { formatDate, peso } from '../lib/format';

export function PhotographerCard({ p, date }: { p: Photographer; date?: string }) {
  const available = date ? !p.unavailableDates.includes(date) : null;
  const to = date ? `/photographers/${p.id}?date=${date}` : `/photographers/${p.id}`;

  return (
    <Link
      to={to}
      className="group block overflow-hidden rounded-3xl border border-line bg-white transition-all duration-500 ease-fluid hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="zoom relative aspect-[4/3] overflow-hidden bg-mist">
        <img src={p.cover} alt={`${p.name} portfolio`} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {p.eventTypes.slice(0, 2).map((t) => (
            <span key={t} className="glass-dark rounded-full px-2.5 py-1 text-[11px] font-medium">{t}</span>
          ))}
        </div>
        {available !== null && (
          <span
            className={`absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-md ${
              available ? 'bg-white/85 text-emerald-700' : 'bg-white/85 text-ink-muted'
            }`}
          >
            {available ? `Available ${formatDate(date!, { month: 'short', day: 'numeric' })}` : 'Booked on this date'}
          </span>
        )}
      </div>

      <div className="flex items-start gap-3 p-4">
        <img src={p.avatar} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-white" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-[15px] font-semibold text-ink">{p.name}</h3>
            <span className="flex shrink-0 items-center gap-1 text-sm text-ink">
              <Star size={13} className="fill-gold text-gold" />
              {p.rating.toFixed(1)}
              <span className="text-ink-faint">({p.reviewCount})</span>
            </span>
          </div>
          <p className="truncate text-sm text-ink-muted">{p.headline}</p>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="flex items-center gap-1 text-ink-muted">
              <MapPin size={13} /> {p.city}
            </span>
            <span className="text-ink-muted">
              from <span className="font-semibold text-ink">{peso(startingPrice(p))}</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

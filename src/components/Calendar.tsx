import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn, parseISODate, toISODate, todayISO } from '../lib/format';

/** Month calendar. Past dates and `blocked` dates are disabled. */
export function Calendar({
  value,
  onChange,
  blocked = [],
}: {
  value: string;
  onChange: (iso: string) => void;
  blocked?: string[];
}) {
  const today = todayISO();
  const initial = value ? parseISODate(value) : new Date();
  const [cursor, setCursor] = useState(new Date(initial.getFullYear(), initial.getMonth(), 1));
  const [dir, setDir] = useState<1 | -1>(1);

  const days = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const count = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
    const cells: (string | null)[] = Array(first.getDay()).fill(null);
    for (let d = 1; d <= count; d++) cells.push(toISODate(new Date(cursor.getFullYear(), cursor.getMonth(), d)));
    return cells;
  }, [cursor]);

  const thisMonth = new Date();
  const atMin = cursor.getFullYear() === thisMonth.getFullYear() && cursor.getMonth() === thisMonth.getMonth();
  const move = (n: 1 | -1) => {
    setDir(n);
    setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-ink">
          {cursor.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>
        <div className="flex gap-1">
          <button type="button" disabled={atMin} onClick={() => move(-1)} className="flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-mist disabled:opacity-30" aria-label="Previous month">
            <ChevronLeft size={16} />
          </button>
          <button type="button" onClick={() => move(1)} className="flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-mist" aria-label="Next month">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center text-[11px] font-medium text-ink-faint">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <span key={i} className="py-1">{d}</span>
        ))}
      </div>

      <div
        key={cursor.toISOString()}
        className="grid grid-cols-7 gap-y-1 text-center"
        style={{ animation: `${dir === 1 ? 'fade-up' : 'fade-in'} 0.4s cubic-bezier(0.22,1,0.36,1) both` }}
      >
        {days.map((iso, i) => {
          if (!iso) return <span key={i} />;
          const past = iso < today;
          const taken = blocked.includes(iso);
          const selected = iso === value;
          const disabled = past || taken;
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => onChange(iso)}
              title={taken ? 'Not available' : undefined}
              className={cn(
                'mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm transition-all duration-300 ease-fluid',
                selected && 'scale-105 bg-ink font-medium text-white shadow-soft',
                !selected && !disabled && 'text-ink hover:bg-gold-soft',
                past && 'text-ink-faint/50',
                taken && !past && 'text-ink-faint line-through decoration-ink-faint/60',
                iso === today && !selected && 'ring-1 ring-gold/60',
              )}
            >
              {Number(iso.slice(8))}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center gap-4 text-[11px] text-ink-muted">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-ink" /> Selected</span>
        <span className="flex items-center gap-1.5"><span className="text-ink-faint line-through">12</span> Unavailable</span>
      </div>
    </div>
  );
}

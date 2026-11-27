import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { useBookings } from '../lib/bookings';
import { cn } from '../lib/format';

const links = [
  { to: '/photographers', label: 'Photographers' },
  { to: '/#how-it-works', label: 'How it works' },
  { to: '/bookings', label: 'My bookings' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { bookings } = useBookings();
  const activeCount = bookings.filter((b) => b.status !== 'Cancelled').length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-4 transition-all duration-500 ease-fluid sm:px-5',
          scrolled || open ? 'glass' : 'border border-transparent bg-transparent',
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  'relative rounded-full px-4 py-2 text-sm transition-colors duration-300',
                  isActive && !l.to.includes('#') ? 'text-ink' : 'text-ink-muted hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {l.to === '/bookings' && activeCount > 0 && (
                    <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-soft px-1.5 text-[11px] font-semibold text-gold-deep">
                      {activeCount}
                    </span>
                  )}
                  {isActive && !l.to.includes('#') && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gold animate-fade-in" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/photographers" className="btn-primary hidden !py-2 sm:inline-flex">
            Book a photographer
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-mist md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass mx-auto mt-2 max-w-6xl animate-scale-in rounded-3xl p-2 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm text-ink hover:bg-white/70">
              {l.label}
              {l.to === '/bookings' && activeCount > 0 && (
                <span className="rounded-full bg-gold-soft px-2 text-[11px] font-semibold text-gold-deep">{activeCount}</span>
              )}
            </Link>
          ))}
          <Link to="/photographers" className="btn-primary mt-1 w-full">
            Book a photographer
          </Link>
        </div>
      )}
    </header>
  );
}

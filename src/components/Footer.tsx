import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { cn } from '../lib/format';

export function Footer() {
  // Profile pages show a fixed bottom booking bar on mobile — leave room for it.
  const hasMobileBar = /^\/photographers\/[^/]+$/.test(useLocation().pathname);
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Book trusted photographers for the moments that matter — weddings, debuts, birthdays and events across the Philippines.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
          <div className="space-y-2.5">
            <p className="font-medium text-ink">Book</p>
            <Link to="/photographers" className="block text-ink-muted hover:text-ink">Find photographers</Link>
            <Link to="/bookings" className="block text-ink-muted hover:text-ink">My bookings</Link>
          </div>
          <div className="space-y-2.5">
            <p className="font-medium text-ink">Events</p>
            <Link to="/photographers?event=Wedding" className="block text-ink-muted hover:text-ink">Weddings</Link>
            <Link to="/photographers?event=Debut" className="block text-ink-muted hover:text-ink">Debuts</Link>
            <Link to="/photographers?event=Corporate" className="block text-ink-muted hover:text-ink">Corporate</Link>
          </div>
          <div className="space-y-2.5">
            <p className="font-medium text-ink">Support</p>
            <span className="block text-ink-muted">help@aninaw.ph</span>
            <span className="block text-ink-muted">Mon–Sat, 9am–6pm</span>
          </div>
        </div>
      </div>
      <div className={cn('border-t border-line', hasMobileBar && 'pb-24 lg:pb-0')}>
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-faint sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Aninaw. All rights reserved.</span>
          <span>Payments are settled directly with your photographer.</span>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label="Aninaw home">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-[10px] bg-ink transition-transform duration-500 ease-fluid group-hover:rotate-[-8deg]">
        <span className="h-4 w-4 rounded-full border-2 border-gold" />
        <span className="absolute h-1.5 w-1.5 rounded-full bg-gold" />
      </span>
      <span className="text-[15px] font-semibold tracking-[0.18em] text-ink">ANINAW</span>
    </Link>
  );
}

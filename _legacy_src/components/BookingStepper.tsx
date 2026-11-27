import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

interface BookingStepperProps {
  currentStep: 1 | 2 | 3 | 4;
}

const STEPS = [
  { step: 1, label: 'Event & Services', path: '/book/services' },
  { step: 2, label: 'Select Talent', path: '/book/select-talent' },
  { step: 3, label: 'Add-Ons', path: '/book/addons' },
  { step: 4, label: 'Checkout Summary', path: '/book/checkout' },
] as const;

export const BookingStepper: React.FC<BookingStepperProps> = ({
  currentStep,
}) => {
  return (
    <div className="border-b border-white/10 bg-[#121212]">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STEPS.map((item) => {
            const isDone = item.step < currentStep;
            const isCurrent = item.step === currentStep;
            const clickable = item.step <= currentStep;

            const inner = (
              <div
                className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-all ${
                  isCurrent
                    ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                    : isDone
                    ? 'border-[#C0C0C0]/30 bg-[#18181B] hover:border-[#D4AF37]/50'
                    : 'border-white/10 bg-[#18181B]/50 opacity-55'
                }`}
              >
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                    isCurrent
                      ? 'bg-[#D4AF37] text-[#0A0A0A]'
                      : isDone
                      ? 'border border-[#D4AF37]/50 bg-[#D4AF37]/20 text-[#D4AF37]'
                      : 'border border-white/15 bg-[#121212] text-[#A1A1AA]'
                  }`}
                >
                  {isDone ? <Check className="h-3.5 w-3.5" /> : item.step}
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Step 0{item.step}
                  </span>
                  <span
                    className={`block truncate text-xs font-semibold ${
                      isCurrent ? 'text-[#D4AF37]' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            );

            return clickable ? (
              <Link key={item.step} to={item.path}>
                {inner}
              </Link>
            ) : (
              <div key={item.step}>{inner}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

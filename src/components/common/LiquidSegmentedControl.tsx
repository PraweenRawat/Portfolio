import { useId } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface LiquidSegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: 'sm' | 'md';
  tone?: 'teal' | 'ember';
}

export function LiquidSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
  tone = 'teal',
}: LiquidSegmentedControlProps<T>) {
  const layoutGroupId = useId();
  const reducedMotion = useReducedMotion();

  const pillBg = tone === 'ember' ? 'bg-[#ff5a36]' : 'bg-[#5eead4]';
  const paddingCls =
    size === 'sm'
      ? 'px-2 py-1 text-[9.5px] leading-snug tracking-[0.04em] sm:px-2.5 sm:text-[10px] sm:tracking-[0.06em]'
      : 'px-2.5 py-1.5 text-[10px] leading-snug tracking-[0.06em] sm:px-3.5 sm:text-[11px] sm:tracking-[0.08em]';

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="relative inline-flex max-w-full rounded-2xl border border-white/12 bg-[#0e1016]/90 p-1 backdrop-blur-md sm:rounded-full"
    >
      <div className="relative flex flex-wrap items-center gap-0.5">
        {/* Isolated gooey backdrop stage sharing identical wrapping and font metrics */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex flex-wrap items-center gap-0.5 ${
            reducedMotion ? '' : 'goo-stage'
          }`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <div
                key={opt.value}
                className={`relative font-mono whitespace-nowrap uppercase ${paddingCls} ${
                  isSelected ? 'font-semibold' : 'font-normal'
                }`}
              >
                <span className="invisible select-none">{opt.label}</span>
                {isSelected && (
                  <motion.div
                    layoutId={`goo-pill-${layoutGroupId}`}
                    transition={
                      reducedMotion
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 360, damping: 28, mass: 0.85 }
                    }
                    className={`absolute inset-0 rounded-full ${pillBg}`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Crisp readable foreground buttons */}
        {options.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onChange(opt.value)}
              className={`relative z-10 rounded-full font-mono whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4] ${paddingCls} ${
                isSelected
                  ? 'font-semibold text-[#07080b]'
                  : 'font-normal text-[#a1a8b8] hover:text-[#f4f5f7]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

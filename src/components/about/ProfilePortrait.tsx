import { UserRound } from 'lucide-react';

interface ProfilePortraitProps {
  imageSrc: string | null;
  name: string;
  initials: string;
}

export function ProfilePortrait({ imageSrc, name, initials }: ProfilePortraitProps) {
  return (
    <div className="relative mx-auto w-full max-w-[240px]">
      {/* Restrained ambient edge framing consistent with Nocturnal Telemetry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[22px] bg-gradient-to-br from-[#5eead4]/10 via-transparent to-[#ff5a36]/10 opacity-75 blur-sm"
      />

      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#090b10] shadow-[0_14px_36px_rgba(0,0,0,0.5)]">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${name} portrait`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#0e1118] via-[#090b10] to-[#07080b] p-5 text-center">
            {/* Subtle architectural grid lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(94,234,212,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(94,234,212,0.14) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />

            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#5eead4]/30 bg-[#0e1016] shadow-[0_0_24px_rgba(94,234,212,0.1)]">
              <UserRound className="h-9 w-9 text-[#5eead4]/80" aria-hidden="true" />
            </div>

            <div className="relative z-10 mt-4 space-y-1">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#f4f5f7] uppercase">
                {initials}
              </p>
              <p className="font-mono text-[10px] tracking-[0.12em] text-[#5eead4] uppercase">
                Portrait Placeholder
              </p>
              <p className="mx-auto max-w-[170px] pt-1 text-[11px] leading-snug text-[#8b93a6]">
                Add photo to <code className="text-[#c6ccd8]">public/assets/</code> when ready
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

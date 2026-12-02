import { UserRound } from 'lucide-react';

interface ProfilePortraitProps {
  imageSrc: string | null;
  name: string;
}

export function ProfilePortrait({ imageSrc, name }: ProfilePortraitProps) {
  return (
    <div className="mx-auto w-full max-w-[230px]">
      <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10 bg-[#12161d]">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${name} portrait`}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
            <UserRound className="h-10 w-10 text-[#768193]" aria-hidden="true" />
            <p className="mt-3 text-xs font-medium text-[#a2acbc]">Photo not added yet</p>
            <p className="mt-1 text-[11px] text-[#768193]">
              Add to <code className="text-[#a2acbc]">public/assets/images/</code>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

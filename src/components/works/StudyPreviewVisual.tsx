import type { ProjectStudy } from '../../types/portfolio';

interface StudyPreviewVisualProps {
  study: ProjectStudy;
}

export function StudyPreviewVisual({ study }: StudyPreviewVisualProps) {
  if (study.coverImage) {
    return (
      <div className="h-44 overflow-hidden rounded-lg border border-white/10 bg-[#12161d]">
        <img
          src={study.coverImage}
          alt={`${study.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-white/8 bg-[#12161d] p-3.5 text-xs">
      <div className="space-y-2">
        <div>
          <span className="font-mono text-[10px] tracking-wider text-[#768193] uppercase">
            Dataset / Input
          </span>
          <p className="mt-0.5 text-[#c3cbd8]">
            {study.datasetScale ?? 'Runtime / uploaded user data'}
          </p>
        </div>

        <div className="border-t border-white/8 pt-2">
          <span className="font-mono text-[10px] tracking-wider text-[#768193] uppercase">
            Verified Result
          </span>
          <p className="mt-0.5 font-mono text-[11px] font-medium text-[#2dd4bf]">
            {study.headlineMetric ?? 'Functional build (no numeric benchmark reported)'}
          </p>
        </div>
      </div>
    </div>
  );
}

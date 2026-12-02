import { ArrowRight, ExternalLink } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { portfolioData } from '../../data/portfolioData';

interface HeroSectionProps {
  onNavigateStation: (index: number) => void;
}

export function HeroSection({ onNavigateStation }: HeroSectionProps) {
  const { profile, education, projects } = portfolioData;
  const primaryEdu = education[0];

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Main Introduction */}
      <div className="lg:col-span-7">
        <p className="inline-flex items-center gap-2 text-xs font-medium text-[#a2acbc]">
          <span className="h-2 w-2 rounded-full bg-[#34d399]" aria-hidden="true" />
          <span>
            {profile.locationLabel} · {profile.availability}
          </span>
        </p>

        <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#eef1f6] sm:text-5xl">
          {profile.name}
        </h1>

        <p className="mt-2 font-mono text-sm text-[#2dd4bf]">{profile.subRole}</p>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#c3cbd8]">
          {profile.tagline}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateStation(1)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2dd4bf] px-4 py-2.5 text-sm font-semibold text-[#0f1217] transition-colors hover:bg-[#5eead4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateStation(2)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#161b22] px-4 py-2.5 text-sm font-medium text-[#eef1f6] transition-colors hover:border-white/30 hover:bg-[#1c222b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
          >
            <span>About &amp; Education</span>
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#a2acbc]">
          {profile.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#eef1f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          )}
          {profile.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#eef1f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Factual At-a-Glance Summary */}
      <aside className="rounded-xl border border-white/10 bg-[#161b22] p-5 sm:p-6 lg:col-span-5">
        <h2 className="font-mono text-xs font-medium tracking-wider text-[#a2acbc] uppercase">
          Background Summary
        </h2>

        <dl className="mt-4 divide-y divide-white/8 text-sm">
          <div className="pb-3">
            <dt className="text-xs text-[#768193]">Current Program</dt>
            <dd className="mt-1 font-medium text-[#eef1f6]">
              {primaryEdu
                ? `${primaryEdu.degree} — ${primaryEdu.institution}`
                : 'MCA Program'}
            </dd>
            {primaryEdu && (
              <dd className="mt-0.5 font-mono text-xs text-[#a2acbc]">
                {primaryEdu.period} · {primaryEdu.enrollmentStatus}
              </dd>
            )}
          </div>

          <div className="py-3">
            <dt className="text-xs text-[#768193]">Focus Areas</dt>
            <dd className="mt-1 text-[#c3cbd8]">{profile.secondaryFocus}</dd>
          </div>

          <div className="py-3">
            <dt className="text-xs text-[#768193]">Primary Tools</dt>
            <dd className="mt-1 text-[#c3cbd8]">
              Python, SQL, Pandas, NumPy, Excel, Power BI, Matplotlib, Scikit-learn
            </dd>
          </div>

          <div className="pt-3">
            <dt className="text-xs text-[#768193]">Portfolio Scope</dt>
            <dd className="mt-1 text-[#c3cbd8]">
              {projects.length} documented projects covering regression, classification, data cleaning, BI dashboards, and web backends
            </dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}

import { useState } from 'react';
import { BookOpen, Check, Copy, ExternalLink, Mail, Terminal } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { portfolioData } from '../../data/portfolioData';
import { GaussianCrestCanvas } from './GaussianCrestCanvas';

interface ContactSectionProps {
  isActive: boolean;
  onOpenTerminal: () => void;
}

export function ContactSection({ isActive, onOpenTerminal }: ContactSectionProps) {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-5">
        <p className="font-mono text-[11px] tracking-[0.16em] text-[#5eead4] uppercase">
          03 // Connect &amp; Links
        </p>
        <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#f4f5f7] sm:text-4xl">
          Collaboration &amp; Channels
        </h2>
        <div
          className="accent-rule mt-3 h-px w-36 bg-gradient-to-r from-[#5eead4] via-[#ff5a36] to-transparent"
          style={{ filter: 'url(#divider-turbulence)' }}
          aria-hidden="true"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Main Contact Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0e1016] p-6 lg:col-span-7">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5eead4]/30 bg-[#5eead4]/10 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#5eead4] uppercase">
              {profile.name} · {profile.locationLabel}
            </span>
            <h3 className="mt-4 font-heading text-2xl font-semibold text-[#f4f5f7]">
              Direct Contact &amp; Verified Channels
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#a1a8b8]">
              Open to Data Analyst, Data Analytics, and Data Science internships. Direct email and
              LinkedIn are active below; additional repository and research links can be updated
              anytime in{' '}
              <code className="rounded bg-white/8 px-1.5 py-0.5 text-[#5eead4]">
                src/data/portfolioData.ts
              </code>
              .
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {profile.email ? (
              <>
                <a
                  href={`mailto:${profile.email}`}
                  className="roll-link inline-flex items-center gap-2 rounded-full bg-[#5eead4] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#07080b] uppercase"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="roll-mask">
                    <span className="roll-track">
                      <span>{profile.email}</span>
                      <span>Send Email</span>
                    </span>
                  </span>
                </a>

                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#151822] px-4 py-2.5 font-mono text-xs text-[#f4f5f7] uppercase transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#34d399]" aria-hidden="true" />
                      <span className="text-[#34d399]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 bg-[#090b10] px-4 py-2.5 font-mono text-xs text-[#a1a8b8]">
                <Mail className="h-3.5 w-3.5 text-[#ff5a36]" aria-hidden="true" />
                <span>{profile.emailPlaceholderLabel}</span>
              </div>
            )}
          </div>
        </div>

        {/* Social & Terminal Quick Links */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/12 bg-[#0e1016] p-6 lg:col-span-5">
          <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#5eead4] uppercase">
            External Profiles
          </h3>

          <div className="space-y-2.5">
            {profile.githubUrl ? (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/12 bg-[#090b10] px-4 py-3 font-mono text-xs text-[#f4f5f7] transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4]"
              >
                <span className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-[#5eead4]" />
                  GitHub Repositories
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-xl border border-dashed border-white/15 bg-[#090b10] px-4 py-3 font-mono text-xs text-[#6c7486]">
                <span className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4" />
                  GitHub URL Pending
                </span>
                <span className="text-[10px] uppercase">null</span>
              </div>
            )}

            {profile.linkedinUrl ? (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/12 bg-[#090b10] px-4 py-3 font-mono text-xs text-[#f4f5f7] transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4]"
              >
                <span className="flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 text-[#5eead4]" />
                  LinkedIn Profile
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-xl border border-dashed border-white/15 bg-[#090b10] px-4 py-3 font-mono text-xs text-[#6c7486]">
                <span className="flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn URL Pending
                </span>
                <span className="text-[10px] uppercase">null</span>
              </div>
            )}

            {profile.kaggleOrScholarUrl ? (
              <a
                href={profile.kaggleOrScholarUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/12 bg-[#090b10] px-4 py-3 font-mono text-xs text-[#f4f5f7] transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4]"
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-[#5eead4]" aria-hidden="true" />
                  Kaggle / Scholar Profile
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-xl border border-dashed border-white/15 bg-[#090b10] px-4 py-3 font-mono text-xs text-[#6c7486]">
                <span className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Kaggle / Scholar URL Pending
                </span>
                <span className="text-[10px] uppercase">null</span>
              </div>
            )}

            <button
              type="button"
              onClick={onOpenTerminal}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/12 bg-[#151822] px-4 py-3 text-left font-mono text-xs text-[#c6ccd8] transition-colors hover:border-[#ff5a36]/45 hover:text-[#ff5a36]"
            >
              <span className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 shrink-0 text-[#ff5a36]" aria-hidden="true" />
                <span>Launch Interactive CLI Console</span>
              </span>
              <span className="shrink-0 text-[10px] uppercase">[/]</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stippled Gaussian Bell-Curve Footer Crest */}
      <footer className="overflow-hidden rounded-2xl border border-white/10 bg-[#090b10] px-4 pt-3 pb-2">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-[#6c7486] uppercase">
          <span>Normal Distribution Stipple Crest · N(μ, σ²)</span>
          <span>{profile.name} · 2026</span>
        </div>
        <GaussianCrestCanvas isActive={isActive} />
      </footer>
    </div>
  );
}

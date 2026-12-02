import { useState } from 'react';
import { BookOpen, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../common/BrandIcons';
import { portfolioData } from '../../data/portfolioData';

export function ContactSection() {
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
        <h2 className="font-heading text-2xl font-bold tracking-tight text-[#eef1f6] sm:text-3xl">
          Contact
        </h2>
        <p className="mt-1.5 text-sm text-[#a2acbc]">
          {profile.availability} in {profile.locationLabel} or remote.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#161b22] p-5 sm:p-6 lg:col-span-7">
          <div>
            <h3 className="font-heading text-lg font-semibold text-[#eef1f6]">Get in Touch</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#c3cbd8]">
              Email and LinkedIn are the best ways to reach me regarding internship opportunities,
              projects, or coursework collaboration.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {profile.email ? (
              <>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2dd4bf] px-4 py-2.5 text-xs font-semibold text-[#0f1217] transition-colors hover:bg-[#5eead4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>

                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#12161d] px-3.5 py-2.5 text-xs font-medium text-[#eef1f6] transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-400">Copied</span>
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
              <p className="text-xs text-[#768193]">Email not configured yet</p>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#161b22] p-5 sm:p-6 lg:col-span-5">
          <h3 className="font-heading text-sm font-semibold text-[#eef1f6]">Profiles</h3>

          <div className="space-y-2.5 text-xs">
            {profile.githubUrl ? (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#12161d] px-4 py-2.5 text-[#eef1f6] transition-colors hover:border-[#2dd4bf]/45 hover:text-[#2dd4bf]"
              >
                <span className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-[#2dd4bf]" />
                  GitHub (PraweenRawat)
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-lg border border-white/8 bg-[#12161d] px-4 py-2.5 text-[#768193]">
                <span className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </span>
                <span>Not added yet</span>
              </div>
            )}

            {profile.linkedinUrl ? (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#12161d] px-4 py-2.5 text-[#eef1f6] transition-colors hover:border-[#2dd4bf]/45 hover:text-[#2dd4bf]"
              >
                <span className="flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 text-[#2dd4bf]" />
                  LinkedIn (praween-rawat)
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-lg border border-white/8 bg-[#12161d] px-4 py-2.5 text-[#768193]">
                <span className="flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </span>
                <span>Not added yet</span>
              </div>
            )}

            {profile.kaggleOrScholarUrl ? (
              <a
                href={profile.kaggleOrScholarUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#12161d] px-4 py-2.5 text-[#eef1f6] transition-colors hover:border-[#2dd4bf]/45 hover:text-[#2dd4bf]"
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-[#2dd4bf]" aria-hidden="true" />
                  Kaggle / Scholar
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-lg border border-white/8 bg-[#12161d] px-4 py-2.5 text-[#768193]">
                <span className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Kaggle / Scholar
                </span>
                <span>Not added yet</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-6 text-xs text-[#768193]">
        <span>{profile.name}</span>
        <span>{profile.locationLabel}</span>
      </footer>
    </div>
  );
}

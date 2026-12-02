import {
  Award,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  FileDown,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import type { SkillCategoryIcon } from '../../types/portfolio';
import { ProfilePortrait } from './ProfilePortrait';

function renderSkillIcon(icon: SkillCategoryIcon) {
  const cls = 'h-4 w-4 text-[#5eead4] shrink-0';
  switch (icon) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={cls} aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { profile, education, credentials, skills } = portfolioData;

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-5">
        <p className="font-mono text-[11px] tracking-[0.16em] text-[#5eead4] uppercase">
          02 // Profile, Academic Path &amp; Foundations
        </p>
        <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#f4f5f7] sm:text-4xl">
          About &amp; Academic Record
        </h2>
        <div
          className="accent-rule mt-3 h-px w-36 bg-gradient-to-r from-[#5eead4] via-[#ff5a36] to-transparent"
          style={{ filter: 'url(#divider-turbulence)' }}
          aria-hidden="true"
        />
      </div>

      {/* Row 1: 1. About Me Intro + 3. MCA Education (Left) & 2. Professional Portrait (Right) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-8">
          {/* 1. About Me — Introduction */}
          <section className="rounded-2xl border border-white/12 bg-[#0e1016] p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#5eead4] uppercase">
                01 // About Me
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/35 bg-[#34d399]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#34d399] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" aria-hidden="true" />
                {profile.availability}
              </span>
            </div>

            <h3 className="font-heading text-xl font-semibold text-[#f4f5f7] sm:text-2xl">
              {profile.subRole}
            </h3>
            <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-[#a1a8b8]">
              {profile.secondaryFocus}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#d2d7e2] sm:text-[15px]">
              {profile.aboutIntro}
            </p>
          </section>

          {/* 3. MCA Education */}
          <section className="rounded-2xl border border-white/12 bg-[#0e1016] p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-[#5eead4]" aria-hidden="true" />
                <h3 className="font-heading text-lg font-semibold text-[#f4f5f7]">
                  Education
                </h3>
              </div>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#5eead4] uppercase">
                MCA Focus
              </span>
            </div>

            <div className="space-y-3">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-xl border border-white/10 bg-[#090b10] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-heading text-base font-semibold text-[#f4f5f7] sm:text-lg">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-[#5eead4]">{edu.institution}</p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5eead4]/35 bg-[#5eead4]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#5eead4] uppercase">
                      {edu.enrollmentStatus}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-white/8 pt-3 font-mono text-[11px] text-[#a1a8b8]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#ff5a36]" aria-hidden="true" />
                      {edu.location}
                    </span>
                    <span>Duration: {edu.period}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* 2. Professional Portrait + Resume Slot */}
        <aside className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0e1016] p-5 lg:col-span-4">
          <div>
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#a1a8b8] uppercase">
              <span>02 // Portrait</span>
              <span className="text-[#5eead4]">{profile.initials}</span>
            </div>

            <ProfilePortrait
              imageSrc={profile.portraitImage}
              name={profile.name}
              initials={profile.initials}
            />

            <div className="mt-4 text-center">
              <h3 className="font-heading text-lg font-semibold text-[#f4f5f7]">{profile.name}</h3>
              <p className="mt-0.5 font-mono text-[10px] tracking-[0.1em] text-[#5eead4] uppercase">
                {profile.roleHeadline}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#8b93a6]">{profile.locationLabel}</p>
            </div>
          </div>

          <div className="mt-4 border-t border-white/10 pt-4">
            {profile.resumePdfPath ? (
              <a
                href={profile.resumePdfPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5eead4] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#07080b] uppercase transition-transform hover:scale-[1.01]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
            ) : (
              <div className="rounded-xl border border-dashed border-white/18 bg-[#090b10] px-3 py-2.5 text-center font-mono text-[10px] tracking-[0.08em] text-[#a1a8b8] uppercase">
                Resume PDF Slot Pending
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* 4. Technical Skills — Data Science Focused */}
      <section className="rounded-2xl border border-white/12 bg-[#0e1016] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#5eead4] uppercase">
              04 // Technical Stack
            </span>
            <h3 className="mt-1 font-heading text-lg font-semibold text-[#f4f5f7]">
              Technical Skills
            </h3>
          </div>
          <span className="font-mono text-[10px] tracking-[0.1em] text-[#8b93a6] uppercase">
            Data Science · Analytics · BI
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-white/10 bg-[#090b10] p-4"
            >
              <div className="mb-3 flex items-center gap-2 border-b border-white/8 pb-2.5">
                {renderSkillIcon(group.icon)}
                <h4 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#f4f5f7] uppercase">
                  {group.category}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-[#151822] px-2.5 py-1 font-mono text-[11px] text-[#c6ccd8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Certifications & Learning Achievements */}
      <section className="rounded-2xl border border-white/12 bg-[#0e1016] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Award className="h-4 w-4 text-[#ff5a36]" aria-hidden="true" />
            <div>
              <h3 className="font-heading text-lg font-semibold text-[#f4f5f7]">
                Certifications &amp; Learning Achievements
              </h3>
            </div>
          </div>
          <span className="font-mono text-[10px] tracking-[0.1em] text-[#8b93a6] uppercase">
            IBM · Microsoft Learn
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((cred) => (
            <article
              key={cred.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#090b10] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#ff5a36] uppercase">
                    {cred.issuer}
                  </span>
                  {cred.status === 'verified' && (
                    <span className="rounded-full border border-[#34d399]/35 bg-[#34d399]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-[#34d399] uppercase">
                      Verified
                    </span>
                  )}
                </div>
                <h4 className="mt-2 font-heading text-sm font-semibold leading-snug text-[#f4f5f7]">
                  {cred.title}
                </h4>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 font-mono text-[10px] text-[#8b93a6]">
                <span>{cred.date ?? 'Reported Achievement'}</span>
                {cred.verifyUrl ? (
                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#5eead4] hover:underline"
                  >
                    <span>Verify{cred.verifyId ? ` (${cred.verifyId})` : ''}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-[#6c7486]">Verify Link Optional</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
